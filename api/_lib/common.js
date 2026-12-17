// Shared helpers: HTTP, settings, catalogue, orders, Cashfree, admin auth.
import crypto from 'node:crypto'
import { redis, getJSON, setJSON, storeSecret, StoreMissingError } from './store.js'

// Default admin login: admin / (password handed over separately). Change it in Admin -> Settings.
export const DEFAULT_ADMIN = {
  username: 'admin',
  passwordHash:
    'scrypt$16384$7TKjbjweZREkOeUCY1zCqQ$WcGNY296zixnDgvgwrjFtN1OXkTtXngn1OS_v8KtI5CPNjt8SriXCMoVJeBVA3QSNvqGFN-J4sBVQpz0h4b0gQ',
}

// Starting catalogue (as on the original site). Once the admin saves the
// Products tab, the full list lives in settings.catalog instead.
export const DEFAULT_PRODUCTS = {
  1: {
    title: 'Pheromone Soap',
    tagline: 'Daily dominance in every wash',
    price: 49.99,
    image: '/soap.jpeg',
    description:
      'Premium pheromone-infused soap that enhances your natural scent profile. Formulated with Coleus forskohlii and Celery extract for maximum attraction power.',
  },
  2: {
    title: 'Pheromone Soap Pro',
    tagline: 'Enhanced formula for maximum impact',
    price: 59.99,
    image: '/soap1.jpeg',
    description:
      'Advanced pheromone soap with enhanced concentration. Perfect for special occasions when you need maximum attraction power. Contains premium ingredients for lasting effect.',
  },
  3: {
    title: 'Pheromone Soap Elite',
    tagline: 'Ultimate luxury, ultimate attraction',
    price: 79.99,
    image: '/soap2.jpeg',
    description:
      'The most premium pheromone soap in our collection. Crafted with the finest ingredients and highest pheromone concentration. Experience the ultimate in attraction enhancement.',
  },
}

// Section images the admin can replace (Admin -> Products & Images).
export const SITE_IMAGES = {
  hero: { label: 'Home page banner (hero background)', src: '/man.jpeg' },
  ingredient1: {
    label: 'Ingredient 1 — Coleus Forskohlii',
    src: 'https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?w=400&q=80',
  },
  ingredient2: {
    label: 'Ingredient 2 — Camellia Sinensis',
    src: 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=400&q=80',
  },
  ingredient3: {
    label: 'Ingredient 3 — Celery Extract',
    src: 'https://images.unsplash.com/photo-1598170845058-32b9d6a5da37?w=400&q=80',
  },
}

const DEFAULT_SETTINGS = {
  currency: '$',
  shipping: 9.99,
  taxRate: 0.08,
  products: {}, // legacy title/price overrides (before settings.catalog existed)
  catalog: null, // full product list once edited in the admin
  images: {}, // key -> image URL, overriding SITE_IMAGES
  whatsapp: '917289981532', // store WhatsApp number, digits with country code (e.g. 919876543210)
  cashfree: { enabled: false, mode: 'sandbox', appId: '', secretKey: '' },
}

const K = {
  settings: 'mp:settings',
  admin: 'mp:admin',
  orderIds: 'mp:orders',
  order: (id) => `mp:order:${id}`,
  image: (id) => `mp:img:${id}`,
  login: (ip) => `mp:login:${ip}`,
}

// ------------------------------------------------------------------- http

export function send(res, code, data) {
  res.statusCode = code
  res.setHeader('Content-Type', 'application/json; charset=utf-8')
  res.setHeader('Cache-Control', 'no-store')
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.end(JSON.stringify(data))
}

export class HttpError extends Error {
  constructor(message, status = 400) {
    super(message)
    this.status = status
  }
}

/** Wraps a handler so thrown HttpErrors become JSON responses. */
export function handler(fn) {
  return async (req, res) => {
    try {
      await fn(req, res)
    } catch (err) {
      if (err instanceof HttpError) return send(res, err.status, { ok: false, error: err.message })
      if (err instanceof StoreMissingError) return send(res, 503, { ok: false, error: err.message })
      console.error(err)
      send(res, 500, { ok: false, error: 'Server error. Please try again.' })
    }
  }
}

