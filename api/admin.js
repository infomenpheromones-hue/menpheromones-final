import crypto from 'node:crypto'
// /api/admin?action=... — admin panel API (session cookie protected).
import {
  handler, send, HttpError, requireMethod, readJson, cleanStr, clientIp,
  getSettings, saveSettings, getAdmin, saveAdmin, productList, siteImages, SITE_IMAGES, saveImage, dropUnusedImages, uploadedImageId, cashfreeReady,
  listOrders, getOrder, putOrder, deleteOrder, cashfreeRequest, cashfreePaymentState, applyPaymentState,
  verifyPassword, hashPassword, setSessionCookie, clearSessionCookie, currentAdmin, requireAdmin,
  loginBlocked, recordLoginFailure,
} from './_lib/common.js'

// Accepts site files (/soap.jpeg), our uploads (/api/img?id=...) and https links.
function safeImageUrl(v) {
  const url = String(v ?? '').trim()
  if (uploadedImageId(url)) return url
  if (/^\/[A-Za-z0-9._-]+\.(?:jpe?g|png|webp|gif|svg)$/i.test(url)) return url
  if (/^https:\/\/[^\s"'()<>\\]+$/i.test(url) && url.length <= 500) return url
  return ''
}

const ORDER_STATUSES = ['awaiting_payment', 'payment_failed', 'new', 'confirmed', 'shipped', 'delivered', 'cancelled']

function settingsForAdmin(s) {
  const secret = String(s.cashfree.secretKey || '')
  return {
    currency: s.currency,
    shipping: Number(s.shipping),
    taxPercent: Math.round(Number(s.taxRate) * 100 * 1000) / 1000,
    whatsapp: String(s.whatsapp || ''),
    products: productList(s),
    images: Object.entries(siteImages(s)).map(([key, src]) => ({
      key,
      label: SITE_IMAGES[key].label,
      src,
      defaultSrc: SITE_IMAGES[key].src,
    })),
    cashfree: {
      enabled: Boolean(s.cashfree.enabled),
      mode: s.cashfree.mode === 'production' ? 'production' : 'sandbox',
      appId: s.cashfree.appId || '',
      hasSecret: secret !== '',
      secretHint: secret ? '••••' + secret.slice(-4) : '',
      ready: cashfreeReady(s),
    },
  }
}

const actions = {
  async login(req, res) {
    requireMethod(req, 'POST')
    const ip = clientIp(req)
    if (await loginBlocked(ip)) throw new HttpError('Too many attempts. Please wait 15 minutes and try again.', 429)
    const input = await readJson(req)
    const admin = await getAdmin()
    const ok = cleanStr(input.username, 100) === admin.username && verifyPassword(String(input.password || ''), admin.passwordHash)
    if (!ok) {
      await recordLoginFailure(ip)
      await new Promise((r) => setTimeout(r, 400))
      throw new HttpError('Wrong username or password.', 401)
    }
    setSessionCookie(req, res, admin)
    send(res, 200, { ok: true, username: admin.username })
  },

  async logout(req, res) {
    clearSessionCookie(res)
    send(res, 200, { ok: true })
  },

  async me(req, res) {
    const admin = await currentAdmin(req)
    if (!admin) throw new HttpError('Please log in.', 401)
    send(res, 200, { ok: true, username: admin.username })
  },

  async orders(req, res) {
    await requireAdmin(req)
    send(res, 200, { ok: true, orders: await listOrders() })
  },

  async order_update(req, res) {
    requireMethod(req, 'POST')
    await requireAdmin(req)
    const input = await readJson(req)
    if (!ORDER_STATUSES.includes(input.status)) throw new HttpError('Invalid status.')
    const o = await getOrder(cleanStr(input.id, 40))
    if (!o) throw new HttpError('Order not found.', 404)
    o.status = input.status
    if (o.paymentMethod === 'cod' && input.status === 'delivered') o.paymentStatus = 'cod_collected'
    o.updatedAt = new Date().toISOString()
    await putOrder(o)
    send(res, 200, { ok: true, order: o })
  },

  async order_refresh_payment(req, res) {
    requireMethod(req, 'POST')
    await requireAdmin(req)
    const input = await readJson(req)
    const o = await getOrder(cleanStr(input.id, 40))
    if (!o) throw new HttpError('Order not found.', 404)
    if (o.paymentMethod !== 'online') throw new HttpError('This is a Cash on Delivery order.')
    const s = await getSettings()
    if (!s.cashfree.appId || !s.cashfree.secretKey) throw new HttpError('Add your Cashfree keys in Settings first.')
    const cf = { ...s.cashfree, mode: o.cashfree?.mode || s.cashfree.mode }
    const order = await applyPaymentState(o.id, await cashfreePaymentState(cf, o.id))
    send(res, 200, { ok: true, order })
  },

  async order_delete(req, res) {
    requireMethod(req, 'POST')
    await requireAdmin(req)
    const input = await readJson(req)
    if (!(await deleteOrder(cleanStr(input.id, 40)))) throw new HttpError('Order not found.', 404)
    send(res, 200, { ok: true })
  },

  async settings(req, res) {
    await requireAdmin(req)
    send(res, 200, { ok: true, settings: settingsForAdmin(await getSettings()) })
  },

  async settings_save(req, res) {
    requireMethod(req, 'POST')
    await requireAdmin(req)
    const input = await readJson(req)
    const s = await getSettings()
    const num = (v) => v !== '' && v != null && Number.isFinite(Number(v))

    if (input.currency !== undefined) s.currency = cleanStr(input.currency, 5)
    if (num(input.shipping)) s.shipping = Math.max(0, Math.round(Number(input.shipping) * 100) / 100)
    if (input.whatsapp !== undefined) s.whatsapp = String(input.whatsapp ?? '').replace(/\D/g, '').slice(0, 15)
    if (num(input.taxPercent)) s.taxRate = Math.max(0, Math.min(100, Number(input.taxPercent))) / 100
    if (input.cashfree && typeof input.cashfree === 'object') {
      const cf = input.cashfree
      if ('enabled' in cf) s.cashfree.enabled = Boolean(cf.enabled)
      if (cf.mode) s.cashfree.mode = cf.mode === 'production' ? 'production' : 'sandbox'
      if (typeof cf.appId === 'string') s.cashfree.appId = cleanStr(cf.appId, 200)
      // Secret is write-only: only replaced when a new one is pasted.
      if (typeof cf.secretKey === 'string' && cf.secretKey.trim()) s.cashfree.secretKey = cleanStr(cf.secretKey, 300)
    }
    await saveSettings(s)
    send(res, 200, { ok: true, settings: settingsForAdmin(s) })
  },

  async products_save(req, res) {
    requireMethod(req, 'POST')
    await requireAdmin(req)
    const input = await readJson(req)
    if (!Array.isArray(input.products)) throw new HttpError('No products sent.')
    if (input.products.length > 60) throw new HttpError('At most 60 products.')
    const before = await getSettings()
    const seen = new Set()
    const catalog = input.products.map((row, i) => {
      let id = cleanStr(row?.id, 24).replace(/[^A-Za-z0-9_-]/g, '')
      if (!id || seen.has(id)) id = 'p' + crypto.randomBytes(4).toString('hex')
      seen.add(id)
      const title = cleanStr(row?.title, 120)
      if (!title) throw new HttpError(`Product ${i + 1} needs a name.`)
      const price = Number(row?.price)
      if (row?.price === '' || !Number.isFinite(price) || price < 0) throw new HttpError(`Enter a valid price for "${title}".`)
      return {
        id,
        title,
        tagline: cleanStr(row?.tagline, 160),
        price: Math.round(price * 100) / 100,
        image: safeImageUrl(row?.image) || '/soap.jpeg',
        description: String(row?.description ?? '').replace(/[\x00-\x09\x0B-\x1F\x7F]/g, ' ').trim().slice(0, 2000),
        hidden: Boolean(row?.hidden),
      }
    })
    const s = { ...before, catalog }
    await saveSettings(s)
    await dropUnusedImages(before, s)
    send(res, 200, { ok: true, settings: settingsForAdmin(s) })
  },

  async images_save(req, res) {
    requireMethod(req, 'POST')
    await requireAdmin(req)
    const input = await readJson(req)
    const before = await getSettings()
    const images = {}
    for (const key of Object.keys(SITE_IMAGES)) {
      const url = safeImageUrl(input.images?.[key])
      if (url && url !== SITE_IMAGES[key].src) images[key] = url
    }
    const s = { ...before, images }
    await saveSettings(s)
    await dropUnusedImages(before, s)
    send(res, 200, { ok: true, settings: settingsForAdmin(s) })
  },

  async image_upload(req, res) {
    requireMethod(req, 'POST')
    await requireAdmin(req)
    const input = await readJson(req, 4_000_000)
    const m = /^data:(image\/(?:jpeg|png|webp));base64,([A-Za-z0-9+/=]+)$/.exec(String(input.dataUrl || ''))
    if (!m) throw new HttpError('Please choose a JPG, PNG or WebP image.')
    if (m[2].length > 3_500_000) throw new HttpError('Image is too large (max about 2.5 MB).')
    send(res, 200, { ok: true, url: await saveImage(m[1], m[2]) })
  },

  async cashfree_test(req, res) {
    requireMethod(req, 'POST')
    await requireAdmin(req)
    const { cashfree: cf } = await getSettings()
    if (!cf.appId || !cf.secretKey) throw new HttpError('Save your App ID and Secret Key first.')
    // Looking up an order that doesn't exist: 404 means the keys were accepted.
    const [code, data] = await cashfreeRequest(cf, 'GET', `/orders/mp_key_check_${Date.now()}`)
    if (code === 404) return send(res, 200, { ok: true, message: `Connected to Cashfree (${cf.mode}) — keys are valid.` })
    if (code === 401 || code === 403) throw new HttpError(`Cashfree rejected these keys. Check that the App ID / Secret match the ${cf.mode} environment.`)
    throw new HttpError('Cashfree check failed: ' + (data.message || `HTTP ${code}`))
  },

  async password_change(req, res) {
    requireMethod(req, 'POST')
    const admin = await requireAdmin(req)
    const input = await readJson(req)
    if (!verifyPassword(String(input.current || ''), admin.passwordHash)) throw new HttpError('Current password is wrong.', 403)
    const next = String(input.next || '')
    if (next.length < 8) throw new HttpError('New password must be at least 8 characters.')
    const username = cleanStr(input.username, 100) || admin.username
    const updated = { username, passwordHash: hashPassword(next) }
    await saveAdmin(updated)
    setSessionCookie(req, res, updated)
    send(res, 200, { ok: true })
  },
}

export default handler(async (req, res) => {
  const action = req.query?.action ?? new URL(req.url, 'http://x').searchParams.get('action')
  const fn = Object.hasOwn(actions, action) ? actions[action] : null
  if (!fn) throw new HttpError('Unknown action.', 404)
  await fn(req, res)
})
