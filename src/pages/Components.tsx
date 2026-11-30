import { useCallback, useMemo, useState } from 'react'
import { Icon } from '../components/Icon'
import { PageSearch, matchesQuery } from '../components/PageSearch'
import { Breadcrumbs, Page } from '../components/ui'
import { categories, components, findCategory, type ComponentCategory, type ComponentEntry, type ProductName } from '../data/components'
import { ComponentPage } from './components/ComponentPage'
import { icons } from '../lib/asset'
import { href, navigate } from '../lib/router'
import { useStored } from '../lib/storage'
import {
  BrowseCard,
  BrowseRow,
  FiltersControl,
  OverviewCard,
  PreviewDialog,
  ViewSwitcher,
  emptyFilters,
  matchesFilters,
  type Filters,
  type View,
} from './components/parts'

/** How many components each overview row shows before "See all". */
const ROW_LIMIT = 4

const matchesComponent = (c: ComponentEntry, q: string) => matchesQuery(q, c.name, c.description, c.category, c.summary)

const intro = 'Reusable components for a consistent and seamless experience across Saga and Mimir.'

function Heading({ title }: { title: string }) {
  return (
    <div className="flex flex-col gap-[10px]">
      <h1 className="ds-h1 text-[#eff0f0]">{title}</h1>
      <p className="ds-body-lg max-w-[515px] text-[#b2bec8]">{intro}</p>
    </div>
  )
}

/* Overview ------------------------------------------------------------ */

function CategoryPanel({ category, items, all, searching, onOpen }: { category: ComponentCategory; items: ComponentEntry[]; all: number; searching: boolean; onOpen: (c: ComponentEntry) => void }) {
  const shown = searching ? items : items.slice(0, ROW_LIMIT)
  const hidden = all - shown.length
  return (
    <section aria-labelledby={`cat-${category.slug}`} className="overflow-hidden rounded-[12px] border border-white/[0.07] bg-card">
      <div className="flex items-end justify-between border-b border-white/[0.07] px-[20px] py-[16px]">
        <h2 id={`cat-${category.slug}`} className="ds-title text-ink">
          {category.label}
        </h2>
        <div className="flex flex-col items-end">
          <p className="ds-caption text-ink-3">{searching ? `${items.length} of ${all} components` : `${category.tokens} Tokens`}</p>
          <a
            href={href(`/components/${category.slug}`)}
            aria-label={`See all ${category.label}`}
            className="group flex items-center gap-[8px] pt-[2px] font-inter text-[14px] leading-[20px] text-[#9eabb3] transition-colors duration-[120ms] hover:text-ink"
          >
            See all
            <span className="transition-transform duration-200 group-hover:translate-x-[2px]">
              <Icon src={icons.seeAllArrow} width={13} height={8} />
            </span>
          </a>
        </div>
      </div>
      <div className="scroll-row flex snap-x gap-[20px] overflow-x-auto p-[20px]">
        {shown.map((c) => (
          <OverviewCard key={c.slug} component={c} onOpen={() => onOpen(c)} />
        ))}
        {hidden > 0 ? (
          <a
            href={href(`/components/${category.slug}`)}
            className="group grid min-h-[122px] w-[132px] shrink-0 snap-start place-items-center rounded-[10px] border border-dashed border-white/20 px-[16px] text-center transition-colors duration-200 hover:border-[rgba(57,215,231,0.55)] hover:bg-white/[0.03]"
          >
            <span>
              <span className="ds-title block text-ink">+{hidden}</span>
              <span className="ds-caption flex items-center justify-center gap-[6px] text-[#9eabb3] group-hover:text-ink">
                See all
                <Icon src={icons.seeAllArrow} width={13} height={8} />
              </span>
            </span>
          </a>
        ) : null}
      </div>
    </section>
  )
}

function Overview({ onOpen }: { onOpen: (c: ComponentEntry) => void }) {
  const [query, setQuery] = useState('')
  const searching = query.trim() !== ''
  const rows = categories
    .map((cat) => {
      const all = components.filter((c) => c.category === cat.name)
      return { cat, all: all.length, items: all.filter((c) => matchesComponent(c, query)) }
    })
    .filter((r) => r.items.length)
  const matchCount = rows.reduce((n, r) => n + r.items.length, 0)

  return (
    <Page>
      <Heading title="Components" />
      <PageSearch
        className="pt-[20px]"
        value={query}
        onChange={setQuery}
        label="Search components"
        placeholder="Search components on this page"
        status={`${matchCount} matching component${matchCount === 1 ? '' : 's'}`}
      />
      <div className="flex flex-col gap-[20px] pt-[12px]">
        {rows.map((r) => (
          <CategoryPanel key={r.cat.slug} category={r.cat} items={r.items} all={r.all} searching={searching} onOpen={onOpen} />
        ))}
        {rows.length === 0 ? <NoMatches query={query} /> : null}
      </div>
    </Page>
  )
}

function NoMatches({ query }: { query: string }) {
  return (
    <div className="rounded-[12px] border border-dashed border-white/15 p-[32px] text-center">
      <p className="ds-body text-ink-2">No components match “{query.trim()}”.</p>
      <a href={href('/contribute', { type: 'New component', missing: query.trim() })} className="ds-caption-strong inline-block pt-[6px] text-link hover:underline">
        Request a new component →
      </a>
    </div>
  )
}

/* Browse (category page) ---------------------------------------------- */

