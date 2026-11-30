import { useEffect, useRef, useState } from 'react'
import { icons } from '../../lib/asset'
import { LibraryPlayground, librarySlugs } from './library'
import { UnifyPlayground, unifySlugs } from './unify'
import { Glyph, field, label } from './previews'

/*
 * Interactive versions of the component previews, used in the preview dialog and on
 * the component page so people can try a component before using it. They mirror the
 * static previews visually and add real states (hover, press, focus, selection, input).
 */

const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-[#6bc9d6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1923]'
const press = 'transition-[background-color,border-color,color,transform] duration-[120ms] active:scale-[0.97]'
const inputText = 'font-inter text-[18px] leading-[normal] text-[#eff0f0] placeholder:text-[#b2bec8] bg-transparent outline-none'

function PrimaryButton() {
  return <button type="button" className={`${label} ${press} ${ring} rounded-[14px] border-[1.5px] border-[var(--accent)] bg-[var(--accent)] px-[30px] py-[12px] text-[var(--on-accent)] hover:brightness-110`}>Button</button>
}

function SecondaryButton() {
  return <button type="button" className={`${label} ${press} ${ring} rounded-[14px] border-[1.5px] border-[var(--accent)] px-[30px] py-[12px] text-[#eff0f0] hover:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]`}>Button</button>
}

function GhostButton() {
  return <button type="button" className={`${label} ${press} ${ring} rounded-[14px] border-[1.5px] border-canvas bg-canvas px-[30px] py-[12px] text-[#eff0f0] hover:border-[#2a3843] hover:bg-[#2a3843]`}>Button</button>
}

function TextButton() {
  return (
    <button type="button" className={`group flex items-center gap-[10px] rounded-[8px] px-[6px] py-[4px] ${ring} transition-colors duration-[120ms] hover:text-[#6bc9d6]`}>
      <span className={`${label} text-[#eff0f0] transition-colors group-hover:text-[#6bc9d6]`}>Button</span>
      <span className="transition-transform duration-200 group-hover:translate-x-[4px]">
        <Glyph src={icons.previewArrow} slot={24} width={18.8} height={13.8} />
      </span>
    </button>
  )
}

function Options() {
  const [value, setValue] = useState('Option A')
  return (
    <div role="radiogroup" aria-label="Options" className="flex items-center overflow-hidden rounded-[12px] bg-canvas">
      {['Option A', 'Option B'].map((o) => {
        const active = value === o
        return (
          <button
            key={o}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setValue(o)}
            className={`rounded-[12px] border-[1.5px] px-[25px] py-[10px] font-inter text-[16px] leading-[normal] whitespace-nowrap transition-colors duration-150 ${ring} ${
              active ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]' : 'border-transparent text-[#eff0f0] hover:bg-white/[0.06]'
            }`}
          >
            {o}
          </button>
        )
      })}
    </div>
  )
}

function SearchField() {
  const [value, setValue] = useState('')
  return (
    <label className={`${field} flex w-[240px] max-w-full items-center gap-[10px] py-[12px] pr-[12px] pl-[15px] transition-colors focus-within:border-[var(--accent)]`}>
      <Glyph src={icons.previewSearch} slot={24} width={19.8} height={19.8} />
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder="Search..." aria-label="Search" className={`${inputText} min-w-0 flex-1`} />
      {value ? (
        <button type="button" onClick={() => setValue('')} aria-label="Clear search" className="grid size-[22px] place-items-center rounded-full text-[18px] leading-none text-[#b2bec8] hover:bg-white/10">
          ×
        </button>
      ) : null}
    </label>
  )
}

