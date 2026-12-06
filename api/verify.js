// GET /api/verify?order_id=... — used by the confirmation page.
// Returns only a status (no customer details): confirmed | pending | failed.
import {
  handler, send, HttpError, cleanStr, getSettings, getOrder,
  ORDER_ID_RE, cashfreePaymentState, applyPaymentState,
} from './_lib/common.js'

export default handler(async (req, res) => {
  const id = cleanStr(req.query?.order_id ?? new URL(req.url, 'http://x').searchParams.get('order_id'), 40)
  if (!ORDER_ID_RE.test(id)) throw new HttpError('Unknown order.', 404)
  const order = await getOrder(id)
  if (!order) throw new HttpError('Unknown order.', 404)

  if (order.paymentMethod === 'cod' || order.paymentStatus === 'paid') return send(res, 200, { ok: true, status: 'confirmed' })

  const settings = await getSettings()
  if (!settings.cashfree.appId || !settings.cashfree.secretKey) return send(res, 200, { ok: true, status: 'pending' })

  const cf = { ...settings.cashfree, mode: order.cashfree?.mode || settings.cashfree.mode }
  const state = await cashfreePaymentState(cf, id)
  await applyPaymentState(id, state)
  send(res, 200, { ok: true, status: state === 'paid' ? 'confirmed' : state })
})
