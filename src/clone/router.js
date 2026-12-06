// Stand-in for Next.js `next/navigation` (useRouter / usePathname /
// useSearchParams), backed by the History API.
import { useSyncExternalStore, useMemo } from 'react'

const listeners = new Set()
const notify = () => listeners.forEach((l) => l())

if (typeof window !== 'undefined') window.addEventListener('popstate', notify)

function subscribe(cb) {
  listeners.add(cb)
  return () => listeners.delete(cb)
}

export function normalizePath(p) {
  if (!p) return '/'
  return p.length > 1 && p.endsWith('/') ? p.slice(0, -1) : p
}

function go(url, replace) {
  const next = new URL(url, window.location.href)
  if (next.origin !== window.location.origin) {
    window.location.href = next.href
    return
  }
  window.history[replace ? 'replaceState' : 'pushState']({}, '', next.pathname + next.search + next.hash)
  window.scrollTo(0, 0)
  notify()
}

const router = {
  push: (url) => go(url, false),
  replace: (url) => go(url, true),
  back: () => window.history.back(),
  forward: () => window.history.forward(),
  refresh: () => notify(),
  prefetch: () => {},
}

export function useRouter() {
  return router
}

export function usePathname() {
  return useSyncExternalStore(subscribe, () => normalizePath(window.location.pathname))
}

export function useSearchParams() {
  const search = useSyncExternalStore(subscribe, () => window.location.search)
  return useMemo(() => new URLSearchParams(search), [search])
}

export const navigation = { useRouter, usePathname, useSearchParams }
