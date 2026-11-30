import { useCallback, useEffect, useState } from 'react'

const EVENT = 'tandem-storage'

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage unavailable: keep the in-memory value */
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: key }))
}

/** State persisted in this browser and kept in sync across components. */
export function useStored<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))

  useEffect(() => {
    const sync = (e: Event) => {
      const k = e instanceof StorageEvent ? e.key : (e as CustomEvent<string>).detail
      if (k === key) setValue(read(key, fallback))
    }
    window.addEventListener(EVENT, sync)
    window.addEventListener('storage', sync)
    return () => {
      window.removeEventListener(EVENT, sync)
      window.removeEventListener('storage', sync)
    }
    // fallback is a constant default, so only the key matters for re-subscribing
  }, [key])

  const update = useCallback(
    (next: T) => {
      setValue(next)
      write(key, next)
    },
    [key],
  )

  return [value, update] as const
}

/* Recently viewed --------------------------------------------------- */

export type Visit = {
  path: string
  label: string
  meta: string
  kind: 'Component' | 'Foundation' | 'Token'
  swatch?: string
  at: number
}

export const RECENT_KEY = 'tandem.recent'

export function recordVisit(visit: Omit<Visit, 'at'>) {
  const list = read<Visit[]>(RECENT_KEY, []).filter((v) => v.path !== visit.path)
  write(RECENT_KEY, [{ ...visit, at: Date.now() }, ...list].slice(0, 8))
}

/* Submitted requests ------------------------------------------------ */

export type StoredRequest = {
  id: string
  component: string
  type: string
  missing: string
  needed: string
  priority: string
  status: 'In triage' | 'In review' | 'Shipped'
  at: number
  /** Downscaled screenshots (data URLs) attached to inconsistency reports. */
  screenshots?: string[]
}

export const REQUESTS_KEY = 'tandem.requests'

export function saveRequest(req: Omit<StoredRequest, 'id' | 'status' | 'at'>) {
  const list = read<StoredRequest[]>(REQUESTS_KEY, [])
  const entry: StoredRequest = { ...req, id: `${Date.now()}`, status: 'In triage', at: Date.now() }
  write(REQUESTS_KEY, [entry, ...list].slice(0, 20))
}

/* Helpers ----------------------------------------------------------- */

export function timeAgo(at: number) {
  const s = Math.max(0, Math.round((Date.now() - at) / 1000))
  if (s < 60) return 'Just now'
  const m = Math.round(s / 60)
  if (m < 60) return `${m} min ago`
  const h = Math.round(m / 60)
  if (h < 24) return `${h} h ago`
  const d = Math.round(h / 24)
  return d === 1 ? 'Yesterday' : `${d} days ago`
}
