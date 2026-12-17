// POST /api/order — places an order. COD is saved straight away; online orders
// are saved as "awaiting payment" and a Cashfree payment session is returned.
import crypto from 'node:crypto'
import {
  handler, send, HttpError, requireMethod, readJson, cleanStr, siteOrigin,
  getSettings, catalogue, cashfreeReady, round2, newOrderId, createOrder, cashfreeRequest,
} from './_lib/common.js'

export default handler(async (req, res) => {
  requireMethod(req, 'POST')
  const input = await readJson(req)
  const settings = await getSettings()
  const products = catalogue(settings)

  const c = input.customer || {}
  const customer = {
    firstName: cleanStr(c.firstName, 80),
    lastName: cleanStr(c.lastName, 80),
    email: cleanStr(c.email, 160),
    phone: cleanStr(c.phone, 30),
    address: cleanStr(c.address, 300),
    city: cleanStr(c.city, 100),
    state: cleanStr(c.state, 100),
    zipCode: cleanStr(c.zipCode, 20),
    country: cleanStr(c.country, 60),
  }
  // Buy Now (quick COD) orders only ask for name, phone and address; the full
  // checkout also collects last name, email, state and country.
  const quick = input.source === 'buy-now'
  if (quick) {
    customer.country = customer.country || 'India'
    customer.state = customer.state || '-'
  }
  const required = quick ? ['firstName', 'phone', 'address', 'city', 'zipCode'] : Object.keys(customer)
  if (required.some((k) => !customer[k])) throw new HttpError('Please fill in all required fields.')
  if ((customer.email || !quick) && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email)) {
    throw new HttpError('Please enter a valid email address.')
  }
  const digits = customer.phone.replace(/\D/g, '')
  if (digits.length < 10) throw new HttpError('Please enter a valid phone number.')

  // Price the cart on the server — never trust prices from the browser.
  const items = []
  let subtotal = 0
  for (const row of Array.isArray(input.items) ? input.items : []) {
    const p = products[String(row?.id)]
    const qty = Math.min(99, Math.floor(Number(row?.quantity) || 0))
    if (!p || qty < 1) continue
    const lineTotal = round2(p.price * qty)
    subtotal += lineTotal
    items.push({ id: p.id, title: p.title, price: p.price, quantity: qty, lineTotal })
  }
  if (!items.length) throw new HttpError('Your cart is empty.')

  subtotal = round2(subtotal)
  const shipping = round2(settings.shipping)
  const tax = round2(subtotal * Number(settings.taxRate))
  const total = round2(subtotal + shipping + tax)

  const method = input.paymentMethod === 'online' && !quick ? 'online' : 'cod'
  if (method === 'online' && !cashfreeReady(settings)) {
    throw new HttpError('Online payment is not available right now. Please choose Cash on Delivery.')
  }

  const now = new Date().toISOString()
  const order = {
    id: newOrderId(),
    createdAt: now,
    updatedAt: now,
    customer,
    items,
    currency: settings.currency,
    subtotal,
    shipping,
    tax,
    total,
    paymentMethod: method,
    source: quick ? 'buy-now' : 'checkout',
    paymentStatus: method === 'cod' ? 'cod' : 'pending',
    status: method === 'cod' ? 'new' : 'awaiting_payment',
  }

  if (method === 'cod') {
    await createOrder(order)
    return send(res, 200, { ok: true, orderId: order.id })
  }

  if (total < 1) throw new HttpError('Order total is too low for online payment.')
  const cf = settings.cashfree
  const origin = siteOrigin(req)
  const body = {
    order_id: order.id,
    order_amount: total,
    order_currency: 'INR',
    customer_details: {
      customer_id: 'cust_' + crypto.createHash('sha256').update(customer.email.toLowerCase()).digest('hex').slice(0, 20),
      customer_name: `${customer.firstName} ${customer.lastName}`.slice(0, 100),
      customer_email: customer.email,
      customer_phone: digits.slice(-10),
    },
    order_meta: { return_url: `${origin}/checkout/confirmation?order_id={order_id}` },
    order_note: 'Menpheromones order',
  }
  if (origin.startsWith('https://')) body.order_meta.notify_url = `${origin}/api/webhook`

  const [code, data] = await cashfreeRequest(cf, 'POST', '/orders', body)
  if (code < 200 || code >= 300 || !data.payment_session_id) {
    const msg = data.message || 'unknown error'
    console.error('[cashfree] create order failed', code, msg)
    throw new HttpError(`Online payment could not be started (${msg}). Please try again or choose Cash on Delivery.`, 502)
  }

  order.cashfree = { cfOrderId: String(data.cf_order_id || ''), mode: cf.mode }
  await createOrder(order)
  send(res, 200, {
    ok: true,
    orderId: order.id,
    paymentSessionId: data.payment_session_id,
    mode: cf.mode === 'production' ? 'production' : 'sandbox',
  })
})
