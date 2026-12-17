// Real order placement for the copied checkout page (registered as module
// 900001 in the clone runtime). The live site only simulated an order; this
// saves it to the admin panel and, for online payments, hands off to Cashfree.
import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'

const site = () => globalThis.__SITE__

export function PaymentOptions({ value, onChange }) {
  const online = site().cashfree?.enabled
  const options = [
    {
      id: 'cod',
      title: 'Cash on Delivery',
      text: 'Pay in cash when your order arrives.',
    },
  ]
  if (online) {
    options.push({
      id: 'online',
      title: 'Pay Online',
      text: 'UPI, Cards, Net Banking & Wallets — secured by Cashfree.',
    })
  }
  const selected = options.some((o) => o.id === value) ? value : 'cod'

  return (
    <div className="space-y-4" role="radiogroup" aria-label="Payment method">
      {options.map((o) => (
        <label key={o.id} className={`mp-pay-option${selected === o.id ? ' is-active' : ''}`}>
          <input
            type="radio"
            name="paymentMethod"
            value={o.id}
            checked={selected === o.id}
            onChange={() => onChange(o.id)}
          />
          <span className="mp-pay-dot" aria-hidden="true" />
          <span className="mp-pay-body">
            <span className="mp-pay-title">{o.title}</span>
            <span className="mp-pay-text">{o.text}</span>
          </span>
        </label>
      ))}
    </div>
  )
}

let sdkPromise
function loadCashfreeSdk() {
  if (window.Cashfree) return Promise.resolve(window.Cashfree)
  if (!sdkPromise) {
    sdkPromise = new Promise((resolve, reject) => {
      const s = document.createElement('script')
      s.src = 'https://sdk.cashfree.com/js/v3/cashfree.js'
      s.onload = () => (window.Cashfree ? resolve(window.Cashfree) : reject(new Error('Payment gateway failed to load.')))
      s.onerror = () => {
        sdkPromise = undefined
        reject(new Error('Could not load the payment gateway. Check your connection and try again.'))
      }
      document.head.appendChild(s)
    })
  }
  return sdkPromise
}

export async function placeOrder({ form, items, clearCart, router }) {
  const method = form.paymentMethod === 'online' && site().cashfree?.enabled ? 'online' : 'cod'
  const res = await fetch('/api/order', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customer: {
        email: form.email,
        phone: form.phone,
        firstName: form.firstName,
        lastName: form.lastName,
        address: form.address,
        city: form.city,
        state: form.state,
        zipCode: form.zipCode,
        country: form.country,
      },
      items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
      paymentMethod: method,
    }),
  })
  let data = {}
  try {
    data = await res.json()
  } catch {
    /* non-JSON error page */
  }
  if (!res.ok || !data.ok) {
    throw new Error(data.error || 'We could not place your order right now. Please try again.')
  }

  if (method === 'cod') {
    clearCart()
    router.push(`/checkout/confirmation?order_id=${encodeURIComponent(data.orderId)}`)
    return
  }

  const Cashfree = await loadCashfreeSdk()
  const cashfree = Cashfree({ mode: data.mode === 'production' ? 'production' : 'sandbox' })
  const result = await cashfree.checkout({ paymentSessionId: data.paymentSessionId, redirectTarget: '_self' })
  if (result && result.error) throw new Error(result.error.message || 'Payment could not be started.')
}

// Used by the confirmation page: checks the order (and, for online orders,
// the payment with Cashfree) and clears the cart once it is confirmed.
export function useOrderStatus(clearCart) {
  const [state, setState] = useState(() => {
    const id = new URLSearchParams(window.location.search).get('order_id')
    return { orderId: id, status: id ? 'loading' : 'confirmed' }
  })

  useEffect(() => {
    if (!state.orderId) return
    let cancelled = false
    fetch(`/api/verify?order_id=${encodeURIComponent(state.orderId)}`, { cache: 'no-store' })
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return
        const status = d.status === 'failed' ? 'failed' : d.status === 'pending' ? 'pending' : 'confirmed'
        if (status === 'confirmed' && clearCart) clearCart()
        setState((s) => ({ ...s, status }))
      })
      .catch(() => !cancelled && setState((s) => ({ ...s, status: 'confirmed' })))
    return () => {
      cancelled = true
    }
  }, [state.orderId])

  return state
}