export function requireMethod(req, method) {
  if (req.method !== method) throw new HttpError('Method not allowed.', 405)
}

export async function readRaw(req, limit = 100000) {
  if (typeof req.body === 'string') return req.body
  if (Buffer.isBuffer(req.body)) return req.body.toString('utf8')
  const chunks = []
  let size = 0
  for await (const c of req) {
    size += c.length
    if (size > limit) throw new HttpError('Request too large.', 413)
    chunks.push(c)
  }
  return Buffer.concat(chunks).toString('utf8')
}

export async function readJson(req, limit) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body
  try {
    const v = JSON.parse((await readRaw(req, limit)) || '{}')
    return v && typeof v === 'object' ? v : {}
  } catch (err) {
    if (err instanceof HttpError) throw err
    return {}
  }
}

export function cleanStr(v, max = 200) {
  return String(v ?? '')
    .replace(/[\x00-\x1F\x7F]/g, ' ')
    .trim()
    .slice(0, max)
}

export function siteOrigin(req) {
  const proto = String(req.headers['x-forwarded-proto'] || 'http').split(',')[0].trim()
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost').replace(/[^A-Za-z0-9.\-:[\]]/g, '')
  return `${proto === 'https' ? 'https' : 'http'}://${host}`
}

export function clientIp(req) {
  return String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || 'unknown').split(',')[0].trim()
}

// --------------------------------------------------------------- settings

export async function getSettings() {
  const s = (await getJSON(K.settings)) || {}
  return {
    ...DEFAULT_SETTINGS,
    ...s,
    images: { ...(s.images || {}) },
    cashfree: { ...DEFAULT_SETTINGS.cashfree, ...(s.cashfree || {}) },
  }
}
export const saveSettings = (s) => setJSON(K.settings, s)

export async function getAdmin() {
  return (await getJSON(K.admin)) || DEFAULT_ADMIN
}
export const saveAdmin = (a) => setJSON(K.admin, a)

/** Every product in display order, hidden ones included (admin view). */
export function productList(settings) {
  if (Array.isArray(settings.catalog)) return settings.catalog.map((p) => ({ ...p, price: round2(p.price) }))
  return Object.entries(DEFAULT_PRODUCTS).map(([id, p]) => {
    const o = settings.products?.[id] || {}
    const title = typeof o.title === 'string' && o.title.trim() ? o.title.trim() : p.title
    const price = o.price !== '' && o.price != null && Number.isFinite(Number(o.price)) ? Number(o.price) : p.price
    return { id, title, tagline: p.tagline, price: round2(price), image: p.image, description: p.description, hidden: false }
  })
}

/** Products customers can buy, keyed by id. */
export function catalogue(settings) {
  const out = {}
  for (const p of productList(settings)) if (!p.hidden) out[p.id] = p
  return out
}

/** Section images with the admin's replacements applied. */
export function siteImages(settings) {
  const out = {}
  for (const [key, def] of Object.entries(SITE_IMAGES)) out[key] = settings.images?.[key] || def.src
  return out
}

// ------------------------------------------------------------------ images
// Uploaded pictures are stored in Redis and served by /api/img?id=...

export const IMAGE_ID_RE = /^[a-z0-9]{16}$/
const IMAGE_URL_RE = /^\/api\/img\?id=([a-z0-9]{16})$/

export function uploadedImageId(url) {
  const m = IMAGE_URL_RE.exec(String(url || ''))
  return m ? m[1] : null
}

export async function saveImage(type, base64) {
  const id = crypto.randomBytes(8).toString('hex')
  await setJSON(K.image(id), { type, data: base64 })
  return `/api/img?id=${id}`
}

export const getImage = (id) => getJSON(K.image(id))

