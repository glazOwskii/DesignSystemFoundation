import { useMemo, useState } from 'react'
import { Box, Hash, Layers, MessageSquarePlus } from 'lucide-react'
import { GUIDE_KEY, GettingStartedStrip } from '../components/GettingStarted'
import { Icon } from '../components/Icon'
import type { Product } from '../components/shell/Sidebar'
import { changes, systemVersion, type ChangeKind } from '../data/changes'
import { findFoundation, foundations, tokenCount } from '../data/foundations'
import { icons } from '../lib/asset'
import { href } from '../lib/router'
import { REQUESTS_KEY, RECENT_KEY, timeAgo, useStored, type StoredRequest, type Visit } from '../lib/storage'
import { TaskSearch } from './home/TaskSearch'

const products = {
  saga: { name: 'Saga', glow: '0,185,204' },
  mimir: { name: 'Mimir', glow: '115,206,216' },
} as const

const kindStyle: Record<ChangeKind, string> = {
  New: 'bg-[#246c67] text-[#c9f8eb]',
  Updated: 'bg-pill text-pill-ink',
  Deprecated: 'bg-[rgba(245,185,74,0.16)] text-[#f5c46a]',
}

const starterLinks = [
  { label: 'Colors', path: '/foundations/colors' },
  { label: 'Typography', path: '/foundations/typography' },
  { label: 'Spacing', path: '/foundations/spacing' },
]

const totalTokens = foundations.reduce((n, f) => n + tokenCount(f), 0)
const colorTokens = (findFoundation('colors')?.groups ?? []).flatMap((g) => g.tokens)
const colorPreview = ['action-primary', 'status-positive', 'status-warning']
  .map((slug) => colorTokens.find((t) => t.slug === slug))
  .filter((t) => t !== undefined)

type Shortcut = { label: string; path?: string }
const library: {
  title: string
  meta: string
  icon: string
  arrow: string
  path: string
  shortcuts: Shortcut[]
  status?: string
  swatches?: boolean
}[] = [
  {
    title: 'Components',
    meta: '128 components · 2 days ago',
    icon: icons.cardComponents,
    arrow: icons.cardArrow1,
    path: '/components',
    shortcuts: [
      { label: 'Modal', path: '/components?c=modal' },
      { label: 'Drawer', path: '/components?c=drawer' },
      { label: 'Popover', path: '/components?c=popover' },
    ],
  },
  {
    title: 'Foundations',
    meta: `${totalTokens} tokens · 4 days ago`,
    icon: icons.cardFoundations,
    arrow: icons.cardArrow3,
    path: '/foundations',
    swatches: true,
    shortcuts: starterLinks,
  },
  {
    title: 'Patterns',
    meta: 'Coming in v3.3',
    status: 'In progress',
    icon: icons.cardPatterns,
    arrow: icons.cardArrow2,
    path: '/templates',
    shortcuts: [{ label: 'Sign-in' }, { label: 'Settings' }, { label: 'Empty states' }],
  },
]

