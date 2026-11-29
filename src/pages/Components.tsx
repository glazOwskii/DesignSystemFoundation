import { useMemo, useState } from 'react'
import { Icon } from '../components/Icon'
import { Page, PageHeader } from '../components/ui'
import { components, type ComponentEntry } from '../data/components'
import type { Scope } from '../data/foundations'
import { icons } from '../lib/asset'
import { href } from '../lib/router'

const relatedIcons = [icons.relatedCube1, icons.relatedCube2, icons.relatedCube3]
const chevrons = [icons.chevron1, icons.chevron2, icons.chevron3]

function PreviewMock({ slug }: { slug: string }) {
  if (slug === 'drawer') {
    return (
      <div className="relative h-[127px] w-[215px] overflow-hidden rounded-[10px] border border-[#576772] bg-[#1b2a33]">
        <div className="absolute inset-y-0 right-0 w-[91px] border-l border-[#576772] bg-[#2a3944] p-[14px] shadow-[-8px_0_12px_rgba(0,0,0,0.3)]">
          <div className="h-[8px] w-[47px] rounded-[2px] bg-[#dbe2e5]" />
          <div className="mt-[11px] h-[5px] w-[57px] rounded-[2px] bg-[#788891]" />
          <div className="mt-[7px] h-[5px] w-[39px] rounded-[2px] bg-[#788891]" />
          <div className="absolute right-[14px] bottom-[14px] h-[16px] w-[39px] rounded-[4px] bg-action" />
        </div>
      </div>
    )
  }
  if (slug === 'popover') {
    return (
      <div className="flex flex-col items-center">
        <div className="w-[156px] rounded-[10px] border border-[#576772] bg-[#2a3944] p-[14px] drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]">
          <div className="h-[7px] w-[65px] rounded-[2px] bg-[#dbe2e5]" />
          <div className="mt-[9px] h-[5px] w-[117px] rounded-[2px] bg-[#788891]" />
        </div>
        <div className="mt-[14px] h-[20px] w-[57px] rounded-[4px] border border-[#72818a]" />
      </div>
    )
  }
  return (
    <div className="relative h-[127px] w-[215px] rounded-[10px] border border-[#576772] bg-[#2a3944] p-[20px] drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]">
      <div className="h-[8px] w-[70px] rounded-[2px] bg-[#dbe2e5]" />
      <div className="pt-[14px]">
        <div className="h-[5px] w-[147px] rounded-[2px] bg-[#788891]" />
      </div>
      <div
        className={`absolute top-[86px] left-[136px] h-[20px] w-[57px] rounded-[4px] ${slug === 'alert-dialog' ? 'bg-[#ff5580]' : 'bg-action'}`}
      />
      <div className="absolute top-[86px] left-[81px] h-[20px] w-[48px] rounded-[4px] border border-[#72818a]" />
    </div>
  )
}

function matches(c: ComponentEntry, q: string) {
  const term = q.trim().toLowerCase()
  if (!term) return true
  return `${c.name} ${c.category} ${c.description}`.toLowerCase().includes(term)
}

