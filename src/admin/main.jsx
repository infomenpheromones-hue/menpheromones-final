import { StrictMode, useCallback, useEffect, useMemo, useState } from 'react'
import { createRoot } from 'react-dom/client'
import { api } from './api'
import './admin.css'

const STATUS_LABELS = {
  awaiting_payment: 'Awaiting payment',
  payment_failed: 'Payment failed',
  new: 'New',
  confirmed: 'Confirmed',
  shipped: 'Shipped',
  delivered: 'Delivered',
  cancelled: 'Cancelled',
}

const PAYMENT_LABELS = {
  cod: 'COD · to collect',
  cod_collected: 'COD · collected',
  pending: 'Online · pending',
  paid: 'Online · paid',
  failed: 'Online · failed',
}

function money(order, value) {
  return `${order.currency || ''}${Number(value || 0).toFixed(2)}`
}

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleString(undefined, { dateStyle: 'medium', timeStyle: 'short' })
  } catch {
    return iso
  }
}

// ------------------------------------------------------------------ login

function Login({ onLoggedIn }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)

  async function submit(e) {
    e.preventDefault()
    setBusy(true)
    setError('')
    try {
      const d = await api('login', { username, password })
      onLoggedIn(d.username)
    } catch (err) {
      setError(err.message)
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="login-wrap">
      <form className="card login-card" onSubmit={submit}>
        <h1 className="brand">Menpheromones</h1>
        <p className="muted center">Admin Panel</p>
        <label className="field">
          <span>Username</span>
          <input value={username} onChange={(e) => setUsername(e.target.value)} autoComplete="username" required autoFocus />
        </label>
        <label className="field">
          <span>Password</span>
          <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="current-password" required />
        </label>
        {error && <p className="error">{error}</p>}
        <button className="btn btn-gold wide" disabled={busy}>
          {busy ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  )
}

// ----------------------------------------------------------------- orders

function OrderRow({ order, onChange, onDelete }) {
  const [open, setOpen] = useState(false)
  const [busy, setBusy] = useState('')
  const [msg, setMsg] = useState('')
  const c = order.customer || {}

  async function setStatus(status) {
    setBusy('status')
    setMsg('')
    try {
      const d = await api('order_update', { id: order.id, status })
      onChange(d.order)
    } catch (e) {
      setMsg(e.message)
    } finally {
      setBusy('')
    }
  }

  async function refreshPayment() {
    setBusy('refresh')
    setMsg('')
    try {
      const d = await api('order_refresh_payment', { id: order.id })
      onChange(d.order)
      setMsg(`Payment status: ${PAYMENT_LABELS[d.order.paymentStatus] || d.order.paymentStatus}`)
    } catch (e) {
      setMsg(e.message)
    } finally {
      setBusy('')
    }
  }

  async function remove() {
    if (!window.confirm(`Delete order ${order.id}? This cannot be undone.`)) return
    setBusy('delete')
    try {
      await api('order_delete', { id: order.id })
      onDelete(order.id)
    } catch (e) {
      setMsg(e.message)
      setBusy('')
    }
  }

  return (
    <>
      <tr className={open ? 'row open' : 'row'} onClick={() => setOpen((v) => !v)}>
        <td>
          <span className="mono">{order.id}</span>
          <div className="muted small">{formatDate(order.createdAt)}</div>
        </td>
        <td>
          {c.firstName} {c.lastName}
          <div className="muted small">{c.phone}</div>
        </td>
        <td className="hide-sm">{order.items.reduce((n, i) => n + i.quantity, 0)} item(s)</td>
        <td className="strong">{money(order, order.total)}</td>
        <td>
          <span className={`pill pay-${order.paymentStatus}`}>{PAYMENT_LABELS[order.paymentStatus] || order.paymentStatus}</span>
        </td>
        <td>
          <span className={`pill st-${order.status}`}>{STATUS_LABELS[order.status] || order.status}</span>
        </td>
      </tr>
      {open && (
        <tr className="detail">
          <td colSpan={6}>
            <div className="detail-grid">
              <div>
                <h4>Customer</h4>
                <p>
                  {c.firstName} {c.lastName}
                  <br />
                  <a href={`tel:${c.phone}`}>{c.phone}</a>
                  <br />
                  <a href={`mailto:${c.email}`}>{c.email}</a>
                </p>
                <h4>Ship to</h4>
                <p>
                  {c.address}
                  <br />
                  {c.city}, {c.state} {c.zipCode}
                  <br />
                  {c.country}
                </p>
              </div>
              <div>
                <h4>Items</h4>
                <table className="items">
                  <tbody>
                    {order.items.map((i) => (
                      <tr key={i.id}>
                        <td>{i.title}</td>
                        <td>× {i.quantity}</td>
                        <td className="right">{money(order, i.lineTotal)}</td>
                      </tr>
                    ))}
                    <tr className="sub">
                      <td colSpan={2}>Subtotal</td>
                      <td className="right">{money(order, order.subtotal)}</td>
                    </tr>
                    <tr className="sub">
                      <td colSpan={2}>Shipping</td>
                      <td className="right">{money(order, order.shipping)}</td>
                    </tr>
                    <tr className="sub">
                      <td colSpan={2}>Tax</td>
                      <td className="right">{money(order, order.tax)}</td>
                    </tr>
                    <tr className="total">
                      <td colSpan={2}>Total</td>
                      <td className="right">{money(order, order.total)}</td>
                    </tr>
                  </tbody>
                </table>
                <p className="muted small">
                  Payment: {order.paymentMethod === 'cod' ? 'Cash on Delivery' : `Online (Cashfree ${order.cashfree?.mode || ''})`}
                  {order.paidAt ? ` · paid ${formatDate(order.paidAt)}` : ''}
                </p>
              </div>
              <div>
                <h4>Update status</h4>
                <select value={order.status} disabled={busy === 'status'} onChange={(e) => setStatus(e.target.value)}>
                  {Object.entries(STATUS_LABELS).map(([k, v]) => (
                    <option key={k} value={k}>
                      {v}
                    </option>
                  ))}
                </select>
                <div className="actions">
                  {order.paymentMethod === 'online' && order.paymentStatus !== 'paid' && (
                    <button className="btn btn-outline" onClick={refreshPayment} disabled={!!busy}>
                      {busy === 'refresh' ? 'Checking…' : 'Re-check payment'}
                    </button>
                  )}
                  <button className="btn btn-danger" onClick={remove} disabled={!!busy}>
                    Delete order
                  </button>
                </div>
                {msg && <p className="muted small">{msg}</p>}
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}

const FILTERS = {
  all: { label: 'All', test: () => true },
  open: { label: 'To fulfil', test: (o) => ['new', 'confirmed'].includes(o.status) },
  shipped: { label: 'Shipped', test: (o) => o.status === 'shipped' },
  delivered: { label: 'Delivered', test: (o) => o.status === 'delivered' },
  unpaid: { label: 'Unpaid online', test: (o) => ['awaiting_payment', 'payment_failed'].includes(o.status) },
  cancelled: { label: 'Cancelled', test: (o) => o.status === 'cancelled' },
}

function Orders() {
  const [orders, setOrders] = useState(null)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState('all')
  const [q, setQ] = useState('')

  const load = useCallback(async () => {
    setError('')
    try {
      const d = await api('orders')
      setOrders(d.orders)
    } catch (e) {
      setError(e.message)
    }
  }, [])

  useEffect(() => {
    load()
    const t = setInterval(load, 30000)
    return () => clearInterval(t)
  }, [load])

  const shown = useMemo(() => {
    if (!orders) return []
    const needle = q.trim().toLowerCase()
    return orders.filter(FILTERS[filter].test).filter((o) => {
      if (!needle) return true
      const c = o.customer || {}
      return [o.id, c.firstName, c.lastName, c.phone, c.email, c.city].join(' ').toLowerCase().includes(needle)
    })
  }, [orders, filter, q])

  const stats = useMemo(() => {
    const list = orders || []
    const real = list.filter((o) => !['awaiting_payment', 'payment_failed', 'cancelled'].includes(o.status))
    return {
      total: real.length,
      toFulfil: list.filter(FILTERS.open.test).length,
      cod: real.filter((o) => o.paymentMethod === 'cod').length,
      online: real.filter((o) => o.paymentStatus === 'paid').length,
    }
  }, [orders])

  const update = (o) => setOrders((list) => list.map((x) => (x.id === o.id ? o : x)))
  const remove = (id) => setOrders((list) => list.filter((x) => x.id !== id))

  return (
    <section>
      <div className="stats">
        <div className="card stat">
          <span className="muted small">Orders</span>
          <strong>{stats.total}</strong>
        </div>
        <div className="card stat">
          <span className="muted small">To fulfil</span>
          <strong>{stats.toFulfil}</strong>
        </div>
        <div className="card stat">
          <span className="muted small">Cash on Delivery</span>
          <strong>{stats.cod}</strong>
        </div>
        <div className="card stat">
          <span className="muted small">Paid online</span>
          <strong>{stats.online}</strong>
        </div>
      </div>

      <div className="toolbar">
        <div className="chips">
          {Object.entries(FILTERS).map(([k, f]) => (
            <button key={k} className={filter === k ? 'chip active' : 'chip'} onClick={() => setFilter(k)}>
              {f.label}
            </button>
          ))}
        </div>
        <input className="search" placeholder="Search name, phone, order ID…" value={q} onChange={(e) => setQ(e.target.value)} />
        <button className="btn btn-outline" onClick={load}>
          Refresh
        </button>
      </div>

      {error && <p className="error">{error}</p>}
      {!orders && !error && <p className="muted">Loading orders…</p>}
      {orders && shown.length === 0 && <div className="card empty">No orders here yet.</div>}
      {shown.length > 0 && (
        <div className="card table-card">
          <table className="orders">
            <thead>
              <tr>
                <th>Order</th>
                <th>Customer</th>
                <th className="hide-sm">Items</th>
                <th>Total</th>
                <th>Payment</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {shown.map((o) => (
                <OrderRow key={o.id} order={o} onChange={update} onDelete={remove} />
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}

// --------------------------------------------------------------- settings

function CashfreeSettings({ settings, onSaved }) {
  const cf = settings.cashfree
  const [enabled, setEnabled] = useState(cf.enabled)
  const [mode, setMode] = useState(cf.mode)
  const [appId, setAppId] = useState(cf.appId)
  const [secretKey, setSecretKey] = useState('')
  const [msg, setMsg] = useState({ text: '', bad: false })
  const [busy, setBusy] = useState('')

  async function save(e) {
    e.preventDefault()
    setBusy('save')
    setMsg({ text: '', bad: false })
    try {
      const d = await api('settings_save', { cashfree: { enabled, mode, appId, secretKey } })
      setSecretKey('')
      onSaved(d.settings)
      setMsg({
        text: d.settings.cashfree.ready ? 'Saved. Online payment is now live on the checkout page.' : 'Saved.',
        bad: false,
      })
    } catch (err) {
      setMsg({ text: err.message, bad: true })
    } finally {
      setBusy('')
    }
  }

  async function test() {
    setBusy('test')
    setMsg({ text: '', bad: false })
    try {
      const d = await api('cashfree_test', {})
      setMsg({ text: d.message, bad: false })
    } catch (err) {
      setMsg({ text: err.message, bad: true })
    } finally {
      setBusy('')
    }
  }

  return (
    <form className="card" onSubmit={save}>
      <div className="card-head">
        <h3>Cashfree online payments</h3>
        <span className={`pill ${cf.ready ? 'pay-paid' : 'pay-pending'}`}>{cf.ready ? `Live · ${cf.mode}` : 'Off'}</span>
      </div>
      <p className="muted small">
        Paste your keys from Cashfree Dashboard → Payment Gateway → Developers → API Keys. Use <b>Test/Sandbox</b> keys with
        Sandbox mode and <b>Production</b> keys with Production mode. Once saved and switched on, customers will see a “Pay
        Online” option at checkout. Cash on Delivery always stays available.
      </p>
      <label className="toggle">
        <input type="checkbox" checked={enabled} onChange={(e) => setEnabled(e.target.checked)} />
        <span>Enable online payment at checkout</span>
      </label>
      <label className="field">
        <span>Environment</span>
        <select value={mode} onChange={(e) => setMode(e.target.value)}>
          <option value="sandbox">Sandbox (testing)</option>
          <option value="production">Production (real money)</option>
        </select>
      </label>
      <label className="field">
        <span>App ID (Client ID)</span>
        <input value={appId} onChange={(e) => setAppId(e.target.value)} placeholder="e.g. TEST1234567890abcdef" autoComplete="off" spellCheck={false} />
      </label>
      <label className="field">
        <span>Secret Key</span>
        <input
          type="password"
          value={secretKey}
          onChange={(e) => setSecretKey(e.target.value)}
          placeholder={cf.hasSecret ? `Saved (${cf.secretHint}) — paste a new key to replace` : 'Paste your secret key'}
          autoComplete="new-password"
          spellCheck={false}
        />
      </label>
      {msg.text && <p className={msg.bad ? 'error' : 'ok'}>{msg.text}</p>}
      <div className="actions">
        <button className="btn btn-gold" disabled={!!busy}>
          {busy === 'save' ? 'Saving…' : 'Save'}
        </button>
        <button type="button" className="btn btn-outline" onClick={test} disabled={!!busy || !cf.hasSecret}>
          {busy === 'test' ? 'Testing…' : 'Test connection'}
        </button>
      </div>
      <p className="muted small">
        Online payments are charged in INR by Cashfree, using the order total shown at checkout. Set your currency symbol
        and prices below to match.
      </p>
    </form>
  )
}

function StoreSettings({ settings, onSaved }) {
  const [currency, setCurrency] = useState(settings.currency)
  const [shipping, setShipping] = useState(String(settings.shipping))
  const [taxPercent, setTaxPercent] = useState(String(settings.taxPercent))
  const [whatsapp, setWhatsapp] = useState(settings.whatsapp || '')
  const [msg, setMsg] = useState({ text: '', bad: false })
  const [busy, setBusy] = useState(false)

  async function save(e) {
    e.preventDefault()
    setBusy(true)
    setMsg({ text: '', bad: false })
    try {
      const d = await api('settings_save', {
        currency,
        shipping,
        taxPercent,
        whatsapp,
      })
      onSaved(d.settings)
      setMsg({ text: 'Saved.', bad: false })
    } catch (err) {
      setMsg({ text: err.message, bad: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card" onSubmit={save}>
      <div className="card-head">
        <h3>Store settings</h3>
      </div>
      <div className="grid3">
        <label className="field">
          <span>Currency symbol</span>
          <input value={currency} onChange={(e) => setCurrency(e.target.value)} maxLength={5} placeholder="₹" />
        </label>
        <label className="field">
          <span>Shipping fee</span>
          <input type="number" min="0" step="0.01" value={shipping} onChange={(e) => setShipping(e.target.value)} />
        </label>
        <label className="field">
          <span>Tax %</span>
          <input type="number" min="0" max="100" step="0.01" value={taxPercent} onChange={(e) => setTaxPercent(e.target.value)} />
        </label>
      </div>
      <label className="field">
        <span>WhatsApp number for “Order on WhatsApp” (with country code, e.g. 919876543210 — leave empty to hide the button)</span>
        <input inputMode="tel" value={whatsapp} onChange={(e) => setWhatsapp(e.target.value)} placeholder="919876543210" />
      </label>
      {msg.text && <p className={msg.bad ? 'error' : 'ok'}>{msg.text}</p>}
      <div className="actions">
        <button className="btn btn-gold" disabled={busy}>
          {busy ? 'Saving…' : 'Save settings'}
        </button>
      </div>
    </form>
  )
}

function PasswordSettings({ username, onUsername }) {
  const [current, setCurrent] = useState('')
  const [next, setNext] = useState('')
  const [user, setUser] = useState(username)
  const [msg, setMsg] = useState({ text: '', bad: false })
  const [busy, setBusy] = useState(false)

  async function save(e) {
    e.preventDefault()
    setBusy(true)
    setMsg({ text: '', bad: false })
    try {
      await api('password_change', { current, next, username: user })
      setCurrent('')
      setNext('')
      onUsername(user)
      setMsg({ text: 'Login details updated.', bad: false })
    } catch (err) {
      setMsg({ text: err.message, bad: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <form className="card" onSubmit={save}>
      <div className="card-head">
        <h3>Admin login</h3>
      </div>
      <label className="field">
        <span>Username</span>
        <input value={user} onChange={(e) => setUser(e.target.value)} required autoComplete="username" />
      </label>
      <label className="field">
        <span>Current password</span>
        <input type="password" value={current} onChange={(e) => setCurrent(e.target.value)} required autoComplete="current-password" />
      </label>
      <label className="field">
        <span>New password (min 8 characters)</span>
        <input type="password" value={next} onChange={(e) => setNext(e.target.value)} required minLength={8} autoComplete="new-password" />
      </label>
      {msg.text && <p className={msg.bad ? 'error' : 'ok'}>{msg.text}</p>}
      <div className="actions">
        <button className="btn btn-gold" disabled={busy}>
          {busy ? 'Saving…' : 'Update login'}
        </button>
      </div>
    </form>
  )
}

function Settings({ username, onUsername }) {
  const [settings, setSettings] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api('settings')
      .then((d) => setSettings(d.settings))
      .catch((e) => setError(e.message))
  }, [])

  if (error) return <p className="error">{error}</p>
  if (!settings) return <p className="muted">Loading settings…</p>
  return (
    <section className="settings">
      <CashfreeSettings settings={settings} onSaved={setSettings} />
      <StoreSettings settings={settings} onSaved={setSettings} />
      <PasswordSettings username={username} onUsername={onUsername} />
    </section>
  )
}

// ------------------------------------------------------ products & images

// Shrinks a picture in the browser (max `maxSize` px, JPEG) before upload.
function readImage(file, maxSize) {
  return new Promise((resolve, reject) => {
    if (!/^image\/(jpeg|png|webp|gif)$/.test(file.type)) return reject(new Error('Please choose a JPG, PNG or WebP image.'))
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      URL.revokeObjectURL(url)
      const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      const ctx = canvas.getContext('2d')
      ctx.fillStyle = '#111'
      ctx.fillRect(0, 0, canvas.width, canvas.height)
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
      resolve(canvas.toDataURL('image/jpeg', 0.85))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('That file could not be read as an image.'))
    }
    img.src = url
  })
}

async function uploadImage(file, maxSize) {
  const dataUrl = await readImage(file, maxSize)
  const d = await api('image_upload', { dataUrl })
  return d.url
}

function ImagePicker({ src, onChange, maxSize, label = 'Change photo', onError }) {
  const [busy, setBusy] = useState(false)
  async function pick(e) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setBusy(true)
    onError?.('')
    try {
      onChange(await uploadImage(file, maxSize))
    } catch (err) {
      onError?.(err.message)
    } finally {
      setBusy(false)
    }
  }
  return (
    <div className="picker">
      <img src={src} alt="" />
      <label className="btn btn-outline btn-sm">
        {busy ? 'Uploading…' : label}
        <input type="file" accept="image/jpeg,image/png,image/webp" onChange={pick} disabled={busy} hidden />
      </label>
    </div>
  )
}

let newKey = 0
const editable = (p) => ({ ...p, price: String(p.price), _key: p.id })

function ProductsEditor({ settings, onSaved }) {
  const [list, setList] = useState(() => settings.products.map(editable))
  const [msg, setMsg] = useState({ text: '', bad: false })
  const [busy, setBusy] = useState(false)

  const set = (key, field, val) => setList((l) => l.map((p) => (p._key === key ? { ...p, [field]: val } : p)))
  const move = (i, d) =>
    setList((l) => {
      const n = [...l]
      ;[n[i], n[i + d]] = [n[i + d], n[i]]
      return n
    })
  const add = () =>
    setList((l) => [
      ...l,
      { _key: `new${++newKey}`, id: '', title: '', tagline: '', price: '', image: '/soap.jpeg', description: '', hidden: false },
    ])
  const remove = (key, title) => {
    if (window.confirm(`Delete "${title || 'this product'}"? Click "Save products" afterwards to make it final.`)) {
      setList((l) => l.filter((p) => p._key !== key))
    }
  }

  async function save() {
    setBusy(true)
    setMsg({ text: '', bad: false })
    try {
      const d = await api('products_save', { products: list.map(({ _key, ...p }) => p) })
      onSaved(d.settings)
      setList(d.settings.products.map(editable))
      setMsg({ text: 'Products saved — the website shows them now.', bad: false })
    } catch (err) {
      setMsg({ text: err.message, bad: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card">
      <div className="card-head">
        <h3>Products</h3>
        <button className="btn btn-outline btn-sm" onClick={add}>
          + Add product
        </button>
      </div>
      <p className="muted small">
        Edit, add, reorder, hide or delete products. Changes go live when you click “Save products”.
      </p>
      <div className="pe-list">
        {list.map((p, i) => (
          <div className={`pe-item${p.hidden ? ' is-hidden' : ''}`} key={p._key}>
            <ImagePicker
              src={p.image}
              maxSize={1200}
              onChange={(url) => set(p._key, 'image', url)}
              onError={(t) => t && setMsg({ text: t, bad: true })}
            />
            <div className="pe-fields">
              <div className="pe-row">
                <label className="field">
                  <span>Name *</span>
                  <input value={p.title} onChange={(e) => set(p._key, 'title', e.target.value)} maxLength={120} />
                </label>
                <label className="field pe-price">
                  <span>Price *</span>
                  <input
                    type="number"
                    min="0"
                    step="0.01"
                    value={p.price}
                    onChange={(e) => set(p._key, 'price', e.target.value)}
                  />
                </label>
              </div>
              <label className="field">
                <span>Short line under the name</span>
                <input value={p.tagline} onChange={(e) => set(p._key, 'tagline', e.target.value)} maxLength={160} />
              </label>
              <label className="field">
                <span>Description (shown in Quick View)</span>
                <textarea
                  rows={3}
                  value={p.description}
                  onChange={(e) => set(p._key, 'description', e.target.value)}
                  maxLength={2000}
                />
              </label>
              <div className="pe-actions">
                <label className="toggle">
                  <input type="checkbox" checked={p.hidden} onChange={(e) => set(p._key, 'hidden', e.target.checked)} />
                  <span>Hide from website</span>
                </label>
                <span className="pe-spacer" />
                <button className="btn btn-outline btn-sm" onClick={() => move(i, -1)} disabled={i === 0} title="Move up">
                  ↑
                </button>
                <button
                  className="btn btn-outline btn-sm"
                  onClick={() => move(i, 1)}
                  disabled={i === list.length - 1}
                  title="Move down"
                >
                  ↓
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => remove(p._key, p.title)}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        ))}
        {!list.length && <p className="muted">No products. Click “+ Add product”.</p>}
      </div>
      {msg.text && <p className={msg.bad ? 'error' : 'ok'}>{msg.text}</p>}
      <div className="actions">
        <button className="btn btn-gold" onClick={save} disabled={busy}>
          {busy ? 'Saving…' : 'Save products'}
        </button>
      </div>
    </div>
  )
}

function SiteImagesEditor({ settings, onSaved }) {
  const [images, setImages] = useState(() => Object.fromEntries(settings.images.map((i) => [i.key, i.src])))
  const [msg, setMsg] = useState({ text: '', bad: false })
  const [busy, setBusy] = useState(false)

  async function save() {
    setBusy(true)
    setMsg({ text: '', bad: false })
    try {
      const d = await api('images_save', { images })
      onSaved(d.settings)
      setMsg({ text: 'Images saved — the website shows them now.', bad: false })
    } catch (err) {
      setMsg({ text: err.message, bad: true })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card">
      <div className="card-head">
        <h3>Website images</h3>
      </div>
      <p className="muted small">Replace the home page banner and the ingredient pictures, then click “Save images”.</p>
      <div className="si-grid">
        {settings.images.map((img) => (
          <div className="si-item" key={img.key}>
            <span className="si-label">{img.label}</span>
            <ImagePicker
              src={images[img.key]}
              maxSize={img.key === 'hero' ? 2000 : 1000}
              label="Upload new"
              onChange={(url) => setImages((m) => ({ ...m, [img.key]: url }))}
              onError={(t) => t && setMsg({ text: t, bad: true })}
            />
            {images[img.key] !== img.defaultSrc && (
              <button
                className="btn btn-outline btn-sm"
                onClick={() => setImages((m) => ({ ...m, [img.key]: img.defaultSrc }))}
              >
                Reset to original
              </button>
            )}
          </div>
        ))}
      </div>
      {msg.text && <p className={msg.bad ? 'error' : 'ok'}>{msg.text}</p>}
      <div className="actions">
        <button className="btn btn-gold" onClick={save} disabled={busy}>
          {busy ? 'Saving…' : 'Save images'}
        </button>
      </div>
    </div>
  )
}

function Catalog() {
  const [settings, setSettings] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    api('settings')
      .then((d) => setSettings(d.settings))
      .catch((e) => setError(e.message))
  }, [])

  if (error) return <p className="error">{error}</p>
  if (!settings) return <p className="muted">Loading…</p>
  return (
    <section className="catalog">
      <ProductsEditor settings={settings} onSaved={setSettings} />
      <SiteImagesEditor settings={settings} onSaved={setSettings} />
    </section>
  )
}

// -------------------------------------------------------------------- app

function App() {
  const [user, setUser] = useState(undefined)
  const [tab, setTab] = useState(() => {
    const h = window.location.hash.slice(1)
    return ['settings', 'products'].includes(h) ? h : 'orders'
  })

  useEffect(() => {
    api('me')
      .then((d) => setUser(d.username))
      .catch(() => setUser(null))
  }, [])

  useEffect(() => {
    window.location.hash = tab === 'orders' ? '' : tab
  }, [tab])

  async function logout() {
    await api('logout', {}).catch(() => {})
    setUser(null)
  }

  if (user === undefined) return <div className="login-wrap muted">Loading…</div>
  if (!user) return <Login onLoggedIn={setUser} />

  return (
    <div className="shell">
      <header className="topbar">
        <span className="brand small-brand">Menpheromones</span>
        <nav>
          <button className={tab === 'orders' ? 'tab active' : 'tab'} onClick={() => setTab('orders')}>
            Orders
          </button>
          <button className={tab === 'products' ? 'tab active' : 'tab'} onClick={() => setTab('products')}>
            Products &amp; Images
          </button>
          <button className={tab === 'settings' ? 'tab active' : 'tab'} onClick={() => setTab('settings')}>
            Settings
          </button>
        </nav>
        <div className="who">
          <a href="/" target="_blank" rel="noreferrer" className="muted small">
            View site ↗
          </a>
          <button className="btn btn-outline btn-sm" onClick={logout}>
            Log out
          </button>
        </div>
      </header>
      <main className="content">
        {tab === 'orders' && <Orders />}
        {tab === 'products' && <Catalog />}
        {tab === 'settings' && <Settings username={user} onUsername={setUser} />}
      </main>
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
)
