// POST /api/webhook — Cashfree payment notifications (sent automatically as
// notify_url). Marks orders paid even if the customer never returns to the site.
import crypto from 'node:crypto'
import { handler, send, HttpError, requireMethod, readRaw, getSettings, cashfreePaymentState, applyPaymentState } from './_lib/common.js'

export default handler(async (req, res) => {
  requireMethod(req, 'POST')
  const raw = await readRaw(req)
  const timestamp = String(req.headers['x-webhook-timestamp'] || '')
  const signature = String(req.headers['x-webhook-signature'] || '')
  const { cashfree: cf } = await getSettings()
  const secret = String(cf.secretKey || '').trim()
  if (!secret || !timestamp || !signature) throw new HttpError('Unauthorized.', 401)

  const expected = crypto.createHmac('sha256', secret).update(timestamp + raw).digest('base64')
  if (expected.length !== signature.length || !crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(signature))) {
    throw new HttpError('Invalid signature.', 401)
  }

  let event = {}
  try {
    event = JSON.parse(raw)
  } catch {
    /* ignore */
  }
  const orderId = String(event?.data?.order?.order_id || '')
  if (orderId) {
    // Re-check with Cashfree rather than trusting the payload.
    await applyPaymentState(orderId, await cashfreePaymentState(cf, orderId))
  }
  send(res, 200, { ok: true })
})