export function Home({ product }: { product: Product }) {
  const meta = products[product]
  const [showAll, setShowAll] = useState(false)
  const [recent, setRecent] = useStored<Visit[]>(RECENT_KEY, [])
  const [requests] = useStored<StoredRequest[]>(REQUESTS_KEY, [])
  const [guideDismissed, setGuideDismissed] = useStored<boolean>(GUIDE_KEY, false)

  const feed = useMemo(() => changes.filter((c) => c.scope === 'Shared' || c.scope === meta.name), [meta.name])
  const visibleFeed = showAll ? feed : feed.slice(0, 3)
  // Only first-time visitors see the guide; it disappears after a few pages or when dismissed.
  const showGuide = !guideDismissed && recent.length < 3

  return (
    <div className="mx-auto w-full max-w-[1120px] px-[24px] pt-[20px] pb-[56px]">
      {showGuide ? <GettingStartedStrip onDismiss={() => setGuideDismissed(true)} /> : null}

      {/* Page header */}
      <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
        <div className="min-w-0">
          <p className="ds-overline text-eyebrow">Tandem design system</p>
          <h1 className="ds-h1 pt-[6px] text-ink">One shared system. Two products.</h1>
          <p className="ds-body-lg max-w-[620px] pt-[8px] text-ink-2">
            Find a component, check a rule or ask for what’s missing. Everything here keeps Saga and Mimir in step.
          </p>
        </div>
        <span className="ds-caption mt-[4px] inline-flex shrink-0 items-center gap-[8px] rounded-full bg-pill px-[12px] py-[6px] whitespace-nowrap text-pill-ink">
          <span aria-hidden className="size-[6px] rounded-full bg-positive" />
          {systemVersion} · Updated 2 days ago
        </span>
      </header>

      {/* Hero: task search + what's new */}
      <section
        className="mt-[20px] grid gap-[28px] overflow-hidden rounded-[12px] border border-[#24606a] p-[24px] sm:p-[28px] lg:grid-cols-[minmax(0,1fr)_380px]"
        style={{
          backgroundImage: `radial-gradient(circle 360px at 20% 0%, rgba(${meta.glow},0.16) 0%, rgba(${meta.glow},0) 100%), linear-gradient(156deg, rgb(6, 72, 82) 8%, rgb(7, 52, 63) 53%, rgb(16, 40, 50) 92%)`,
        }}
      >
        <TaskSearch />

        <div className="flex min-w-0 flex-col self-start overflow-hidden rounded-[10px] border border-[#39717a] bg-[rgba(7,27,36,0.62)] shadow-[0_16px_40px_rgba(0,0,0,0.22)]">
          <div className="flex items-center justify-between border-b border-[#31505a] px-[16px] py-[14px]">
            <div>
              <p className="ds-overline text-[#77dce4]">What’s new</p>
              <p className="ds-caption pt-[2px] text-[#8ea4ab]">Shared + {meta.name} · last 3 weeks</p>
            </div>
            <span className="ds-caption rounded-full bg-white/[0.06] px-[8px] py-[2px] text-ink-2">{feed.length}</span>
          </div>
          <ul>
            {visibleFeed.map((c) => (
              <li key={c.id} className="border-b border-[#24414a] last:border-b-0">
                <a href={href(c.path)} className="block px-[16px] py-[12px] transition-colors duration-[120ms] hover:bg-white/[0.05]">
                  <span className="flex items-center gap-[8px]">
                    <span className={`ds-caption-strong rounded-[4px] px-[6px] py-[1px] ${kindStyle[c.kind]}`}>{c.kind}</span>
                    <span className="ds-caption text-[#8ea4ab]">{c.area}</span>
                    {c.scope !== 'Shared' ? (
                      <span className="ds-caption rounded-[4px] bg-[#3b2f4a] px-[6px] py-[1px] text-[#d9c2ff]">{c.scope} only</span>
                    ) : null}
                    <span className="ds-caption ml-auto whitespace-nowrap text-[#7f949c]">{c.date}</span>
                  </span>
                  <span className="ds-label block pt-[6px] text-ink">{c.title}</span>
                  <span className="ds-caption block pt-[2px] text-[#9fb0b7]">{c.detail}</span>
                </a>
              </li>
            ))}
          </ul>
          {feed.length > 3 ? (
            <button
              type="button"
              onClick={() => setShowAll((v) => !v)}
              aria-expanded={showAll}
              className="ds-caption-strong border-t border-[#31505a] px-[16px] py-[12px] text-left text-link transition-colors hover:bg-white/[0.04]"
            >
              {showAll ? 'Show fewer' : `Show all ${feed.length} updates`}
            </button>
          ) : null}
        </div>
      </section>

      {/* Library */}
      <section aria-labelledby="library-title" className="mt-[32px]">
        <h2 id="library-title" className="ds-title text-ink">
          Library
        </h2>
        <p className="ds-body pt-[2px] text-[#93a1aa]">Open a section, or jump straight to what you use most.</p>
        <div className="grid gap-[12px] pt-[14px] md:grid-cols-3">
          {library.map((c) => (
            <div key={c.title} className="card-glow group flex flex-col gap-[14px] rounded-[12px] bg-none bg-card p-[16px]">
              <div className="flex items-center gap-[12px]">
                <span className="grid size-[36px] shrink-0 place-items-center rounded-[8px] bg-[rgba(0,185,204,0.1)] ring-1 ring-[rgba(97,211,221,0.18)] transition-colors duration-[200ms] group-hover:bg-[rgba(0,185,204,0.18)]">
                  <Icon src={c.icon} width={18} />
                </span>
                <span className="min-w-0 flex-1">
                  {/* Stretched link: the whole card opens the section; shortcuts sit above it. */}
                  <a href={href(c.path)} className="ds-title block text-ink outline-none after:absolute after:inset-0 after:rounded-[12px] after:content-['']">
                    {c.title}
                  </a>
                  <span className="ds-caption flex items-center gap-[6px] text-[#95a4ad]">
                    {c.status ? (
                      <span className="ds-caption-strong rounded-full bg-[rgba(245,185,74,0.14)] px-[7px] text-[#f5c46a]">{c.status}</span>
                    ) : null}
                    {c.meta}
                  </span>
                </span>
                <span className="transition-transform duration-[200ms] group-hover:translate-x-[3px]">
                  <Icon src={c.arrow} width={16} />
                </span>
              </div>
              <ul className="relative z-10 flex flex-wrap gap-[6px] border-t border-white/[0.07] pt-[12px]">
                {c.shortcuts.map((s) => (
                  <li key={s.label}>
                    {s.path ? (
                      <a
                        href={href(s.path)}
                        className="ds-caption-strong inline-flex items-center gap-[6px] rounded-full border border-white/10 bg-white/[0.04] px-[10px] py-[4px] text-ink-2 transition-colors duration-[120ms] hover:border-[rgba(57,215,231,0.5)] hover:text-ink"
                      >
                        {c.swatches && s.label === 'Colors' ? (
                          <span aria-hidden className="flex">
                            {colorPreview.map((t, i) => (
                              <span
                                key={t.slug}
                                className="size-[10px] rounded-full ring-[1.5px] ring-[#26353f]"
                                style={{ background: t.value, marginLeft: i ? -3 : 0 }}
                              />
                            ))}
                          </span>
                        ) : null}
                        {s.label}
                      </a>
                    ) : (
                      <span className="ds-caption inline-flex rounded-full border border-dashed border-white/12 px-[10px] py-[4px] text-[#7f8f98]">
                        {s.label}
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Recently viewed + requests */}
      <section className="mt-[32px] grid gap-[12px] lg:grid-cols-2">
        <div className="flex flex-col overflow-hidden rounded-[12px] border border-white/[0.07] bg-[#1b2730]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-[20px] py-[16px]">
            <div>
              <h2 className="ds-title text-ink">Recently viewed</h2>
              <p className="ds-caption text-[#8e9da6]">Pick up where you left off.</p>
            </div>
            {recent.length ? (
              <button
                type="button"
                onClick={() => setRecent([])}
                className="ds-caption-strong rounded-[6px] px-[8px] py-[4px] text-[#8e9da6] transition-colors hover:bg-white/5 hover:text-ink"
              >
                Clear
              </button>
            ) : null}
          </div>
          {recent.length ? (
            <ul>
              {recent.slice(0, 5).map((v) => {
                const KindIcon = v.kind === 'Component' ? Box : v.kind === 'Foundation' ? Layers : Hash
                return (
                  <li key={v.path} className="border-b border-white/[0.05] last:border-b-0">
                    <a
                      href={href(v.path)}
                      className="flex items-center gap-[12px] px-[20px] py-[12px] transition-colors duration-[120ms] hover:bg-white/[0.04]"
                    >
                      {v.swatch ? (
                        <span aria-hidden className="size-[32px] shrink-0 rounded-[8px] ring-1 ring-white/15" style={{ background: v.swatch }} />
                      ) : (
                        <span className="grid size-[32px] shrink-0 place-items-center rounded-[8px] bg-tile text-[#60d5df]">
                          <KindIcon size={16} strokeWidth={1.7} />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="ds-label block truncate text-ink">{v.label}</span>
                        <span className="ds-caption block truncate text-[#8e9da6]">{v.meta}</span>
                      </span>
                      <span className="ds-caption shrink-0 text-[#7f8f98]">{timeAgo(v.at)}</span>
                    </a>
                  </li>
                )
              })}
            </ul>
          ) : (
            <div className="flex flex-1 flex-col justify-center px-[20px] py-[24px]">
              <p className="ds-body max-w-[360px] text-[#9eabb3]">
                Components, foundations and tokens you open show up here, so you can get back to them quickly.
              </p>
              <div className="flex flex-wrap gap-[8px] pt-[12px]">
                {starterLinks.map((q) => (
                  <a
                    key={q.label}
                    href={href(q.path)}
                    className="ds-caption-strong rounded-full border border-white/12 px-[12px] py-[6px] text-ink-2 transition-colors hover:border-[rgba(57,215,231,0.5)] hover:text-ink"
                  >
                    Open {q.label}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>

        <div className="flex flex-col overflow-hidden rounded-[12px] border border-white/[0.07] bg-[#1b2730]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-[20px] py-[16px]">
            <div>
              <h2 className="ds-title text-ink">Your requests</h2>
              <p className="ds-caption text-[#8e9da6]">Review target · 3 days</p>
            </div>
            {requests.length ? (
              <a
                href={href('/contribute')}
                className="ds-caption-strong rounded-[6px] px-[8px] py-[4px] text-link transition-colors hover:bg-white/5"
              >
                New request
              </a>
            ) : null}
          </div>
          {requests.length ? (
            <ul>
              {requests.slice(0, 4).map((r) => (
                <li key={r.id} className="flex items-start gap-[12px] border-b border-white/[0.05] px-[20px] py-[12px] last:border-b-0">
                  <span className="ds-caption-strong mt-[2px] shrink-0 rounded-[4px] bg-[rgba(245,185,74,0.14)] px-[6px] py-[1px] text-[#f5c46a]">
                    {r.status}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="ds-label block truncate text-ink">
                      {r.type} · {r.component}
                    </span>
                    <span className="ds-caption block truncate text-[#8e9da6]">
                      {r.missing} · {r.needed}
                    </span>
                  </span>
                  <span className="ds-caption shrink-0 text-[#7f8f98]">{timeAgo(r.at)}</span>
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex flex-1 flex-col justify-center px-[20px] py-[24px]">
              <p className="ds-body max-w-[360px] text-[#9eabb3]">
                Missing a component, variant or token? Ask the design team instead of inventing a value. You can follow the status here.
              </p>
              <div className="pt-[14px]">
                <a
                  href={href('/contribute')}
                  className="ds-label inline-flex h-[36px] items-center gap-[8px] rounded-[8px] bg-action px-[14px] text-[#071c24] transition-colors hover:bg-[#19c6d8]"
                >
                  <MessageSquarePlus aria-hidden size={16} strokeWidth={1.7} />
                  Request a change
                </a>
              </div>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
