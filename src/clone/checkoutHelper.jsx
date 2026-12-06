// Real order placement for the copied checkout page (registered as module
// 900001 in the clone runtime). The live site only simulated an order; this
// saves it to the admin panel and, for online payments, hands off to Cashfree.
import { useEffect, useState } from 'react'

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
