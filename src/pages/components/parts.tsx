import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { Icon } from '../../components/Icon'
import { categories, componentPath, components, type ComponentEntry, type ComponentStatus, type ProductName } from '../../data/components'
import { icons } from '../../lib/asset'
import { href } from '../../lib/router'
import { useCopy } from '../../lib/useCopy'
import { ComponentPlayground } from './playground'
import { ComponentPreview, cardZoom, stageZoom } from './previews'

/* Status ------------------------------------------------------------- */

const statusTone: Record<ComponentStatus, { dot: string; bg: string; dialogBg: string }> = {
  Stable: { dot: '#2adfb1', bg: 'rgba(42,223,177,0.2)', dialogBg: '#003741' },
  Beta: { dot: '#ff5580', bg: '#6d5768', dialogBg: 'rgba(255,85,128,0.18)' },
  Deprecated: { dot: '#f5b14c', bg: 'rgba(245,177,76,0.22)', dialogBg: 'rgba(245,177,76,0.18)' },
}

export function StatusBadge({ status }: { status: ComponentStatus }) {
  const tone = statusTone[status]
  return (
    <span className="flex items-center gap-[6px] rounded-[12px] px-[10px] py-[3px]" style={{ backgroundColor: tone.bg }}>
      <span className="size-[9px] rounded-full" style={{ backgroundColor: tone.dot }} />
      <span className="font-inter text-[11px] leading-[normal] whitespace-nowrap text-[#eff0f0]">{status}</span>
    </span>
  )
}

/* Card menu ---------------------------------------------------------- */

function useDismiss(open: boolean, close: () => void, ref: React.RefObject<HTMLElement | null>) {
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
    }
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close, ref])
}

const menuItem =
  'ds-body block w-full rounded-[8px] px-[10px] py-[7px] text-left text-ink transition-colors duration-[120ms] hover:bg-white/[0.06] focus-visible:bg-white/[0.06] focus-visible:outline-none'