function TextField() {
  const [value, setValue] = useState('')
  const [touched, setTouched] = useState(false)
  const invalid = touched && value !== '' && !/^\S+@\S+\.\S+$/.test(value)
  return (
    <div className="flex w-[253px] max-w-full flex-col gap-[6px]">
      <input
        type="email"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onBlur={() => setTouched(true)}
        placeholder="Your email"
        aria-label="Email"
        aria-invalid={invalid}
        className={`${field} ${inputText} h-[56px] w-full px-[18px] transition-colors focus:border-[var(--accent)] ${invalid ? 'border-[#ff5580] focus:border-[#ff5580]' : ''}`}
      />
      {invalid ? <p className="font-inter text-[13px] leading-[normal] text-[#ff8eab]">Enter a valid email address.</p> : null}
    </div>
  )
}

function Dropdown() {
  const options = ['Option A', 'Option B', 'Option C']
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState<string | null>(null)
  const ref = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open])
  return (
    <div ref={ref} className="relative w-[255px] max-w-full">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
        className={`${field} flex h-[56px] w-full items-center justify-between pr-[16px] pl-[18px] transition-colors ${ring} ${open ? 'border-[var(--accent)]' : 'hover:border-[rgba(181,195,205,0.55)]'}`}
      >
        <span className={`font-inter text-[18px] leading-[normal] whitespace-nowrap ${value ? 'text-[#eff0f0]' : 'text-[#b2bec8]'}`}>{value ?? 'Select option'}</span>
        <span className={`transition-transform duration-200 ${open ? 'rotate-180' : ''}`}>
          <Glyph src={icons.previewChevronDown} slot={22} width={12.8} height={7.3} />
        </span>
      </button>
      {open ? (
        <ul role="listbox" className="absolute top-[calc(100%+6px)] right-0 left-0 z-20 overflow-hidden rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#1b2730] p-[4px] shadow-[0_12px_28px_rgba(0,0,0,0.4)]">
          {options.map((o) => (
            <li key={o}>
              <button
                type="button"
                role="option"
                aria-selected={value === o}
                onClick={() => {
                  setValue(o)
                  setOpen(false)
                }}
                className={`w-full rounded-[8px] px-[14px] py-[9px] text-left font-inter text-[16px] leading-[normal] transition-colors ${
                  value === o ? 'bg-[#003741] text-[#6bc9d6]' : 'text-[#eff0f0] hover:bg-white/[0.06]'
                }`}
              >
                {o}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  )
}

function Toggle() {
  const [on, setOn] = useState(true)
  return (
    <button
      type="button"
      role="switch"
      aria-checked={on}
      aria-label="Toggle"
      onClick={() => setOn((v) => !v)}
      className={`relative block h-[56px] w-[101px] rounded-[28px] border-[1.5px] transition-colors duration-200 ${ring} ${on ? 'border-[var(--accent)] bg-[var(--accent)]' : 'border-[rgba(181,195,205,0.32)] bg-canvas'}`}
    >
      <span
        className={`absolute top-[3.5px] h-[46px] w-[45px] rounded-[23px] border-[1.5px] transition-[left,background-color] duration-200 ${on ? 'left-[49.5px] border-white bg-white' : 'left-[3.5px] border-[#b2bec8] bg-[#b2bec8]'}`}
      />
    </button>
  )
}

function Tabs() {
  const tabs = ['Tab 1', 'Tab 2', 'Tab 3']
  const [active, setActive] = useState(0)
  return (
    <div role="tablist" aria-label="Tabs" className="flex h-[42px] items-center overflow-hidden rounded-[10px] bg-canvas font-inter text-[17px] leading-[normal] whitespace-nowrap">
      {tabs.map((t, i) => (
        <button
          key={t}
          type="button"
          role="tab"
          aria-selected={active === i}
          onClick={() => setActive(i)}
          className={`flex h-full w-[78px] items-center justify-center rounded-[8px] border-[1.5px] transition-colors duration-150 ${ring} ${
            active === i ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]' : 'border-transparent text-[#eff0f0] hover:bg-white/[0.06]'
          }`}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

function Pagination() {
  const count = 5
  const [page, setPage] = useState(1)
  const start = Math.min(Math.max(page - 1, 1), count - 2)
  const pages = [start, start + 1, start + 2]
  const box = `grid size-[44px] place-items-center rounded-[12px] border-[1.5px] transition-colors duration-150 ${ring}`
  const num = 'font-inter-semi font-semibold text-[18px] leading-[normal] text-[#eff0f0]'
  return (
    <nav aria-label="Pages" className="flex items-center gap-[7px]">
      <button type="button" aria-label="Previous page" disabled={page === 1} onClick={() => setPage((p) => p - 1)} className={`${box} border-[rgba(181,195,205,0.32)] bg-canvas hover:border-[rgba(181,195,205,0.6)] disabled:opacity-40`}>
        <Glyph src={icons.previewChevronLeft} slot={22} width={8.217} height={14.633} />
      </button>
      {pages.map((p) => (
        <button
          key={p}
          type="button"
          aria-current={p === page ? 'page' : undefined}
          onClick={() => setPage(p)}
          className={`${box} ${num} ${p === page ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_30%,transparent)]' : 'border-transparent hover:bg-white/[0.06]'}`}
        >
          {p}
        </button>
      ))}
      <button type="button" aria-label="Next page" disabled={page === count} onClick={() => setPage((p) => p + 1)} className={`${box} border-[rgba(181,195,205,0.32)] bg-canvas hover:border-[rgba(181,195,205,0.6)] disabled:opacity-40`}>
        <Glyph src={icons.previewChevronRight} slot={22} width={8.217} height={14.633} />
      </button>
    </nav>
  )
}

function Breadcrumbs() {
  const items = ['Home', 'Section', 'Page']
  const [current, setCurrent] = useState(2)
  return (
    <nav aria-label="Breadcrumb" className="flex items-center gap-[10px] font-inter text-[18px] leading-[normal] text-[#b2bec8]">
      {items.slice(0, current + 1).map((item, i) => {
        const last = i === current
        return (
          <span key={item} className="flex items-center gap-[10px]">
            {last ? (
              <span aria-current="page" className="text-[#eff0f0]">
                {i === 0 ? <Glyph src={icons.previewHome} slot={22} width={20.133} height={19.217} /> : item}
              </span>
            ) : (
              <button type="button" onClick={() => setCurrent(i)} className={`rounded-[4px] transition-colors hover:text-[#6bc9d6] hover:underline ${ring}`} aria-label={i === 0 ? 'Home' : undefined}>
                {i === 0 ? <Glyph src={icons.previewHome} slot={22} width={20.133} height={19.217} /> : item}
              </button>
            )}
            {!last ? <span aria-hidden>/</span> : null}
          </span>
        )
      })}
      {current < 2 ? (
        <button type="button" onClick={() => setCurrent(2)} className="ml-[6px] rounded-[6px] px-[6px] text-[13px] text-[#6bc9d6] hover:underline">
          Reset
        </button>
      ) : null}
    </nav>
  )
}

/* Overlays: a trigger opens a working mock of the overlay. */

const smallBtn = `rounded-[6px] px-[10px] py-[4px] font-inter-semi text-[11px] leading-[normal] font-semibold ${press} ${ring}`

function OverlayPlayground({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const trigger = { modal: 'Open modal', drawer: 'Open drawer', popover: 'Show popover', 'alert-dialog': 'Delete item' }[slug] ?? 'Open'
  const critical = slug === 'alert-dialog'

  if (!open)
    return (
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`${label} ${press} ${ring} rounded-[12px] border-[1.5px] px-[22px] py-[10px] text-[14px] ${
          critical ? 'border-[#ff5580] text-[#ff8eab] hover:bg-[rgba(255,85,128,0.12)]' : 'border-[var(--accent)] text-[#eff0f0] hover:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)]'
        }`}
      >
        {trigger}
      </button>
    )

  if (slug === 'drawer')
    return (
      <div className="relative h-[140px] w-[260px] overflow-hidden rounded-[10px] border border-[#576772] bg-[#1b2a33]">
        <button type="button" aria-label="Close drawer" onClick={close} className="absolute inset-0 bg-black/20" />
        <div role="dialog" aria-label="Drawer" className="animate-fade-up absolute inset-y-0 right-0 flex w-[130px] flex-col border-l border-[#576772] bg-[#2a3944] p-[12px] shadow-[-8px_0_12px_rgba(0,0,0,0.3)]">
          <p className="font-inter-semi text-[12px] font-semibold text-[#eff0f0]">Details</p>
          <p className="pt-[4px] font-inter text-[10px] text-[#b2bec8]">Edit the item without leaving the list.</p>
          <div className="mt-auto flex justify-end">
            <button type="button" onClick={close} className={`${smallBtn} bg-[var(--accent)] text-[var(--on-accent)]`}>
              Save
            </button>
          </div>
        </div>
      </div>
    )

  if (slug === 'popover')
    return (
      <div className="flex flex-col items-center gap-[10px]">
        <div role="dialog" aria-label="Popover" className="animate-fade-up relative w-[190px] rounded-[10px] border border-[#576772] bg-[#2a3944] p-[12px] drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]">
          <p className="font-inter-semi text-[12px] font-semibold text-[#eff0f0]">Last edited</p>
          <p className="pt-[3px] font-inter text-[11px] text-[#b2bec8]">2 hours ago by Ola N.</p>
          <span aria-hidden className="absolute -bottom-[6px] left-1/2 size-[10px] -translate-x-1/2 rotate-45 border-r border-b border-[#576772] bg-[#2a3944]" />
        </div>
        <button type="button" onClick={close} className={`${smallBtn} border border-[#72818a] text-[#eff0f0] hover:bg-white/[0.06]`}>
          Hide popover
        </button>
      </div>
    )

  return (
    <div role={critical ? 'alertdialog' : 'dialog'} aria-label={critical ? 'Delete item?' : 'Modal'} className="animate-fade-up w-[230px] rounded-[10px] border border-[#576772] bg-[#2a3944] p-[14px] drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]">
      <p className="font-inter-semi text-[13px] font-semibold text-[#eff0f0]">{critical ? 'Delete item?' : 'New project'}</p>
      <p className="pt-[4px] font-inter text-[11px] text-[#b2bec8]">{critical ? 'This cannot be undone.' : 'Give the project a name to get started.'}</p>
      <div className="flex justify-end gap-[6px] pt-[14px]">
        <button type="button" onClick={close} className={`${smallBtn} border border-[#72818a] text-[#eff0f0] hover:bg-white/[0.06]`}>
          Cancel
        </button>
        <button type="button" onClick={close} className={`${smallBtn} ${critical ? 'bg-[#ff5580] text-[#2a0a14]' : 'bg-[var(--accent)] text-[var(--on-accent)]'}`}>
          {critical ? 'Delete' : 'Create'}
        </button>
      </div>
    </div>
  )
}

export function ComponentPlayground({ slug }: { slug: string }) {
  if (librarySlugs.has(slug)) return <LibraryPlayground slug={slug} />
  if (unifySlugs.has(slug)) return <UnifyPlayground slug={slug} />
  switch (slug) {
    case 'primary-button':
      return <PrimaryButton />
    case 'secondary-button':
      return <SecondaryButton />
    case 'ghost-button':
      return <GhostButton />
    case 'text-button':
      return <TextButton />
    case 'options':
      return <Options />
    case 'search-field':
      return <SearchField />
    case 'text-field':
      return <TextField />
    case 'dropdown':
      return <Dropdown />
    case 'toggle':
      return <Toggle />
    case 'tabs':
      return <Tabs />
    case 'pagination':
      return <Pagination />
    case 'breadcrumbs':
      return <Breadcrumbs />
    default:
      return <OverlayPlayground slug={slug} />
  }
}
