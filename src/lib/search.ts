import { Box, Hash, Layers, Scale, Shapes } from 'lucide-react'
import { componentPath, components } from '../data/components'
import { decisions } from '../data/decisions'
import { libraryIcons } from '../data/icons'
import { foundations } from '../data/foundations'

export type SearchKind = 'foundation' | 'token' | 'component' | 'decision' | 'icon'
export type SearchResult = { id: string; label: string; meta: string; path: string; kind: SearchKind; swatch?: string }

export const kindIcon = { foundation: Layers, token: Hash, component: Box, decision: Scale, icon: Shapes }

export const searchIndex: SearchResult[] = [
  ...foundations.map<SearchResult>((f) => ({
    id: `f-${f.slug}`,
    label: f.name,
    meta: 'Foundation',
    path: `/foundations/${f.slug}`,
    kind: 'foundation',
  })),
  ...foundations.flatMap((f) =>
    f.groups.flatMap((g) =>
      g.tokens.map<SearchResult>((t) => ({
        id: `t-${f.slug}-${t.slug}`,
        label: t.name,
        meta: `${f.name} · ${t.token} · ${t.value}`,
        path: `/foundations/${f.slug}/${t.slug}`,
        kind: 'token',
        swatch: f.kind === 'color' ? t.value : undefined,
      })),
    ),
  ),
  ...components.map<SearchResult>((c) => ({
    id: `c-${c.slug}`,
    label: c.name,
    meta: `Component · ${c.category}`,
    path: componentPath(c),
    kind: 'component',
  })),
  ...libraryIcons.map<SearchResult>((ic) => ({
    id: `i-${ic.slug}`,
    label: `${ic.name} icon`,
    meta: `Icon · ${ic.token} · ${ic.lucide}`,
    path: `/foundations/iconography/icons/${ic.slug}`,
    kind: 'icon',
  })),
  ...decisions.map<SearchResult>((d) => ({
    id: `d-${d.id}`,
    label: d.title,
    meta: `Decision · ${d.id} · ${d.status}`,
    path: `/decisions?d=${d.id}`,
    kind: 'decision',
  })),
]

const byId = new Map(searchIndex.map((r) => [r.id, r]))

/** Name-based search used by the global header. */
export function search(q: string, limit = 8) {
  const term = q.trim().toLowerCase()
  if (!term) return []
  return searchIndex
    .map((r) => {
      const label = r.label.toLowerCase()
      const hay = `${label} ${r.meta.toLowerCase()}`
      const score = label.startsWith(term) ? 0 : label.includes(term) ? 1 : hay.includes(term) ? 2 : 99
      return { r, score }
    })
    .filter((x) => x.score < 99)
    .sort((a, b) => a.score - b.score)
    .slice(0, limit)
    .map((x) => x.r)
}

/* Task search -------------------------------------------------------- */

export type Task = {
  label: string
  keywords: string[]
  /** Ids from the search index, best match first. */
  results: string[]
  why: string
}

export const tasks: Task[] = [
  {
    label: 'Confirm an action',
    keywords: ['confirm', 'delete', 'destroy', 'are you sure', 'irreversible', 'discard'],
    results: ['c-alert-dialog', 'c-modal', 't-colors-status-critical'],
    why: 'Use an alert dialog for destructive or irreversible actions.',
  },
  {
    label: 'Show progress',
    keywords: ['progress', 'loading', 'long-running', 'wait', 'pending', 'spinner'],
    results: ['c-modal', 't-colors-action-primary', 't-motion-duration-base'],
    why: 'The modal progress variant keeps the task visible without blocking the page.',
  },
  {
    label: 'Show an error state',
    keywords: ['error', 'invalid', 'failed', 'validation', 'danger', 'wrong'],
    results: ['t-colors-status-critical', 'c-alert-dialog', 't-iconography-icon-md'],
    why: 'Pair the critical color with an icon and a message, never color alone.',
  },
  {
    label: 'Edit details without leaving the page',
    keywords: ['edit', 'details', 'side panel', 'sheet', 'inspect', 'form'],
    results: ['c-drawer', 't-spacing-inset-panel', 't-elevation-elevation-3'],
    why: 'A drawer keeps context while the user edits secondary content.',
  },
  {
    label: 'Show extra info on click',
    keywords: ['tooltip', 'hint', 'help', 'more info', 'menu', 'contextual'],
    results: ['c-popover', 't-elevation-elevation-2', 't-elevation-layer-dropdown'],
    why: 'Popovers anchor lightweight content to the element that triggered it.',
  },
  {
    label: 'Highlight the main action',
    keywords: ['primary', 'cta', 'call to action', 'button', 'main action', 'submit'],
    results: ['t-colors-action-primary', 't-colors-text-on-action', 't-shape-radius-md'],
    why: 'One primary action per view, in action.primary with on-action text.',
  },
  {
    label: 'Show a warning',
    keywords: ['warning', 'caution', 'attention', 'deprecated', 'notice'],
    results: ['t-colors-status-warning', 't-iconography-icon-md'],
    why: 'Warnings need attention but do not block the user.',
  },
  {
    label: 'Space content in a card',
    keywords: ['padding', 'card', 'gap', 'spacing', 'margin', 'inset'],
    results: ['t-spacing-inset-card', 't-spacing-gap-stack', 't-shape-radius-lg'],
    why: 'Use the card inset and stack gap instead of custom values.',
  },
  {
    label: 'Set a page title',
    keywords: ['title', 'heading', 'h1', 'headline', 'page name'],
    results: ['t-typography-heading-1', 't-typography-overline', 't-colors-text-primary'],
    why: 'Heading 1 once per page, optionally with an overline above it.',
  },
  {
    label: 'Animate something appearing',
    keywords: ['animate', 'animation', 'transition', 'appear', 'enter', 'fade'],
    results: ['t-motion-ease-enter', 't-motion-duration-base', 't-motion-duration-fast'],
    why: 'Enter with base duration and the enter curve. Respect reduced motion.',
  },
]

export const suggestedTasks = tasks.slice(0, 6)

export type TaskMatch = { task?: Task; results: SearchResult[] }

/** Matches the query against tasks first, then falls back to names. */
export function searchTasks(q: string): TaskMatch {
  const term = q.trim().toLowerCase()
  if (!term) return { results: [] }
  const words = term.split(/\s+/).filter((w) => w.length > 2)

  const scored = tasks
    .map((t) => {
      const label = t.label.toLowerCase()
      let score = label === term ? 100 : label.includes(term) ? 50 : 0
      for (const k of t.keywords) if (term.includes(k) || k.includes(term)) score += 20
      for (const w of words) if (label.includes(w) || t.keywords.some((k) => k.includes(w))) score += 8
      return { t, score }
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score)

  const task = scored[0]?.t
  const fromTask = task ? task.results.map((id) => byId.get(id)).filter((r): r is SearchResult => Boolean(r)) : []
  const byName = search(term, 6).filter((r) => !fromTask.some((x) => x.id === r.id))
  return { task, results: [...fromTask, ...byName].slice(0, 6) }
}
