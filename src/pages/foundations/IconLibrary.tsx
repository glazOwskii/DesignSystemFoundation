import { useState } from 'react'
import { Check, ChevronDown, Copy, Search, X } from 'lucide-react'
import { brandMarks, iconCategories, libraryIcons, type IconCategory } from '../../data/icons'
import { href } from '../../lib/router'
import { useCopy } from '../../lib/useCopy'
import { iconGlyphs } from './iconGlyphs'

export type IconTint = 'Text' | 'Saga' | 'Mimir'
export const tintColor: Record<IconTint, string> = { Text: '#EFF2F4', Saga: '#1479E8', Mimir: '#42ADC1' }
export const ICON_SIZES = [14, 16, 20, 24] as const

function Segmented<T extends string | number>({ label, options, value, onChange, render }: {
  label: string
  options: readonly T[]
  value: T
  onChange: (v: T) => void
  render?: (v: T) => React.ReactNode
}) {
  return (
    <div role="radiogroup" aria-label={label} className="flex rounded-[8px] bg-black/15 p-[3px]">
      {options.map((o) => (
        <button
          key={String(o)}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className={`ds-caption-strong flex items-center gap-[5px] rounded-[6px] px-[9px] py-[3px] transition-colors ${value === o ? 'bg-selected text-selected-ink' : 'text-ink-3 hover:text-ink'}`}
        >
          {render ? render(o) : o}
        </button>
      ))}
    </div>
  )
}

export function TintSwitch({ value, onChange }: { value: IconTint; onChange: (v: IconTint) => void }) {
  return (
    <Segmented
      label="Icon color"
      options={['Text', 'Saga', 'Mimir'] as const}
      value={value}
      onChange={onChange}
      render={(o) => (
        <>
          <span className="size-[7px] rounded-full ring-1 ring-white/20" style={{ backgroundColor: tintColor[o] }} />
          {o}
        </>
      )}
    />
  )
}

export function SizeSwitch({ value, onChange }: { value: number; onChange: (v: (typeof ICON_SIZES)[number]) => void }) {
  return <Segmented label="Icon size" options={ICON_SIZES} value={value as (typeof ICON_SIZES)[number]} onChange={onChange} render={(o) => `${o}`} />
}