export function CardMenu({ component, onPreview }: { component: ComponentEntry; onPreview: () => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  const { copied, copy } = useCopy()
  useDismiss(open, () => setOpen(false), ref)

  return (
    <div ref={ref} className="relative z-10">
      <button
        type="button"
        aria-label={`More actions for ${component.name}`}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="grid size-[25px] place-items-center rounded-[6px] transition-colors duration-[120ms] hover:bg-white/10"
      >
        <Icon src={icons.dots} width={20.55} height={3.883} />
      </button>
      {open ? (
        <div role="menu" className="animate-fade-up absolute top-[30px] right-0 w-[196px] rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.5)] bg-[#0c1923] p-[6px] shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
          <button
            type="button"
            role="menuitem"
            className={menuItem}
            onClick={() => {
              setOpen(false)
              onPreview()
            }}
          >
            Open preview
          </button>
          <a role="menuitem" className={menuItem} href={href(componentPath(component))}>
            Open component page
          </a>
          <button
            type="button"
            role="menuitem"
            className={menuItem}
            onClick={() => copy(component.slug, `${window.location.origin}${window.location.pathname}${href('/components', { c: component.slug })}`)}
          >
            {copied === component.slug ? 'Link copied' : 'Copy link'}
          </button>
          <a
            role="menuitem"
            className={menuItem}
            href={href('/contribute', { component: component.name })}
          >
            Request a change
          </a>
          <a role="menuitem" className={menuItem} href={href('/contribute', { type: 'Report an inconsistency', component: component.name })}>
            Report an inconsistency
          </a>
        </div>
      ) : null}
    </div>
  )
}

/* Cards -------------------------------------------------------------- */

/** Compact card used in the overview rows. */
export function OverviewCard({ component, onOpen }: { component: ComponentEntry; onOpen: () => void }) {
  return (
    <button
      type="button"
      onClick={onOpen}
      aria-label={`Preview ${component.name}`}
      className="card-glow flex min-h-[122px] shrink-0 snap-start flex-col items-center justify-center rounded-[10px] px-[22px] pt-[18px] pb-[12px] text-left focus-visible:outline-none"
    >
      <span className="flex flex-col items-start justify-center gap-[12px]">
        <span aria-hidden className="pointer-events-none flex w-full flex-col items-center justify-center" style={{ zoom: cardZoom(component.slug) }}>
          <ComponentPreview slug={component.slug} />
        </span>
        <span className="flex w-[150px] flex-col gap-[2px]">
          <span className="ds-label text-[#eff0f0]">{component.name}</span>
          <span className="ds-caption text-[#b2bec8]">{component.description}</span>
        </span>
      </span>
    </button>
  )
}

const browseCard =
  'relative rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#495762] transition-[border-color,box-shadow] duration-200 hover:border-[rgba(57,215,231,0.55)] hover:shadow-[0_8px_24px_rgba(0,0,0,0.28)] has-[.card-hit:focus-visible]:border-[#00b3c8]'

/** Stretched hit area so the card opens the preview while the menu stays its own button. */
function CardHit({ name, onOpen }: { name: string; onOpen: () => void }) {
  return <button type="button" onClick={onOpen} aria-label={`Preview ${name}`} className="card-hit absolute inset-0 rounded-[inherit] focus-visible:outline-none" />
}

export function BrowseCard({ component, onOpen }: { component: ComponentEntry; onOpen: () => void }) {
  return (
    <article className={`${browseCard} flex min-h-[176px] flex-col items-center justify-between gap-[10px] p-[12px]`}>
      <CardHit name={component.name} onOpen={onOpen} />
      <div className="pointer-events-none flex w-full items-center justify-between">
        <StatusBadge status={component.status} />
        <div className="pointer-events-auto">
          <CardMenu component={component} onPreview={onOpen} />
        </div>
      </div>
      <div aria-hidden className="pointer-events-none flex w-full justify-center" style={{ zoom: cardZoom(component.slug) }}>
        <ComponentPreview slug={component.slug} />
      </div>
      <div className="pointer-events-none flex w-full flex-col gap-[2px]">
        <h3 className="ds-label text-[#eff0f0]">{component.name}</h3>
        <p className="ds-caption text-[#b2bec8]">{component.description}</p>
      </div>
    </article>
  )
}

export function BrowseRow({ component, onOpen }: { component: ComponentEntry; onOpen: () => void }) {
  return (
    <article className={`${browseCard} flex items-center gap-[20px] p-[12px] pr-[15px]`}>
      <CardHit name={component.name} onOpen={onOpen} />
      <div aria-hidden className="pointer-events-none grid h-[64px] w-[170px] shrink-0 place-items-center overflow-hidden rounded-[12px] bg-[#3f4c57]">
        <div style={{ zoom: 0.6 }}>
          <ComponentPreview slug={component.slug} />
        </div>
      </div>
      <div className="pointer-events-none min-w-0 flex-1 leading-[normal]">
        <h3 className="ds-label text-[#eff0f0]">{component.name}</h3>
        <p className="ds-caption pt-[2px] text-[#b2bec8]">{component.description}</p>
      </div>
      <span className="pointer-events-none hidden font-inter text-[13px] text-[#b2bec8] md:block">{component.products.join(' · ')}</span>
      <div className="pointer-events-none">
        <StatusBadge status={component.status} />
      </div>
      <CardMenu component={component} onPreview={onOpen} />
    </article>
  )
}

/* View switcher ------------------------------------------------------ */

export type View = 'grid' | 'list'

export function ViewSwitcher({ view, onChange }: { view: View; onChange: (v: View) => void }) {
  const option = (value: View, text: string, icon: ReactNode) => {
    const active = view === value
    return (
      <button
        type="button"
        role="radio"
        aria-checked={active}
        onClick={() => onChange(value)}
        className={`flex items-center gap-[10px] rounded-[13px] border-[1.5px] px-[10px] py-[8px] transition-colors duration-[120ms] ${
          active ? 'border-[#00b3c8] bg-[#495762]' : 'border-transparent hover:bg-white/[0.06]'
        }`}
      >
        {icon}
        <span className="font-inter-semi text-[11px] leading-[normal] font-semibold text-[#eff0f0]">{text}</span>
      </button>
    )
  }
  return (
    <div role="radiogroup" aria-label="Layout" className="flex shrink-0 items-center gap-[10px] rounded-[17px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-canvas p-[5px]">
      {option('grid', 'Grid', <Icon src={icons.viewGrid} width={12} height={11} />)}
      {option(
        'list',
        'List',
        <span className="grid size-[12px] place-items-center">
          <Icon src={icons.viewList} width={10} height={8} />
        </span>,
      )}
    </div>
  )
}

/* Filters ------------------------------------------------------------ */

export type Filters = {
  products: ProductName[]
  /** Only components available in both products. */
  both: boolean
  /** Category names; empty means all categories. */
  categories: string[]
  status: 'All' | ComponentStatus
}

export const emptyFilters: Filters = { products: [], both: false, categories: [], status: 'All' }

export function matchesFilters(c: ComponentEntry, f: Filters) {
  if (f.both && !(c.products.includes('Saga') && c.products.includes('Mimir'))) return false
  if (!f.both && f.products.length && !c.products.some((p) => f.products.includes(p))) return false
  if (f.categories.length && !f.categories.includes(c.category)) return false
  if (f.status !== 'All' && c.status !== f.status) return false
  return true
}

function toggle<T>(list: T[], value: T) {
  return list.includes(value) ? list.filter((v) => v !== value) : [...list, value]
}

function Check({ checked, size, onChange, children }: { checked: boolean; size: 18 | 20; onChange: () => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center">
      <input type="checkbox" checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={`grid shrink-0 place-items-center rounded-[3.5px] border-[1.3px] peer-focus-visible:ring-2 peer-focus-visible:ring-[#6bc9d6]/60 ${
          checked ? 'border-[#00b3c8] bg-[#00b3c8]' : 'border-[rgba(181,195,205,0.32)] bg-[#495762]'
        }`}
        style={{ width: size, height: size }}
      >
        {checked ? <Icon src={icons.check} width={size === 20 ? 12.217 : 11} height={size === 20 ? 9.174 : 8.26} /> : null}
      </span>
      {children}
    </label>
  )
}

function Radio({ name, checked, onChange, children }: { name: string; checked: boolean; onChange: () => void; children: ReactNode }) {
  return (
    <label className="flex cursor-pointer items-center gap-[8px]">
      <input type="radio" name={name} checked={checked} onChange={onChange} className="peer sr-only" />
      <span
        aria-hidden
        className={`grid size-[20px] shrink-0 place-items-center rounded-full border-[1.3px] bg-[#495762] peer-focus-visible:ring-2 peer-focus-visible:ring-[#6bc9d6]/60 ${
          checked ? 'border-[#00b3c8]' : 'border-[rgba(181,195,205,0.32)]'
        }`}
      >
        {checked ? <span className="size-[10px] rounded-full bg-[#00b3c8]" /> : null}
      </span>
      <span className="font-inter text-[16px] leading-[normal] text-[#eff0f0]">{children}</span>
    </label>
  )
}

const sectionTitle = 'font-inter-semi text-[18px] leading-[normal] font-semibold text-[#eff0f0]'
const divider = 'h-px w-full bg-[#495762]'

export function FilterMenu({ value, onApply, onClose }: { value: Filters; onApply: (f: Filters) => void; onClose: () => void }) {
  const [draft, setDraft] = useState(value)
  const radioName = useId()
  const counts = new Map(categories.map((c) => [c.name, components.filter((x) => x.category === c.name).length]))
  const set = (patch: Partial<Filters>) => setDraft((d) => ({ ...d, ...patch }))
  const allCategories = draft.categories.length === 0

  return (
    <div
      role="dialog"
      aria-label="Filters"
      className="animate-fade-up absolute top-[calc(100%+8px)] right-0 z-30 w-[321px] max-w-[calc(100vw-32px)] rounded-[16px] border-[1.5px] border-[rgba(181,195,205,0.5)] bg-[#0c1923] px-[23px] pt-[8px] pb-[12px] shadow-[0_16px_40px_rgba(0,0,0,0.45)]"
    >
      <div className="flex items-center justify-between">
        <p className="font-inter-semi text-[22px] leading-[normal] font-semibold text-[#eff0f0]">Filters</p>
        <button type="button" onClick={() => setDraft(emptyFilters)} className="font-inter text-[16px] leading-[normal] text-[#6bc9d6] hover:underline">
          Clear all
        </button>
      </div>
      <div className={`${divider} mt-[10px]`} />

      <p className={`${sectionTitle} mt-[6px]`}>Product</p>
      <div className="mt-[16px] grid grid-cols-[101px_105px_1fr] font-inter text-[16px] leading-[normal] text-[#eff0f0]">
        {(['Saga', 'Mimir'] as const).map((p) => (
          <Check key={p} size={20} checked={draft.products.includes(p)} onChange={() => set({ products: toggle(draft.products, p) })}>
            <span className="ml-[10px]">{p}</span>
          </Check>
        ))}
        <Check size={20} checked={draft.both} onChange={() => set({ both: !draft.both })}>
          <span className="ml-[10px]">Both</span>
        </Check>
      </div>
      <div className={`${divider} mt-[14px]`} />

      <p className={`${sectionTitle} mt-[6px]`}>Category</p>
      <button
        type="button"
        aria-pressed={allCategories}
        onClick={() => set({ categories: [] })}
        className={`mt-[8px] flex h-[35px] w-full items-center justify-between rounded-[8px] px-[8px] text-[14px] leading-[normal] transition-colors duration-[120ms] ${
          allCategories ? 'bg-[#003741] text-[#6bc9d6]' : 'text-[#eff0f0] hover:bg-white/[0.05]'
        }`}
      >
        <span className="font-inter-semi font-semibold">All categories</span>
        <span className="font-inter">{components.length}</span>
      </button>
      <div className="mt-[16px] grid grid-cols-2 gap-x-[26px] gap-y-[10px]">
        {categories.map((c) => (
          <Check key={c.slug} size={18} checked={draft.categories.includes(c.name)} onChange={() => set({ categories: toggle(draft.categories, c.name) })}>
            <span className="ml-[5px] flex-1 font-inter text-[13px] leading-[normal] text-[#eff0f0]">{c.name}</span>
            <span className="font-inter text-[13px] leading-[normal] text-[#b2bec8]">{counts.get(c.name)}</span>
          </Check>
        ))}
      </div>
      <div className={`${divider} mt-[12px]`} />

      <p className={`${sectionTitle} mt-[6px]`}>Status</p>
      <div className="mt-[8px] grid grid-cols-[149px_1fr] gap-y-[10px]">
        {(['All', 'Stable', 'Beta', 'Deprecated'] as const).map((s) => (
          <Radio key={s} name={radioName} checked={draft.status === s} onChange={() => set({ status: s })}>
            {s === 'All' ? 'All statuses' : s}
          </Radio>
        ))}
      </div>
      <div className={`${divider} mt-[10px]`} />

      <div className="mt-[12px] flex items-center justify-between">
        <button type="button" onClick={onClose} className="font-inter text-[15px] leading-[normal] text-[#b2bec8] hover:text-[#eff0f0]">
          Cancel
        </button>
        <button
          type="button"
          onClick={() => onApply(draft)}
          className="h-[33px] w-[165px] rounded-[8px] bg-[#00b3c8] font-inter-semi text-[15px] leading-[normal] font-semibold text-[#0c1923] transition-colors duration-[120ms] hover:bg-[#19c6d8]"
        >
          Apply filters
        </button>
      </div>
    </div>
  )
}

export function FiltersControl({ value, count, onApply }: { value: Filters; count: number; onApply: (f: Filters) => void }) {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useDismiss(open, () => setOpen(false), ref)

  return (
    <div ref={ref} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="dialog"
        onClick={() => setOpen((v) => !v)}
        className={`flex items-center gap-[20px] rounded-[10px] border-[1.5px] px-[13px] py-[6px] transition-colors duration-[120ms] ${
          open ? 'border-[#00b3c8] bg-canvas' : 'border-[rgba(181,195,205,0.32)] bg-[#495762] hover:border-[rgba(181,195,205,0.55)]'
        }`}
      >
        <span className="flex items-center gap-[12px]">
          <span className="font-inter-semi text-[14px] leading-[normal] font-semibold text-[#eff0f0]">Filters</span>
          {count ? (
            <span className="min-w-[22px] rounded-[6px] bg-[#003741] px-[7px] py-[2px] text-center font-inter-semi text-[12px] leading-[normal] font-semibold text-[#6bc9d6]">
              {count}
            </span>
          ) : null}
        </span>
        <span className={`grid size-[20px] place-items-center transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <Icon src={icons.filterChevron} width={11.8} height={6.8} />
        </span>
      </button>
      {open ? (
        <FilterMenu
          value={value}
          onClose={() => setOpen(false)}
          onApply={(f) => {
            onApply(f)
            setOpen(false)
          }}
        />
      ) : null}
    </div>
  )
}

/* Product accent ----------------------------------------------------- */

export type AccentScope = 'Shared' | ProductName

/** CSS variables that recolor previews with a product's accent (see Colors → Product accents). */
export function accentVars(scope: AccentScope): CSSProperties {
  if (scope === 'Saga') return { '--accent': '#1479E8', '--on-accent': '#FFFFFF' } as CSSProperties
  if (scope === 'Mimir') return { '--accent': '#42ADC1', '--on-accent': '#0C1923' } as CSSProperties
  return {}
}

export function accentOptions(c: ComponentEntry): AccentScope[] {
  return c.products.length > 1 ? ['Shared', ...c.products] : [...c.products]
}

export function defaultAccent(c: ComponentEntry, product: ProductName): AccentScope {
  return c.products.includes(product) ? product : c.products[0]
}

export function AccentSwitch({ options, value, onChange }: { options: AccentScope[]; value: AccentScope; onChange: (v: AccentScope) => void }) {
  if (options.length < 2) return <span className="font-inter text-[11px] leading-[normal] text-[#9eabb3]">{options[0]} accent</span>
  return (
    <div role="radiogroup" aria-label="Preview accent" className="flex rounded-[8px] bg-white/[0.06] p-[2px]">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={`flex items-center gap-[5px] rounded-[6px] px-[8px] py-[3px] font-inter text-[11px] leading-[normal] transition-colors ${value === o ? 'bg-white/[0.14] text-[#eff0f0]' : 'text-[#9eabb3] hover:text-[#eff0f0]'}`}
        >
          <span className="size-[7px] rounded-full" style={{ backgroundColor: o === 'Saga' ? '#1479E8' : o === 'Mimir' ? '#42ADC1' : '#00B3C8' }} />
          {o}
        </button>
      ))}
    </div>
  )
}

/* Density ------------------------------------------------------------ */

export type Density = 'Comfortable' | 'Compact'

/** Scale applied to the preview for each density (36px vs 28px controls, see Spacing → Density). */
export const densityScale = (d: Density) => (d === 'Compact' ? 28 / 36 : 1)

export function DensitySwitch({ value, onChange }: { value: Density; onChange: (v: Density) => void }) {
  return (
    <div role="radiogroup" aria-label="Preview density" className="flex rounded-[8px] bg-white/[0.06] p-[2px]">
      {(['Comfortable', 'Compact'] as const).map((d) => (
        <button
          key={d}
          type="button"
          role="radio"
          aria-checked={value === d}
          title={d === 'Compact' ? '28px controls, 16px icons' : '36px controls, 20px icons'}
          onClick={() => onChange(d)}
          className={`rounded-[6px] px-[8px] py-[3px] font-inter text-[11px] leading-[normal] transition-colors ${value === d ? 'bg-white/[0.14] text-[#eff0f0]' : 'text-[#9eabb3] hover:text-[#eff0f0]'}`}
        >
          {d}
        </button>
      ))}
    </div>
  )
}

/* Preview dialog ----------------------------------------------------- */

export function PreviewDialog({ component, product, onClose }: { component: ComponentEntry; product: ProductName; onClose: () => void }) {
  const titleId = useId()
  const closeRef = useRef<HTMLButtonElement>(null)
  const tone = statusTone[component.status]
  const [accent, setAccent] = useState<AccentScope>(() => defaultAccent(component, product))
  const [density, setDensity] = useState<Density>('Comfortable')

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const overflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = overflow
      previous?.focus?.()
    }
  }, [onClose])

  // Portal to <body>: animated ancestors (page fade-in) would otherwise become the
  // containing block for this fixed overlay and push it below the viewport.
  return createPortal(
    <div className="fixed inset-0 z-[1400] grid place-items-center p-[16px]">
      <button type="button" aria-label="Close preview" tabIndex={-1} onClick={onClose} className="absolute inset-0 bg-[rgba(31,42,52,0.15)] backdrop-blur-[10px]" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="animate-fade-up relative max-h-[calc(100dvh-32px)] w-[551px] max-w-full overflow-y-auto rounded-[20px] bg-canvas pt-[20px] pr-[18px] pb-[11px] pl-[32px] shadow-[0_12px_50px_rgba(0,0,0,0.4)]"
      >
        <header className="relative pr-[48px]">
          <p className="font-inter-semi text-[12px] leading-[normal] font-semibold text-[#6bc9d6]">COMPONENT PREVIEW</p>
          <h2 id={titleId} className="pt-[9px] font-inter-semi text-[30px] leading-[normal] font-semibold text-[#eff0f0]">
            {component.name}
          </h2>
          <p className="pt-[6px] font-inter text-[17px] leading-[normal] text-[#b2bec8]">{component.summary}</p>
          {!component.products.includes(product) ? (
            <p className="ds-caption mt-[10px] inline-block rounded-[6px] bg-[#2a2338] px-[10px] py-[6px] text-[#e6dbff]">
              Not adapted for {product} yet. Use the shared version, or{' '}
              <a className="underline" href={href('/contribute', { type: 'Missing variant', component: component.name, missing: `${product} variant` })}>
                request a {product} variant
              </a>
              .
            </p>
          ) : null}
          <button
            ref={closeRef}
            type="button"
            aria-label="Close preview"
            onClick={onClose}
            className="absolute top-[8px] right-0 grid h-[40px] w-[44px] place-items-center rounded-[8px] font-inter text-[30px] leading-none text-[#b2bec8] transition-colors duration-[120ms] hover:bg-white/[0.06] hover:text-[#eff0f0]"
          >
            ×
          </button>
        </header>

        <div className="mt-[9px] mr-[13px] rounded-[14px] bg-[#0c1923] px-[20px] pt-[17px] pb-[29px]" style={accentVars(accent)}>
          <div className="flex flex-wrap items-start justify-between gap-[10px]">
            <p className="font-inter text-[13px] leading-[normal] text-[#b2bec8]">
              Try it out <span className="text-[#7d8d96]">· click, type or toggle</span>
            </p>
            <span className="flex items-center gap-[8px]">
            <DensitySwitch value={density} onChange={setDensity} />
            <AccentSwitch options={accentOptions(component)} value={accent} onChange={setAccent} />
            <span className="flex h-[27px] items-center gap-[8px] rounded-[14px] px-[10px]" style={{ backgroundColor: tone.dialogBg }}>
              <span className="size-[7px] rounded-full" style={{ backgroundColor: tone.dot }} />
              <span className="font-inter text-[12px] leading-[normal] text-[#eff0f0]">{component.status}</span>
            </span>
            </span>
          </div>
          <div className="flex min-h-[92px] items-center justify-center pt-[2px]">
            <div style={{ zoom: stageZoom(component.slug) * densityScale(density) }} className="flex justify-center">
              <ComponentPlayground key={component.slug} slug={component.slug} />
            </div>
          </div>
        </div>

        <section className="mt-[19px] pr-[13px] text-[#eff0f0]">
          <h3 className="font-inter-semi text-[22px] leading-[normal] font-semibold">What it’s used for</h3>
          <p className="pt-[9px] font-inter text-[17px] leading-[normal]">{component.usage}</p>
        </section>

        <section className="mt-[28px] mr-[13px] rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#495762] p-[18px] text-[#eff0f0]">
          <h3 className="font-inter-semi text-[20px] leading-[normal] font-semibold">Use when</h3>
          <ul className="pt-[11px] font-inter text-[18px] leading-[30px]">
            {component.useWhen.map((item) => (
              <li key={item}>• {item}</li>
            ))}
          </ul>
        </section>

        <div className="mr-[13px] flex flex-wrap justify-center gap-[12px] pt-[12px] pb-[11px]">
          <button
            type="button"
            onClick={onClose}
            className="h-[44px] rounded-[10px] border-[1.5px] border-[rgba(181,195,205,0.32)] px-[24px] font-inter-semi text-[16px] leading-[normal] font-semibold text-[#eff0f0] transition-colors duration-[120ms] hover:border-[rgba(181,195,205,0.6)] hover:bg-white/[0.04]"
          >
            Close preview
          </button>
          <a
            href={href(componentPath(component))}
            className="grid h-[44px] place-items-center rounded-[10px] bg-[#00b3c8] px-[24px] font-inter-semi text-[16px] leading-[normal] font-semibold text-[#0c1923] transition-colors duration-[120ms] hover:bg-[#19c6d8]"
          >
            Use this component
          </a>
        </div>
      </div>
    </div>,
    document.body,
  )
}
