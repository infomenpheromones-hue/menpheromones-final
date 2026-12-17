// Shared helpers: HTTP, settings, catalogue, orders, Cashfree, admin auth.
import crypto from 'node:crypto'
import { redis, getJSON, setJSON, storeSecret, StoreMissingError } from './store.js'

// Default admin login: admin / (password handed over separately). Change it in Admin -> Settings.
export const DEFAULT_ADMIN = {
  username: 'admin',
  passwordHash:
    'scrypt$16384$7TKjbjweZREkOeUCY1zCqQ$WcGNY296zixnDgvgwrjFtN1OXkTtXngn1OS_v8KtI5CPNjt8SriXCMoVJeBVA3QSNvqGFN-J4sBVQpz0h4b0gQ',
}

// Catalogue exactly as on the original site; admin can override title/price.
export const DEFAULT_PRODUCTS = {
  1: { title: 'Pheromone Soap', price: 49.99, image: '/soap.jpeg' },
  2: { title: 'Pheromone Soap Pro', price: 59.99, image: '/soap1.jpeg' },
  3: { title: 'Pheromone Soap Elite', price: 79.99, image: '/soap2.jpeg' },
}

const DEFAULT_SETTINGS = {
  currency: '$',
  shipping: 9.99,
  taxRate: 0.08,
  products: {},
  whatsapp: '', // store WhatsApp number, digits with country code (e.g. 919876543210)
  cashfree: { enabled: false, mode: 'sandbox', appId: '', secretKey: '' },
}

const K = {
  settings: 'mp:settings',
  admin: 'mp:admin',
  orderIds: 'mp:orders',
  order: (id) => `mp:order:${id}`,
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

export async function readRaw(req) {
  if (typeof req.body === 'string') return req.body
  if (Buffer.isBuffer(req.body)) return req.body.toString('utf8')
  const chunks = []
  let size = 0
  for await (const c of req) {
    size += c.length
    if (size > 100000) throw new HttpError('Request too large.', 413)
    chunks.push(c)
  }
  return Buffer.concat(chunks).toString('utf8')
}

export async function readJson(req) {
  if (req.body && typeof req.body === 'object' && !Buffer.isBuffer(req.body)) return req.body
  try {
    const v = JSON.parse((await readRaw(req)) || '{}')
    return v && typeof v === 'object' ? v : {}
  } catch {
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
  return { ...DEFAULT_SETTINGS, ...s, cashfree: { ...DEFAULT_SETTINGS.cashfree, ...(s.cashfree || {}) } }
}
export const saveSettings = (s) => setJSON(K.settings, s)

export async function getAdmin() {
  return (await getJSON(K.admin)) || DEFAULT_ADMIN
}
export const saveAdmin = (a) => setJSON(K.admin, a)

export function catalogue(settings) {
  const out = {}
  for (const [id, p] of Object.entries(DEFAULT_PRODUCTS)) {
    const o = settings.products?.[id] || {}
    const title = typeof o.title === 'string' && o.title.trim() ? o.title.trim() : p.title
    const price = o.price !== '' && o.price != null && Number.isFinite(Number(o.price)) ? Number(o.price) : p.price
    out[id] = { id, title, price: round2(price), image: p.image }
  }
  return out
}

export const cashfreeReady = (s) => Boolean(s.cashfree?.enabled && s.cashfree.appId?.trim() && s.cashfree.secretKey?.trim())

export function publicConfig(s) {
  const products = {}
  for (const [id, p] of Object.entries(catalogue(s))) products[id] = { title: p.title, price: p.price }
  return {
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
