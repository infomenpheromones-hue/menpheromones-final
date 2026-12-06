// Minimal re-implementation of the Turbopack browser runtime.
//
// The storefront is a 1:1 copy of menpheromones.in, which was built with
// Next.js (Turbopack). Instead of re-typing every component by hand, the
// original compiled chunks live in ./chunks and run unchanged through this
// tiny module loader, so every class name, animation timing and easing is
// byte-for-byte what the live site ships. React, ReactDOM and Next's router
// are supplied as "external" modules (see EXTERNALS below).

const hasOwn = Object.prototype.hasOwnProperty
const toStringTag = typeof Symbol !== 'undefined' && Symbol.toStringTag

const factories = new Map() // module id -> factory function
const cache = {} // module id -> { id, exports, namespaceObject }

function define(obj, key, desc) {
  if (!hasOwn.call(obj, key)) Object.defineProperty(obj, key, desc)
}

function getModule(id) {
  let m = cache[id]
  if (!m) cache[id] = m = { id, exports: {}, namespaceObject: undefined }
  return m
}

// ESM export definition — same encoding as Turbopack's `c()`:
// [name, getter(, setter)] or [name, 0, value]
function esmExport(exports, list) {
  define(exports, '__esModule', { value: true })
  if (toStringTag) define(exports, toStringTag, { value: 'Module' })
  let i = 0
  while (i < list.length) {
    const name = list[i++]
    const tag = list[i++]
    if (typeof tag === 'number') {
      if (tag === 0) define(exports, name, { value: list[i++], enumerable: true, writable: false })
      else throw new Error(`unexpected tag: ${tag}`)
    } else if (typeof list[i] === 'function') {
      define(exports, name, { get: tag, set: list[i++], enumerable: true })
    } else {
      define(exports, name, { get: tag, enumerable: true })
    }
  }
  Object.seal(exports)
}

const getProto = Object.getPrototypeOf
const stopProtos = [null, getProto({}), getProto([]), getProto(getProto)]

// CommonJS -> ESM namespace interop (Turbopack's `h()`).
function interopNamespace(raw, ns, isEsm) {
  const list = []
  let defaultIdx = -1
  for (let p = raw; (typeof p === 'object' || typeof p === 'function') && !stopProtos.includes(p); p = getProto(p)) {
    for (const key of Object.getOwnPropertyNames(p)) {
      list.push(key, () => raw[key])
      if (defaultIdx === -1 && key === 'default') defaultIdx = list.length - 1
    }
  }
  if (!(isEsm && defaultIdx >= 0)) {
    if (defaultIdx >= 0) list.splice(defaultIdx, 1, 0, raw)
    else list.push('default', 0, raw)
  }
  esmExport(ns, list)
  return ns
}

function Context(module, exports) {
  this.m = module
  this.e = exports
}
const ctx = Context.prototype
ctx.c = cache
ctx.g = globalThis
ctx.s = function (list, id) {
  let mod, exp
  if (id != null) exp = (mod = getModule(id)).exports
  else {
    mod = this.m
    exp = this.e
  }
  mod.namespaceObject = exp
  esmExport(exp, list)
}
ctx.v = function (value, id) {
  ;(id != null ? getModule(id) : this.m).exports = value
}
ctx.n = function (ns, id) {
  const mod = id != null ? getModule(id) : this.m
  mod.exports = mod.namespaceObject = ns
}
ctx.j = function (obj, id) {
  // dynamic re-export (export * from cjs) — merge onto exports
  const mod = id != null ? getModule(id) : this.m
  if (obj && typeof obj === 'object') {
    for (const k of Object.keys(obj)) if (!hasOwn.call(mod.exports, k)) define(mod.exports, k, { get: () => obj[k], enumerable: true })
  }
}
ctx.r = function (id) {
  return requireModule(id).exports
}
ctx.i = function (id) {
  const mod = requireModule(id)
  if (mod.namespaceObject) return mod.namespaceObject
  const raw = mod.exports
  return (mod.namespaceObject = interopNamespace(
    raw,
    typeof raw === 'function'
      ? function (...args) {
          return raw.apply(this, args)
        }
      : Object.create(null),
    raw && raw.__esModule
  ))
}

function requireModule(id) {
  const existing = cache[id]
  if (existing) return existing
  const factory = factories.get(id)
  if (typeof factory !== 'function') throw new Error(`[clone runtime] module ${id} is not available`)
  const mod = getModule(id)
  try {
    factory.call(null, new Context(mod, mod.exports), mod, mod.exports)
  } catch (err) {
    delete cache[id]
    throw err
  }
  return mod
}

function registerChunk(entry) {
  if (!Array.isArray(entry)) return
  let ids = []
  for (let i = 1; i < entry.length; i++) {
    const item = entry[i]
    if (typeof item === 'function') {
      for (const id of ids) factories.set(id, item)
      ids = []
    } else if (typeof item === 'number' || typeof item === 'string') {
      ids.push(item)
    }
  }
}

export function setupRuntime(externals) {
  for (const [id, value] of Object.entries(externals)) {
    cache[id] = { id, exports: value, namespaceObject: undefined }
  }
  const queue = Array.isArray(globalThis.TURBOPACK) ? globalThis.TURBOPACK : []
  queue.forEach(registerChunk)
  globalThis.TURBOPACK = { push: registerChunk }
}

export function load(id) {
  return requireModule(id).exports
}