function Chip({ label, onRemove }: { label: string; onRemove: () => void }) {
  return (
    <span className="flex items-center gap-[14px] rounded-[8px] bg-[#003741] py-[5px] pr-[6px] pl-[10px] font-inter leading-[normal] text-[#6bc9d6]">
      <span className="text-[13px]">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={`Remove ${label} filter`}
        className="-my-[4px] grid size-[22px] place-items-center rounded-[6px] text-[17px] leading-none transition-colors duration-[120ms] hover:bg-white/10"
      >
        ×
      </button>
    </span>
  )
}

function Browse({ initial, onOpen }: { initial: ComponentCategory | undefined; onOpen: (c: ComponentEntry) => void }) {
  const [view, setView] = useStored<View>('tandem.components.view', 'grid')
  const [filters, setFilters] = useState<Filters>({
    ...emptyFilters,
    products: ['Saga', 'Mimir'],
    categories: initial ? [initial.name] : [],
  })

  const [query, setQuery] = useState('')
  const results = useMemo(() => components.filter((c) => matchesFilters(c, filters) && matchesComponent(c, query)), [filters, query])
  const single = filters.categories.length === 1 ? categories.find((c) => c.name === filters.categories[0]) : undefined
  const title = single ? single.label : filters.categories.length ? 'Components' : 'All components'
  const groups = single
    ? [{ category: single, items: results }]
    : categories.map((category) => ({ category, items: results.filter((c) => c.category === category.name) })).filter((g) => g.items.length)

  const chips = [
    ...filters.products.map((p) => ({ key: p, label: p, remove: () => setFilters((f) => ({ ...f, products: f.products.filter((x) => x !== p) })) })),
    ...(filters.both ? [{ key: 'both', label: 'Both', remove: () => setFilters((f) => ({ ...f, both: false })) }] : []),
    ...(filters.status !== 'All'
      ? [{ key: 'status', label: filters.status, remove: () => setFilters((f) => ({ ...f, status: 'All' as const })) }]
      : []),
  ]

  const list = (items: ComponentEntry[]) =>
    view === 'grid' ? (
      <div className="grid grid-cols-1 gap-[16px] sm:grid-cols-2 xl:grid-cols-4">
        {items.map((c) => (
          <BrowseCard key={c.slug} component={c} onOpen={() => onOpen(c)} />
        ))}
      </div>
    ) : (
      <div className="flex flex-col gap-[12px]">
        {items.map((c) => (
          <BrowseRow key={c.slug} component={c} onOpen={() => onOpen(c)} />
        ))}
      </div>
    )

  return (
    <Page>
      <Breadcrumbs items={[{ label: 'Components', href: href('/components') }, { label: title }]} />
      <div className="flex flex-col gap-[17px]">
        <div className="flex flex-wrap items-start justify-between gap-[16px]">
          <Heading title={title} />
          <ViewSwitcher view={view} onChange={setView} />
        </div>
        <div className="flex flex-wrap items-center justify-between gap-[16px]">
          <div className="flex flex-wrap items-center gap-x-[24px] gap-y-[10px] font-inter text-[14px] leading-[normal] text-[#b2bec8]">
            <span>Products</span>
            <span aria-hidden>|</span>
            {chips.length ? chips.map((c) => <Chip key={c.key} label={c.label} onRemove={c.remove} />) : <span className="text-ink-3">All products</span>}
          </div>
          <div className="flex items-center gap-[10px]">
            <PageSearch className="sm:w-[260px]" value={query} onChange={setQuery} label={`Search ${title.toLowerCase()}`} placeholder="Search on this page" />
            <FiltersControl value={filters} count={chips.length} onApply={setFilters} />
          </div>
        </div>
      </div>

      <div className="pt-[24px]">
        {results.length === 0 ? (
          <div className="rounded-[16px] border border-dashed border-white/15 p-[36px] text-center">
            <p className="ds-body text-ink-2">No components match these filters.</p>
            <div className="flex justify-center gap-[16px] pt-[8px]">
              <button type="button" onClick={() => { setFilters(emptyFilters); setQuery('') }} className="ds-caption-strong text-link hover:underline">
                Clear filters
              </button>
              <a href={href('/contribute', { type: 'New component' })} className="ds-caption-strong text-link hover:underline">
                Request a component →
              </a>
            </div>
          </div>
        ) : single ? (
          list(results)
        ) : (
          <div className="flex flex-col gap-[28px]">
            {groups.map((g) => (
              <section key={g.category.slug} aria-label={g.category.label} className="flex flex-col gap-[12px]">
                <h2 className="ds-title text-ink">{g.category.label}</h2>
                {list(g.items)}
              </section>
            ))}
          </div>
        )}
      </div>
    </Page>
  )
}

/* Route ---------------------------------------------------------------- */

export function Components({ category, slug, selected, product }: { category?: string; slug?: string; selected: string | null; product: ProductName }) {
  const path = category ? `/components/${category}` : '/components'
  const onOpen = useCallback((c: ComponentEntry) => navigate(path, { c: c.slug }), [path])
  const onClose = useCallback(() => navigate(path), [path])

  const browseCategory = findCategory(category)
  const open = components.find((c) => c.slug === selected)
  const detail = slug && browseCategory ? components.find((c) => c.slug === slug && c.category === browseCategory.name) : undefined

  // Component page: /components/:category/:slug
  if (detail && browseCategory) return <ComponentPage component={detail} category={browseCategory} product={product} />

  const page = !slug && category && (browseCategory || category === 'all') ? <Browse initial={browseCategory} onOpen={onOpen} /> : <Overview onOpen={onOpen} />

  return (
    <>
      {page}
      {open ? <PreviewDialog component={open} product={product} onClose={onClose} /> : null}
    </>
  )
}