/** Curated icon library shown on the Iconography foundation page. */
export function IconLibrary() {
  const [open, setOpen] = useState(true)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<'All' | IconCategory>('All')
  const [onlyDiffered, setOnlyDiffered] = useState(false)
  const [size, setSize] = useState<number>(20)
  const [tint, setTint] = useState<IconTint>('Text')
  const { copied, copy } = useCopy()

  const term = query.trim().toLowerCase()
  const visible = libraryIcons.filter(
    (ic) =>
      (category === 'All' || ic.category === category) &&
      (!onlyDiffered || ic.differed) &&
      (!term || [ic.name, ic.token, ic.lucide, ic.meaning, ...(ic.keywords ?? [])].some((f) => f.toLowerCase().includes(term))),
  )
  const groups = iconCategories.map((c) => ({ c, items: visible.filter((ic) => ic.category === c) })).filter((g) => g.items.length)

  return (
    <section id="group-library" aria-labelledby="library-title" className="mt-[20px] scroll-mt-[20px] overflow-hidden rounded-[12px] border border-white/[0.07] bg-card">
      <h2 id="library-title">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="library-body"
          onClick={() => setOpen((v) => !v)}
          className={`flex w-full items-center justify-between gap-4 px-[20px] py-[16px] text-left transition-colors duration-[120ms] hover:bg-white/[0.03] ${open ? 'border-b border-white/[0.07]' : ''}`}
        >
          <span>
            <span className="ds-title block text-ink">Icon library</span>
            <span className="ds-body block pt-[2px] text-[#9eabb3]">Approved icons for Saga and Mimir. One icon per meaning — pick from here before searching Lucide.</span>
          </span>
          <span className="flex shrink-0 items-center gap-[12px]">
            <span className="ds-caption text-ink-3">{libraryIcons.length} icons</span>
            <ChevronDown aria-hidden size={17} strokeWidth={1.7} className={`text-ink-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
      </h2>

      {open ? (
        <div id="library-body" className="p-[20px]">
          {/* Toolbar */}
          <div className="flex flex-wrap items-center gap-[10px]">
            <label className="flex h-[32px] w-full max-w-[260px] items-center gap-[8px] rounded-[8px] border border-[#63727c] bg-[#202f39] px-[10px] focus-within:border-[#39d7e7]">
              <Search aria-hidden size={14} strokeWidth={1.8} className="text-ink-3" />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or meaning"
                aria-label="Search icons"
                className="min-w-0 flex-1 bg-transparent font-inter text-[13px] text-ink outline-none placeholder:text-[#8e9da6]"
              />
              {query ? (
                <button type="button" onClick={() => setQuery('')} aria-label="Clear search" className="grid size-[18px] place-items-center rounded-[4px] text-ink-3 hover:text-ink">
                  <X size={12} />
                </button>
              ) : null}
            </label>
            <div className="ml-auto flex flex-wrap items-center gap-[8px]">
              <SizeSwitch value={size} onChange={setSize} />
              <TintSwitch value={tint} onChange={setTint} />
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-[6px] pt-[12px]">
            {(['All', ...iconCategories] as const).map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={`ds-caption-strong rounded-full border px-[11px] py-[4px] transition-colors ${category === c ? 'border-[rgba(57,215,231,0.6)] bg-selected text-selected-ink' : 'border-white/12 text-ink-2 hover:text-ink'}`}
              >
                {c}
              </button>
            ))}
            <label className="ds-caption ml-auto flex cursor-pointer items-center gap-[7px] text-ink-2">
              <input type="checkbox" checked={onlyDiffered} onChange={() => setOnlyDiffered((v) => !v)} className="size-[14px] accent-[#39d7e7]" />
              Only icons that differed between Saga and Mimir
            </label>
          </div>

          {/* Grid */}
          <div className="grid gap-[20px] pt-[18px]">
            {groups.map(({ c, items }) => (
              <div key={c}>
                <h3 className="ds-overline pb-[8px] text-eyebrow">
                  {c} <span className="font-inter font-normal text-ink-3">· {items.length}</span>
                </h3>
                <ul className="grid grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-[10px]">
                  {items.map((ic) => {
                    const Glyph = iconGlyphs[ic.lucide]
                    const key = `jsx-${ic.slug}`
                    return (
                      <li key={ic.slug} className="card-glow group relative flex flex-col items-center rounded-[10px] px-[8px] pt-[16px] pb-[10px] text-center">
                        <span className="grid h-[34px] place-items-center" style={{ color: tintColor[tint] }}>
                          <Glyph aria-hidden size={size} strokeWidth={1.7} />
                        </span>
                        <a href={href(`/foundations/iconography/icons/${ic.slug}`)} className="ds-label pt-[8px] text-ink after:absolute after:inset-0 after:content-['']">
                          {ic.name}
                        </a>
                        <span className="ds-code-sm truncate text-ink-3">{ic.token}</span>
                        {ic.differed ? (
                          <span title="Differed between Saga and Mimir before unifying" className="absolute top-[7px] left-[8px] size-[6px] rounded-full bg-[#f5b94a]" />
                        ) : null}
                        <button
                          type="button"
                          onClick={() => copy(key, `<${ic.lucide} size={${size}} />`)}
                          aria-label={copied === key ? `${ic.name} code copied` : `Copy ${ic.name} code`}
                          title={copied === key ? 'Copied' : 'Copy JSX'}
                          className="absolute top-[6px] right-[6px] z-10 grid size-[24px] place-items-center rounded-[6px] text-ink-3 opacity-0 transition-opacity group-hover:opacity-100 hover:bg-white/10 hover:text-ink focus-visible:opacity-100"
                        >
                          {copied === key ? <Check size={13} className="text-positive" /> : <Copy size={12} />}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </div>
            ))}
            {groups.length === 0 ? (
              <div className="rounded-[10px] border border-dashed border-white/15 p-[24px] text-center">
                <p className="ds-body text-ink-2">No approved icon matches “{query.trim()}”.</p>
                <a href={href('/contribute', { type: 'New icon', missing: query.trim() })} className="ds-caption-strong inline-block pt-[6px] text-link hover:underline">
                  Request an icon →
                </a>
              </div>
            ) : null}
          </div>

          <p className="ds-caption flex flex-wrap items-center gap-x-[14px] gap-y-[4px] pt-[16px] text-ink-3">
            <span className="flex items-center gap-[6px]">
              <span className="size-[6px] rounded-full bg-[#f5b94a]" /> Differed between Saga and Mimir — now unified
            </span>
            <a href={href('/contribute', { type: 'New icon' })} className="ds-caption-strong text-link hover:underline">
              Missing an icon? Request it →
            </a>
          </p>

          {/* Logos & marks */}
          <div className="mt-[22px] border-t border-white/[0.08] pt-[18px]">
            <div className="flex flex-wrap items-baseline justify-between gap-[8px]">
              <h3 className="ds-title text-ink">Logos &amp; marks</h3>
              <span className="ds-caption-strong rounded-full bg-[rgba(245,185,74,0.14)] px-[9px] py-[2px] text-[#f5c46a]">Placeholders</span>
            </div>
            <p className="ds-body max-w-[640px] pt-[2px] text-[#9eabb3]">
              Product marks and channel logos are not icons: never recolor, redraw or resize them below 16 px. These tiles are placeholders until the official files are added.
            </p>
            <ul className="grid grid-cols-[repeat(auto-fill,minmax(118px,1fr))] gap-[10px] pt-[12px]">
              {brandMarks.map((m) => (
                <li key={m.name} className="flex flex-col items-center rounded-[10px] border border-dashed border-white/20 bg-black/10 px-[8px] pt-[14px] pb-[10px] text-center">
                  <span className="grid size-[32px] place-items-center rounded-[8px] font-inter-semi text-[15px] font-semibold text-white" style={{ backgroundColor: m.bg }}>
                    {m.glyph}
                  </span>
                  <span className="ds-label pt-[8px] text-ink">{m.name}</span>
                  <span className="ds-caption text-ink-3">{m.kind}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : null}
    </section>
  )
}