/** Deletes uploaded images that settings `before` used and `after` no longer does. */
export async function dropUnusedImages(before, after) {
  const used = (s) =>
    new Set([...productList(s).map((p) => p.image), ...Object.values(s.images || {})].map(uploadedImageId).filter(Boolean))
  const keep = used(after)
  for (const id of used(before)) if (!keep.has(id)) await redis('DEL', K.image(id))
}

export const cashfreeReady = (s) => Boolean(s.cashfree?.enabled && s.cashfree.appId?.trim() && s.cashfree.secretKey?.trim())

export function publicConfig(s) {
  const list = Object.values(catalogue(s))
  const products = {}
  for (const p of list) products[p.id] = { title: p.title, price: p.price, image: p.image }
  return {
    catalog: list.map(({ id, title, tagline, price, image, description }) => ({
      id,
      title,
      tagline,
      price,
      image,
      description,
      category: 'soap',
    })),
    images: siteImages(s),
    currency: s.currency,
    shipping: Number(s.shipping),
    taxRate: Number(s.taxRate),
    products,
    whatsapp: String(s.whatsapp || '').replace(/\D/g, ''),
    cashfree: { enabled: cashfreeReady(s), mode: s.cashfree.mode === 'production' ? 'production' : 'sandbox' },
  }
}

export const round2 = (n) => Math.round((Number(n) + Number.EPSILON) * 100) / 100

// ----------------------------------------------------------------- orders

export function newOrderId() {
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'
  const d = new Date()
  const ymd = String(d.getUTCFullYear()).slice(2) + String(d.getUTCMonth() + 1).padStart(2, '0') + String(d.getUTCDate()).padStart(2, '0')
  let s = ''
  for (const b of crypto.randomBytes(6)) s += alphabet[b % alphabet.length]
  return `MP-${ymd}-${s}`
}

export const ORDER_ID_RE = /^MP-\d{6}-[A-Z0-9]{6}$/

export const getOrder = (id) => getJSON(K.order(id))
export const putOrder = (o) => setJSON(K.order(o.id), o)

export async function createOrder(o) {
  await putOrder(o)
  await redis('LPUSH', K.orderIds, o.id)
}

export async function listOrders() {
  const ids = (await redis('LRANGE', K.orderIds, 0, -1)) || []
  if (!ids.length) return []
  const raw = await redis('MGET', ...ids.map(K.order))
  return raw.map((v) => (v ? JSON.parse(v) : null)).filter(Boolean)
}

export async function deleteOrder(id) {
  const removed = await redis('DEL', K.order(id))
  await redis('LREM', K.orderIds, 0, id)
  return removed > 0
}

// --------------------------------------------------------------- cashfree

const CF_VERSION = '2023-08-01'
const cfBase = (cf) => (cf.mode === 'production' ? 'https://api.cashfree.com/pg' : 'https://sandbox.cashfree.com/pg')

export async function cashfreeRequest(cf, method, path, body) {
  try {
    const res = await fetch(cfBase(cf) + path, {
      method,
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
        'x-api-version': CF_VERSION,
        'x-client-id': String(cf.appId || '').trim(),
        'x-client-secret': String(cf.secretKey || '').trim(),
      },
      body: body ? JSON.stringify(body) : undefined,
      signal: AbortSignal.timeout(20000),
    })
    const data = await res.json().catch(() => ({}))
    return [res.status, data]
  } catch (e) {
    return [0, { message: 'Could not reach Cashfree: ' + e.message }]
  }
}

/** @returns {Promise<'paid'|'pending'|'failed'>} */
export async function cashfreePaymentState(cf, orderId) {
  const [code, order] = await cashfreeRequest(cf, 'GET', `/orders/${encodeURIComponent(orderId)}`)
  if (code !== 200) return 'pending'
  const status = String(order.order_status || '').toUpperCase()
  if (status === 'PAID') return 'paid'
  if (status === 'EXPIRED' || status === 'TERMINATED') return 'failed'
  const [pcode, payments] = await cashfreeRequest(cf, 'GET', `/orders/${encodeURIComponent(orderId)}/payments`)
  if (pcode !== 200 || !Array.isArray(payments) || !payments.length) return 'failed'
  if (payments.some((p) => String(p.payment_status).toUpperCase() === 'SUCCESS')) return 'paid'
  payments.sort((a, b) => String(b.payment_time || '').localeCompare(String(a.payment_time || '')))
  const latest = String(payments[0].payment_status || '').toUpperCase()
  return latest === 'PENDING' || latest === 'NOT_ATTEMPTED' ? 'pending' : 'failed'
}

