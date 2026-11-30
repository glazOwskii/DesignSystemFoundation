import { useEffect, useState } from 'react'

export type Route = {
  path: string
  segments: string[]
  query: URLSearchParams
}

/** Minimal hash router: `#/foundations/colors?section=text`. */
function readRoute(): Route {
  const raw = window.location.hash.replace(/^#/, '') || '/'
  const [pathPart, queryPart = ''] = raw.split('?')
  const path = pathPart.startsWith('/') ? pathPart : `/${pathPart}`
  return {
    path,
    segments: path.split('/').filter(Boolean),
    query: new URLSearchParams(queryPart),
  }
}

export function useRoute() {
  const [route, setRoute] = useState(readRoute)
  useEffect(() => {
    let lastPath = readRoute().path
    const onChange = () => {
      const next = readRoute()
      const samePage = next.path === lastPath
      lastPath = next.path
      setRoute(next)
      // Query-only changes (e.g. opening a component preview) keep the scroll position.
      if (!samePage && !next.query.get('section')) window.scrollTo({ top: 0 })
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])
  return route
}

export function href(path: string, query?: Record<string, string>) {
  const qs = query ? `?${new URLSearchParams(query).toString()}` : ''
  return `#${path}${qs}`
}

export function navigate(path: string, query?: Record<string, string>) {
  window.location.hash = href(path, query).slice(1)
}
