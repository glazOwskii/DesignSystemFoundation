import { useEffect, useRef, useState } from 'react'
import { Check, ChevronRight, X } from 'lucide-react'
import { Breadcrumbs, CopyButton, Page, PageHeader, PrimaryButton } from '../../components/ui'
import { libraryIcons, type LibraryIcon } from '../../data/icons'
import type { Scope } from '../../data/foundations'
import { href } from '../../lib/router'
import { useCopy } from '../../lib/useCopy'
import { ICON_SIZES, SizeSwitch, TintSwitch, tintColor, type IconTint } from './IconLibrary'
import { iconGlyphs, kebab } from './iconGlyphs'

const panel = 'overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel'

export function IconPage({ icon, product }: { icon: LibraryIcon; product: Scope }) {
  const Glyph = iconGlyphs[icon.lucide]
  const { copied, copy } = useCopy()
  const [size, setSize] = useState<number>(24)
  const [tint, setTint] = useState<IconTint>(product === 'Mimir' ? 'Mimir' : product === 'Saga' ? 'Saga' : 'Text')
  const [tab, setTab] = useState<'react' | 'svg'>('react')
  const [svg, setSvg] = useState('')
  const svgRef = useRef<HTMLSpanElement>(null)
  const siblings = libraryIcons.filter((x) => x.category === icon.category)

  // Read a hidden rendered SVG so the snippet always matches the real icon and size.
  useEffect(() => {
    const el = svgRef.current?.querySelector('svg')
    if (!el) return
    const clone = el.cloneNode(true) as SVGElement
    clone.removeAttribute('class')
    clone.setAttribute('stroke', 'currentColor')
    const markup = clone.outerHTML.replace(/><\/(path|circle|rect|line|polyline|polygon|ellipse)>/g, ' />')
    setSvg(markup.replace(/></g, '>\n  <').replace(/\n  <\/svg>/, '\n</svg>'))
  }, [icon.slug, size])

  const react = `import { ${icon.lucide} } from 'lucide-react'\n\n<${icon.lucide} size={${size}} strokeWidth={1.7} aria-hidden />`
  const snippet = tab === 'react' ? react : svg
  const specs: { label: string; value: string; copy?: boolean }[] = [
    { label: 'Token', value: icon.token, copy: true },
    { label: 'Lucide name', value: `${icon.lucide} · ${kebab(icon.lucide)}`, copy: false },
    { label: 'Import', value: `import { ${icon.lucide} } from 'lucide-react'`, copy: true },
    { label: 'Category', value: icon.category },
    { label: 'Stroke', value: '1.7px (icon.stroke)' },
    { label: 'Default size', value: '16px (icon.size.md)' },
  ]

  return (
    <Page>
      <Breadcrumbs
        items={[
          { label: 'Foundations', href: href('/foundations') },
          { label: 'Iconography', href: href('/foundations/iconography') },
          { label: 'Icon library', href: href('/foundations/iconography', { section: 'library' }) },
          { label: icon.name },
        ]}
      />
      <PageHeader eyebrow={`Icon library · ${icon.category}`} title={icon.name} description={icon.meaning} pill={icon.differed ? 'Unified' : 'Shared'} />

      <div className="grid items-start gap-[16px] pt-[20px] lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="grid min-w-0 gap-[16px]">
          {/* Preview */}
          <section
            aria-label="Preview"
            className="relative grid min-h-[230px] place-items-center rounded-[12px] border border-white/10 bg-[#10232c] px-[24px] pt-[56px] pb-[28px]"
            style={{
              backgroundImage: 'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '21px 21px',
            }}
          >
            <div className="absolute top-[12px] right-[14px] flex flex-wrap items-center gap-[8px]">
              <SizeSwitch value={size} onChange={setSize} />
              <TintSwitch value={tint} onChange={setTint} />
            </div>
            <span ref={svgRef} aria-hidden className="hidden">
              <Glyph size={size} strokeWidth={1.7} />
            </span>
            <span style={{ color: tintColor[tint] }} className="grid size-[96px] place-items-center rounded-[16px] bg-white/[0.04] ring-1 ring-white/10">
              <Glyph aria-hidden size={size * 2.5} strokeWidth={1.7} />
            </span>
            <div className="flex items-end gap-[28px] pt-[24px]">
              {ICON_SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSize(s)}
                  className={`flex flex-col items-center gap-[6px] rounded-[8px] px-[8px] py-[6px] transition-colors ${s === size ? 'bg-white/[0.08]' : 'hover:bg-white/[0.04]'}`}
                  style={{ color: tintColor[tint] }}
                >
                  <Glyph aria-hidden size={s} strokeWidth={1.7} />
                  <span className="ds-code-sm text-ink-3">{s}px</span>
                </button>
              ))}
            </div>
          </section>

          {/* Specs */}
          <section aria-labelledby="specs-title" className={panel}>
            <h2 id="specs-title" className="ds-title border-b border-white/[0.07] px-[20px] py-[14px] text-ink">
              Specifications
            </h2>
            <dl>
              {specs.map((s) => {
                const key = `spec-${s.label}`
                return (
                  <div key={s.label} className="grid grid-cols-[143px_minmax(0,1fr)_auto] items-center gap-[14px] border-b border-white/[0.06] px-[20px] py-[10px] last:border-b-0">
                    <dt className="ds-caption text-ink-3">{s.label}</dt>
                    <dd className="ds-code truncate text-ink">{s.value}</dd>
                    {s.copy ? <CopyButton label={s.label} copied={copied === key} onCopy={() => copy(key, s.value)} /> : <span className="size-[27px]" />}
                  </div>
                )
              })}
            </dl>
          </section>

          {/* Code */}
          <section aria-labelledby="code-title" className={panel}>
            <div className="flex items-center justify-between border-b border-white/[0.07] px-[20px] py-[9px]">
              <h2 id="code-title" className="ds-title text-ink">
                Use in code
              </h2>
              <div role="tablist" aria-label="Code format" className="flex rounded-[6px] bg-field p-[3px]">
                {(['react', 'svg'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className={`ds-caption-strong rounded-[6px] px-[11px] py-[3px] transition-colors ${tab === t ? 'bg-selected text-selected-ink' : 'text-ink-3 hover:text-ink'}`}
                  >
                    {t === 'react' ? 'React' : 'SVG'}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative bg-field">
              <pre className="ds-code max-h-[260px] overflow-auto px-[20px] py-[17px] pr-[52px] text-[#cfe9ec]">
                <code>{snippet}</code>
              </pre>
              <CopyButton className="absolute top-[11px] right-[11px]" label="code snippet" copied={copied === `code-${tab}`} onCopy={() => copy(`code-${tab}`, snippet)} />
            </div>
          </section>

          {/* Usage */}
          <section aria-labelledby="usage-title" className={panel}>
            <h2 id="usage-title" className="ds-title border-b border-white/[0.07] px-[20px] py-[14px] text-ink">
              Usage
            </h2>
            <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
              <div className="bg-panel p-[20px]">
                <p className="ds-caption-strong flex items-center gap-[7px] text-[#7ff0cf]">
                  <Check size={15} strokeWidth={2} /> Means
                </p>
                <p className="ds-body pt-[10px] text-ink-2">{icon.meaning}</p>
              </div>
              <div className="bg-panel p-[20px]">
                <p className="ds-caption-strong flex items-center gap-[7px] text-[#ff8eab]">
                  <X size={15} strokeWidth={2} /> Avoid
                </p>
                <ul className="grid gap-[7px] pt-[10px]">
                  {(icon.avoid ?? ['Using it for a different meaning', 'Recoloring it outside text or status colors']).map((a) => (
                    <li key={a} className="ds-body flex gap-[8px] text-ink-2">
                      <span aria-hidden className="mt-[8px] size-[5px] shrink-0 rounded-full bg-[#ff5580]" />
                      {a}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          {/* Product usage */}
          <section aria-labelledby="products-title" className={panel}>
            <div className="border-b border-white/[0.07] px-[20px] py-[14px]">
              <h2 id="products-title" className="ds-title text-ink">
                In Saga and Mimir
              </h2>
              <p className="ds-body pt-[2px] text-[#9eabb3]">
                {icon.differed ? 'This icon differed between the products before. Both now use the icon above.' : 'Same icon and meaning in both products.'}
              </p>
            </div>
            <ul className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
              {(['Saga', 'Mimir'] as const).map((p) => (
                <li key={p} className={`bg-panel p-[18px] ${p === product ? 'ring-1 ring-inset ring-[rgba(57,215,231,0.3)]' : ''}`}>
                  <p className="ds-label flex items-center gap-[8px] text-ink">
                    <span className="size-[9px] rounded-full" style={{ backgroundColor: tintColor[p] }} />
                    {p}
                    {p === product ? <span className="ds-caption text-ink-3">· your product</span> : null}
                  </p>
                  <p className="ds-body pt-[6px] text-ink-2">{(p === 'Saga' ? icon.saga : icon.mimir) ?? 'Uses the shared icon.'}</p>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* Aside */}
        <aside className="grid gap-[16px] lg:sticky lg:top-[21px]">
          <nav aria-labelledby="siblings-title" className={panel}>
            <p id="siblings-title" className="ds-caption flex h-[49px] items-center border-b border-white/[0.07] px-[15px] tracking-[0.06em] text-[#8999a2] uppercase">
              {icon.category}
            </p>
            <ul className="max-h-[420px] overflow-y-auto">
              {siblings.map((s) => {
                const G = iconGlyphs[s.lucide]
                const active = s.slug === icon.slug
                return (
                  <li key={s.slug} className="border-b border-white/[0.06] last:border-b-0">
                    <a
                      href={href(`/foundations/iconography/icons/${s.slug}`)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-[11px] px-[14px] py-[9px] transition-colors ${active ? 'bg-selected' : 'hover:bg-white/[0.04]'}`}
                    >
                      <span className={`grid size-[27px] shrink-0 place-items-center rounded-[6px] bg-[#243b46] ${active ? 'text-selected-ink' : 'text-[#e9edef]'}`}>
                        <G aria-hidden size={15} strokeWidth={1.7} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className={`ds-label block truncate ${active ? 'text-selected-ink' : 'text-[#e9edef]'}`}>{s.name}</span>
                        <span className="ds-code-sm block truncate text-[#8c9ba4]">{s.token}</span>
                      </span>
                      <ChevronRight size={15} strokeWidth={1.7} className={active ? 'text-selected-ink' : 'text-[#e9edef]'} />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="rounded-[12px] border border-[#2f5560] bg-[#18313a] p-[20px]">
            <p className="ds-overline text-eyebrow">Need another icon?</p>
            <h2 className="ds-title pt-[8px] text-ink">Request an icon</h2>
            <p className="ds-body pt-[4px] text-[#9fb0b7]">Describe the meaning you need. Core UI checks if an approved icon already covers it before adding a new one.</p>
            <div className="pt-[16px]">
              <PrimaryButton href={href('/contribute', { type: 'New icon', component: icon.name })}>Request an icon</PrimaryButton>
            </div>
          </div>
        </aside>
      </div>
    </Page>
  )
}
