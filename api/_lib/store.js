// Storage on Upstash Redis (add it in Vercel: Storage -> Create -> Upstash for Redis
// -> connect to this project; Vercel then sets KV_REST_API_URL / KV_REST_API_TOKEN).
// Outside Vercel with no Redis configured, an in-memory store is used for local testing.

const REDIS_URL = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL || ''
const REDIS_TOKEN = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN || ''
const useMemory = !(REDIS_URL && REDIS_TOKEN) && !process.env.VERCEL

export const storeReady = Boolean(REDIS_URL && REDIS_TOKEN) || useMemory
export const storeSecret = REDIS_TOKEN || 'local-dev-secret'

export class StoreMissingError extends Error {
  constructor() {
    super('The database is not connected yet. In Vercel, add Upstash Redis to this project (Storage tab) and redeploy.')
  }
}

// ---------------------------------------------------------- in-memory (dev)
const mem = globalThis.__mpMem || (globalThis.__mpMem = new Map())
function memCmd([op, ...a]) {
  op = op.toUpperCase()
  switch (op) {
    case 'GET':
      return mem.has(a[0]) ? mem.get(a[0]) : null
    case 'SET':
      mem.set(a[0], String(a[1]))
      return 'OK'
    case 'DEL':
      return mem.delete(a[0]) ? 1 : 0
    case 'MGET':
      return a.map((k) => (mem.has(k) ? mem.get(k) : null))
    case 'INCR': {
      const v = Number(mem.get(a[0]) || 0) + 1
      mem.set(a[0], String(v))
      return v
    }
    case 'EXPIRE':
      setTimeout(() => mem.delete(a[0]), Number(a[1]) * 1000).unref?.()
      return 1
    case 'LPUSH': {
      const l = mem.get(a[0]) || []
      l.unshift(...a.slice(1).reverse())
      mem.set(a[0], l)
      return l.length
    }
    case 'LRANGE': {
      const l = mem.get(a[0]) || []
      const end = Number(a[2]) === -1 ? l.length : Number(a[2]) + 1
      return l.slice(Number(a[1]), end)
    }
    case 'LREM': {
      const l = (mem.get(a[0]) || []).filter((x) => x !== a[2])
      mem.set(a[0], l)
      return 1
    }
    default:
      throw new Error('memory store: unsupported ' + op)
  }
}

export async function redis(...args) {
  if (useMemory) return memCmd(args)
  if (!storeReady) throw new StoreMissingError()
  const res = await fetch(REDIS_URL, {
    method: 'POST',
    headers: { Authorization: `Bearer ${REDIS_TOKEN}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(args),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok || data.error) throw new Error('Database error: ' + (data.error || res.status))
  return data.result
}

export async function getJSON(key) {
  const v = await redis('GET', key)
  if (v == null) return null
  try {
    return JSON.parse(v)
  } catch {
    return null
  }
}

export const setJSON = (key, value) => redis('SET', key, JSON.stringify(value))
