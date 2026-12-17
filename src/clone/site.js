// Store-wide settings shared with the copied page code via globalThis.__SITE__.
// Defaults match the live site exactly; anything the admin changes in
// Admin -> Settings (currency, prices, shipping, tax, Cashfree) is loaded from
// /api/config before the first render.

const site = {
  currency: '$',
  shipping: 9.99,
  taxRate: 0.08,
  whatsapp: '', // store WhatsApp number (digits), set in Admin -> Settings
  products: {}, // id -> { title, price } overrides from the admin panel
  cashfree: { enabled: false, mode: 'sandbox' },
  mergeProducts(list) {
    return list.map((p) => {
      const o = site.products[p.id]
      if (!o) return p
      return {
        ...p,
        title: o.title || p.title,
        price: Number.isFinite(Number(o.price)) && o.price !== '' ? Number(o.price) : p.price,
      }
    })
  },
}

globalThis.__SITE__ = site
export default site

export async function loadSiteConfig() {
  try {
    const ctrl = new AbortController()
    const timer = setTimeout(() => ctrl.abort(), 4000)
    const res = await fetch('/api/config', { signal: ctrl.signal, cache: 'no-store' })
    clearTimeout(timer)
    if (!res.ok) return
    const cfg = await res.json()
    if (typeof cfg.currency === 'string') site.currency = cfg.currency
    if (Number.isFinite(cfg.shipping)) site.shipping = cfg.shipping
    if (Number.isFinite(cfg.taxRate)) site.taxRate = cfg.taxRate
    if (cfg.products && typeof cfg.products === 'object') site.products = cfg.products
    if (typeof cfg.whatsapp === 'string') site.whatsapp = cfg.whatsapp
    if (cfg.cashfree) site.cashfree = cfg.cashfree
    syncStoredCart()
  } catch {
    // API not reachable (e.g. plain `vite dev` without PHP) — keep defaults.
  }
}

// Keep prices/titles of items already sitting in a visitor's cart in step
// with the admin's current catalogue.
function syncStoredCart() {
  try {
    const raw = localStorage.getItem('menpheromones-cart')
    if (!raw) return
    const items = JSON.parse(raw)
    if (!Array.isArray(items)) return
    const next = items.map((it) => {
      const o = site.products[it.id]
      if (!o) return it
      return { ...it, title: o.title || it.title, price: o.price !== '' && o.price != null ? Number(o.price) : it.price }
    })
    localStorage.setItem('menpheromones-cart', JSON.stringify(next))
  } catch {
    /* ignore */
  }
}