export async function applyPaymentState(orderId, state) {
  const o = await getOrder(orderId)
  if (!o) return null
  if (o.paymentStatus === 'paid') return o // never downgrade
  o.paymentStatus = state
  if (state === 'paid') {
    o.paidAt = new Date().toISOString()
    if (o.status === 'awaiting_payment') o.status = 'new'
  } else if (state === 'failed' && o.status === 'awaiting_payment') {
    o.status = 'payment_failed'
  }
  o.updatedAt = new Date().toISOString()
  await putOrder(o)
  return o
}

// ------------------------------------------------------------ admin auth

export function verifyPassword(password, stored) {
  const [alg, n, salt, hash] = String(stored).split('$')
  if (alg !== 'scrypt') return false
  const expected = Buffer.from(hash, 'base64url')
  const got = crypto.scryptSync(String(password), Buffer.from(salt, 'base64url'), expected.length, { N: Number(n), r: 8, p: 1 })
  return crypto.timingSafeEqual(got, expected)
}

export function hashPassword(password) {
  const salt = crypto.randomBytes(16)
  const h = crypto.scryptSync(String(password), salt, 64, { N: 16384, r: 8, p: 1 })
  return `scrypt$16384$${salt.toString('base64url')}$${h.toString('base64url')}`
}

const COOKIE = 'mp_admin'
const SESSION_HOURS = 12

// Signing key changes when the password changes, which logs out old sessions.
const sessionKey = (admin) =>
  crypto
    .createHash('sha256')
    .update((process.env.ADMIN_SESSION_SECRET || storeSecret) + '|' + admin.passwordHash)
    .digest()

export function setSessionCookie(req, res, admin) {
  const payload = Buffer.from(JSON.stringify({ u: admin.username, exp: Date.now() + SESSION_HOURS * 3600e3 })).toString('base64url')
  const sig = crypto.createHmac('sha256', sessionKey(admin)).update(payload).digest('base64url')
  const secure = siteOrigin(req).startsWith('https://') ? '; Secure' : ''
  res.setHeader('Set-Cookie', `${COOKIE}=${payload}.${sig}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${SESSION_HOURS * 3600}${secure}`)
}

export function clearSessionCookie(res) {
  res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0`)
}

export async function currentAdmin(req) {
  const m = String(req.headers.cookie || '').match(/(?:^|;\s*)mp_admin=([^;]+)/)
  if (!m) return null
  const [payload, sig] = m[1].split('.')
  if (!payload || !sig) return null
  const admin = await getAdmin()
  const expected = crypto.createHmac('sha256', sessionKey(admin)).update(payload).digest('base64url')
  if (sig.length !== expected.length || !crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null
  try {
    const data = JSON.parse(Buffer.from(payload, 'base64url').toString('utf8'))
    if (data.exp < Date.now() || data.u !== admin.username) return null
    return admin
  } catch {
    return null
  }
}

export async function requireAdmin(req) {
  const admin = await currentAdmin(req)
  if (!admin) throw new HttpError('Please log in.', 401)
  // CSRF guard: a custom header can't be sent cross-site without a CORS preflight.
  if (req.method !== 'GET' && req.headers['x-requested-with'] !== 'menpheromones-admin') throw new HttpError('Bad request.', 400)
  return admin
}

export async function loginBlocked(ip) {
  const n = Number((await redis('GET', K.login(ip))) || 0)
  return n >= 5
}

export async function recordLoginFailure(ip) {
  const n = await redis('INCR', K.login(ip))
  if (n === 1) await redis('EXPIRE', K.login(ip), 900)
}