export function Components({ initial, product }: { initial?: string | null; product: Scope }) {
  const [query, setQuery] = useState('')
  const [selected, setSelected] = useState(initial ?? 'modal')

  const results = useMemo(() => components.filter((c) => matches(c, query)), [query])
  const featured = query.trim() ? results[0] : components.find((c) => c.slug === selected) ?? components[0]
  const related = (query.trim() ? results : components).filter((c) => c.slug !== featured?.slug).slice(0, 3)

  return (
    <Page>
      <PageHeader
        eyebrow="Component library"
        title="Find the right component"
        description="Search by component name, user need or implementation pattern."
        pill="128 components"
      />

      <div className="pt-[23px]">
        <label className="flex h-[52px] items-center gap-[12px] rounded-[10px] border border-white/15 bg-deep px-[16px] transition-colors duration-[120ms] focus-within:border-[rgba(57,215,231,0.7)]">
          <Icon src={icons.searchLarge} width={20} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search component library"
            placeholder="Try “Modal”, “confirm an action” or “overlay”"
            className="ds-body-lg h-full min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-[#788993]"
          />
        </label>
      </div>

      <div className="flex h-[48px] items-center justify-between">
        <p className="ds-caption text-ink-3">{query.trim() ? `${results.length} matching components` : 'Recently viewed components'}</p>
        <p className="ds-caption text-ink-3">Sorted by relevance</p>
      </div>

      {featured ? (
        <div className="grid gap-[16px] lg:grid-cols-[minmax(0,763.65fr)_minmax(0,248.16fr)]">
          <article className="grid min-h-[300px] overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel md:grid-cols-[312.38fr_449.52fr] md:grid-rows-[1fr_auto]">
            <div className="grid min-h-[234px] place-items-center bg-[#10232c] md:row-span-2">
              <PreviewMock slug={featured.slug} />
            </div>
            <div className="px-[27px] pt-[27px] pb-[14px]">
              <div className="flex items-center gap-[10px]">
                <span className="flex h-[25px] items-center gap-[7px] rounded-[23px] bg-[#246c67] px-[10px]">
                  <span className="size-[7px] rounded-[4px] bg-positive" />
                  <span className="ds-caption-strong text-[#c9f8eb]">{featured.status}</span>
                </span>
                <span className="ds-caption tracking-[0.06em] text-[#8e9da6] uppercase">
                  {featured.category}
                </span>
              </div>
              <h2 className="pt-[17px] font-inter-semi text-[25px] leading-[37px] font-[630] tracking-[-0.02em] text-ink">
                {featured.name}
              </h2>
              <p className="ds-body max-w-[408px] pt-[9px] text-[#b2bdc3]">{featured.description}</p>
              <div className="flex gap-[7px] pt-[19px]">
                {featured.products.map((p) => (
                  <span
                    key={p}
                    className={`ds-caption rounded-[4px] px-[8px] py-[3px] ${
                      p === product ? 'bg-[rgba(0,185,204,0.16)] text-[#8fdde4] ring-1 ring-[rgba(57,215,231,0.35)]' : 'bg-tag text-tag-ink'
                    }`}
                  >
                    {p}
                    {p === product ? ' · your product' : ''}
                  </span>
                ))}
              </div>
              {!featured.products.includes(product) ? (
                <p className="ds-caption mt-[12px] rounded-[6px] bg-[#2a2338] px-[10px] py-[6px] text-[#e6dbff]">
                  Not adapted for {product} yet. Use the shared version, or request a {product} variant.
                </p>
              ) : null}
            </div>
            <div className="px-[27px]">
              <div className="flex items-center justify-between border-t border-white/[0.07] pt-[14px] pb-[18px]">
                <span className="ds-body text-link">View component</span>
                <Icon src={icons.arrowLink} width={18} />
              </div>
            </div>
          </article>

          <aside className="overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel">
            <p className="ds-caption flex h-[48px] items-center border-b border-white/[0.07] px-[16px] tracking-[0.06em] text-[#8999a2] uppercase">
              Related components
            </p>
            <ul>
              {related.map((c, i) => (
                <li key={c.slug} className="border-b border-white/[0.06] last:border-b-0">
                  <button
                    type="button"
                    onClick={() => {
                      setQuery('')
                      setSelected(c.slug)
                    }}
                    className="flex min-h-[72px] w-full items-center gap-[12px] px-[16px] text-left transition-colors hover:bg-white/[0.04]"
                  >
                    <span className="grid size-[33px] shrink-0 place-items-center rounded-[6px] bg-[#243b46]">
                      <Icon src={relatedIcons[i % 3]} width={17} />
                    </span>
                    <span className="grid min-w-0 flex-1 gap-[3px]">
                      <span className="ds-label text-[#e9edef]">{c.name}</span>
                      <span className="ds-caption text-[#8c9ba4]">{c.category}</span>
                    </span>
                    <Icon src={chevrons[i % 3]} width={16} />
                  </button>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      ) : (
        <div className="rounded-[12px] border border-dashed border-white/12 p-[36px] text-center">
          <p className="ds-body text-ink-2">No components match “{query.trim()}”.</p>
          <a
            href={href('/contribute', { type: 'New component', missing: query.trim() })}
            className="ds-caption-strong inline-block pt-[6px] text-link hover:underline"
          >
            Request a new component →
          </a>
        </div>
      )}
    </Page>
  )
}