// ------------------------------------------------------------------ Buy Now
// "Buy Now" on a product opens a quick order form: place a Cash on Delivery
// order straight away, or send the same details to the store on WhatsApp.

const money = (n) => `${site().currency}${Number(n || 0).toFixed(2)}`

export function BuyNowButton({ product, className, label = 'Buy Now', onOpen }) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        type="button"
        className={className}
        onClick={() => {
          onOpen?.()
          setOpen(true)
        }}
      >
        {label}
      </button>
      {open && createPortal(<BuyNowModal product={product} onClose={() => setOpen(false)} />, document.body)}
    </>
  )
}

const EMPTY = { name: '', phone: '', address: '', city: '', state: '', zipCode: '', email: '' }

function BuyNowModal({ product, onClose }) {
  const [qty, setQty] = useState(1)
  const [f, setF] = useState(EMPTY)
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [done, setDone] = useState(null) // order id once a COD order is placed
  const wa = site().whatsapp

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && !busy && onClose()
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [busy, onClose])

  const subtotal = product.price * qty
  const shipping = Number(site().shipping) || 0
  const tax = subtotal * (Number(site().taxRate) || 0)
  const total = subtotal + shipping + tax
  const set = (k) => (e) => setF((v) => ({ ...v, [k]: e.target.value }))

  function check() {
    if (!f.name.trim() || !f.phone.trim() || !f.address.trim() || !f.city.trim() || !f.zipCode.trim()) {
      return 'Please fill in your name, phone, address, city and pincode.'
    }
    if (f.phone.replace(/\D/g, '').length < 10) return 'Please enter a valid 10-digit phone number.'
    return ''
  }

  async function placeCod(e) {
    e.preventDefault()
    const bad = check()
    if (bad) return setError(bad)
    setError('')
    setBusy(true)
    const [firstName, ...rest] = f.name.trim().split(/\s+/)
    try {
      const res = await fetch('/api/order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          source: 'buy-now',
          paymentMethod: 'cod',
          customer: {
            firstName,
            lastName: rest.join(' '),
            email: f.email.trim(),
            phone: f.phone,
            address: f.address,
            city: f.city,
            state: f.state,
            zipCode: f.zipCode,
            country: 'India',
          },
          items: [{ id: product.id, quantity: qty }],
        }),
      })
      let data = {}
      try {
        data = await res.json()
      } catch {
        /* non-JSON error page */
      }
      if (!res.ok || !data.ok) throw new Error(data.error || 'We could not place your order right now. Please try again.')
      setDone(data.orderId)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  function orderOnWhatsApp() {
    const bad = check()
    if (bad) return setError(bad)
    setError('')
    const lines = [
      'Hi! I would like to order:',
      `${product.title} x ${qty} = ${money(subtotal)}`,
      `Total (incl. shipping & tax): ${money(total)}`,
      'Payment: Cash on Delivery',
      '',
      `Name: ${f.name.trim()}`,
      `Phone: ${f.phone.trim()}`,
      `Address: ${f.address.trim()}, ${f.city.trim()}${f.state.trim() ? ', ' + f.state.trim() : ''} - ${f.zipCode.trim()}`,
    ]
    if (f.email.trim()) lines.push(`Email: ${f.email.trim()}`)
    window.open(`https://wa.me/${wa}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
  }

  return (
    <div className="mp-bn-overlay" onMouseDown={(e) => e.target === e.currentTarget && !busy && onClose()}>
      <div className="mp-bn" role="dialog" aria-modal="true" aria-label={`Buy ${product.title}`}>
        <button type="button" className="mp-bn-close" onClick={onClose} disabled={busy} aria-label="Close">
          ×
        </button>

        {done ? (
          <div className="mp-bn-done">
            <div className="mp-bn-tick" aria-hidden="true">✓</div>
            <h3>Order placed!</h3>
            <p>
              Your order <strong>{done}</strong> is confirmed. Pay {money(total)} in cash when it arrives — we'll call you
              on {f.phone.trim()} before delivery.
            </p>
            <button type="button" className="mp-bn-btn mp-bn-gold" onClick={onClose}>
              Continue shopping
            </button>
          </div>
        ) : (
          <form onSubmit={placeCod} noValidate>
            <div className="mp-bn-product">
              <img src={product.image} alt="" />
              <div>
                <h3>{product.title}</h3>
                <p>{money(product.price)}</p>
                <div className="mp-bn-qty" aria-label="Quantity">
                  <button type="button" onClick={() => setQty((q) => Math.max(1, q - 1))} aria-label="Decrease quantity">
                    −
                  </button>
                  <span>{qty}</span>
                  <button type="button" onClick={() => setQty((q) => Math.min(10, q + 1))} aria-label="Increase quantity">
                    +
                  </button>
                </div>
              </div>
            </div>

            <div className="mp-bn-grid">
              <input className="mp-bn-full" placeholder="Full name *" autoComplete="name" value={f.name} onChange={set('name')} />
              <input
                className="mp-bn-full"
                placeholder="Phone number *"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                value={f.phone}
                onChange={set('phone')}
              />
              <textarea
                className="mp-bn-full"
                placeholder="House no., street, area *"
                rows={2}
                autoComplete="street-address"
                value={f.address}
                onChange={set('address')}
              />
              <input placeholder="City *" autoComplete="address-level2" value={f.city} onChange={set('city')} />
              <input
                placeholder="Pincode *"
                inputMode="numeric"
                autoComplete="postal-code"
                value={f.zipCode}
                onChange={set('zipCode')}
              />
              <input placeholder="State" autoComplete="address-level1" value={f.state} onChange={set('state')} />
              <input placeholder="Email (optional)" type="email" autoComplete="email" value={f.email} onChange={set('email')} />
            </div>

            <dl className="mp-bn-sum">
              <dt>Subtotal</dt>
              <dd>{money(subtotal)}</dd>
              <dt>Shipping</dt>
              <dd>{money(shipping)}</dd>
              {tax > 0 && (
                <>
                  <dt>Tax</dt>
                  <dd>{money(tax)}</dd>
                </>
              )}
              <dt className="mp-bn-total">Total</dt>
              <dd className="mp-bn-total">{money(total)}</dd>
            </dl>

            {error && <p className="mp-bn-error">{error}</p>}

            <button className="mp-bn-btn mp-bn-gold" disabled={busy}>
              {busy ? 'Placing order…' : 'Place Order — Cash on Delivery'}
            </button>
            {wa && (
              <button type="button" className="mp-bn-btn mp-bn-wa" onClick={orderOnWhatsApp} disabled={busy}>
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="currentColor">
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91C21.95 6.45 17.5 2 12.04 2Zm5.8 14.02c-.24.68-1.42 1.31-1.96 1.36-.5.05-.97.23-3.27-.68-2.76-1.09-4.5-3.92-4.64-4.1-.13-.18-1.1-1.47-1.1-2.81 0-1.33.7-1.99.95-2.26.24-.27.53-.34.71-.34l.51.01c.16 0 .38-.06.6.46.24.55.79 1.9.86 2.04.07.13.11.3.02.48-.09.18-.13.29-.27.45-.13.16-.28.35-.4.47-.13.13-.27.28-.12.55.16.27.7 1.15 1.5 1.86 1.03.92 1.9 1.2 2.17 1.34.27.13.43.11.58-.07.16-.18.67-.78.85-1.05.18-.27.36-.22.6-.13.25.09 1.57.74 1.84.88.27.13.45.2.51.31.07.11.07.65-.17 1.33Z" />
                </svg>
                Order on WhatsApp
              </button>
            )}
            <p className="mp-bn-note">Cash on Delivery available · Pay when your order arrives</p>
          </form>
        )}
      </div>
    </div>
  )
}
