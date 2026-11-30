import { useState } from 'react'
import { Check, ChevronRight, Info, X } from 'lucide-react'
import { Breadcrumbs, CopyButton, Page, PageHeader, PrimaryButton } from '../../components/ui'
import { componentApi, componentPath, components, type ComponentCategory, type ComponentEntry, type ProductName } from '../../data/components'
import { href } from '../../lib/router'
import { useCopy } from '../../lib/useCopy'
import { AccentSwitch, DensitySwitch, StatusBadge, accentOptions, accentVars, defaultAccent, densityScale, type AccentScope, type Density } from './parts'
import { ComponentPlayground } from './playground'
import { stageZoom } from './previews'

const panel = 'overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel'

export function ComponentPage({ component, category, product }: { component: ComponentEntry; category: ComponentCategory; product: ProductName }) {
  const api = componentApi[component.slug]
  const { copied, copy } = useCopy()
  const [tab, setTab] = useState<'react' | 'html'>('react')
  const [accent, setAccent] = useState<AccentScope>(() => defaultAccent(component, product))
  const [density, setDensity] = useState<Density>('Comfortable')
  const snippet = tab === 'react' ? api.react : api.html
  const siblings = components.filter((c) => c.category === component.category)
  const available = component.products.includes(product)

  const specs: { label: string; value: string; copy?: boolean }[] = [
    { label: 'Component', value: `<${api.component} />`, copy: true },
    { label: 'Import', value: `import { ${api.component} } from '@tandem/ui'`, copy: true },
    ...api.props.map((p) => ({ label: p.name, value: p.values })),
    { label: 'Status', value: component.status },
    { label: 'Available in', value: component.products.join(' + ') },
  ]

  return (
    <Page>
      <Breadcrumbs
        items={[
          { label: 'Components', href: href('/components') },
          { label: category.label, href: href(`/components/${category.slug}`) },
          { label: component.name },
        ]}
      />
      <PageHeader eyebrow={`Components · ${category.label}`} title={component.name} description={component.summary} pill={component.status} />

      {!available ? (
        <div role="note" className="mt-[20px] flex flex-wrap items-center gap-x-[12px] gap-y-[6px] rounded-[10px] border border-[#4a3a63] bg-[#2a2338] px-[16px] py-[12px]">
          <Info aria-hidden size={16} strokeWidth={1.7} className="shrink-0 text-[#d9c2ff]" />
          <p className="ds-body flex-1 text-[#e6dbff]">
            This component is only available in {component.products.join(' and ')}. You are building for {product}.
          </p>
          <a
            href={href('/contribute', { type: 'Missing variant', component: component.name, missing: `${product} variant` })}
            className="ds-caption-strong rounded-full border border-[#6b5a8a] px-[12px] py-[5px] text-[#e6dbff] transition-colors hover:bg-white/5"
          >
            Request a {product} variant
          </a>
        </div>
      ) : null}

      <div className="grid items-start gap-[16px] pt-[20px] lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="grid min-w-0 gap-[16px]">
          {/* Preview */}
          <section
            aria-label="Preview"
            className="relative grid min-h-[260px] place-items-center rounded-[12px] border border-white/10 bg-[#10232c] px-[32px] pt-[56px] pb-[40px]"
            style={{
              ...accentVars(accent),
              backgroundImage:
                'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
              backgroundSize: '21px 21px',
            }}
          >
            <div className="absolute top-[14px] left-[16px]">
              <StatusBadge status={component.status} />
            </div>
            <div className="absolute top-[12px] right-[14px] flex items-center gap-[10px]">
              <p className="ds-caption hidden text-ink-3 xl:block">Try it out</p>
              <DensitySwitch value={density} onChange={setDensity} />
              <AccentSwitch options={accentOptions(component)} value={accent} onChange={setAccent} />
            </div>
            <div style={{ zoom: stageZoom(component.slug) * densityScale(density) }}>
              <ComponentPlayground key={component.slug} slug={component.slug} />
            </div>
          </section>

          {/* Product variations */}
          <section aria-labelledby="variants-title" className={panel}>
            <div className="border-b border-white/[0.07] px-[20px] py-[14px]">
              <h2 id="variants-title" className="ds-title text-ink">
                Product variations
              </h2>
              <p className="ds-body pt-[2px] text-[#9eabb3]">
                {component.variants?.length
                  ? 'Same component and API in both products. Only the accent and these details differ.'
                  : component.products.length > 1
                    ? 'Identical in Saga and Mimir apart from the product accent.'
                    : `Only used in ${component.products[0]}.`}
              </p>
            </div>
            <ul className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
              {(['Saga', 'Mimir'] as const).map((p) => {
                const used = component.products.includes(p)
                const note = component.variants?.find((v) => v.product === p)?.text
                return (
                  <li key={p} className={`bg-panel p-[18px] ${p === product ? 'ring-1 ring-inset ring-[rgba(57,215,231,0.3)]' : ''}`}>
                    <p className="ds-label flex items-center gap-[8px] text-ink">
                      <span className="size-[9px] rounded-full" style={{ backgroundColor: p === 'Saga' ? '#1479E8' : '#42ADC1' }} />
                      {p}
                      {p === product ? <span className="ds-caption text-ink-3">· your product</span> : null}
                    </p>
                    <p className={`ds-body pt-[6px] ${used ? 'text-ink-2' : 'text-ink-3'}`}>
                      {used ? (note ?? `Uses ${p === 'Saga' ? 'accent.saga.blue' : 'accent.mimir'} for selected and primary states.`) : `Not used in ${p}.`}
                    </p>
                    {used ? (
                      <button type="button" onClick={() => setAccent(p)} className="ds-caption-strong pt-[8px] text-link hover:underline">
                        Preview with {p} accent
                      </button>
                    ) : null}
                  </li>
                )
              })}
            </ul>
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
                {(['react', 'html'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className={`ds-caption-strong rounded-[6px] px-[11px] py-[3px] transition-colors ${tab === t ? 'bg-selected text-selected-ink' : 'text-ink-3 hover:text-ink'}`}
                  >
                    {t === 'react' ? 'React' : 'HTML'}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative bg-field">
              <pre className="ds-code overflow-x-auto px-[20px] py-[17px] pr-[52px] text-[#cfe9ec]">
                <code>{snippet}</code>
              </pre>
              <CopyButton className="absolute top-[11px] right-[11px]" label="code snippet" copied={copied === `code-${tab}`} onCopy={() => copy(`code-${tab}`, snippet)} />
            </div>
          </section>

          {/* Tokens */}
          <section aria-labelledby="tokens-title" className={panel}>
            <div className="border-b border-white/[0.07] px-[20px] py-[14px]">
              <h2 id="tokens-title" className="ds-title text-ink">
                Design tokens
              </h2>
              <p className="ds-body pt-[2px] text-[#9eabb3]">The foundation tokens this component is built from.</p>
            </div>
            <ul className="flex flex-wrap gap-[8px] p-[20px]">
              {api.tokens.map((t) => (
                <li key={t}>
                  <button
                    type="button"
                    onClick={() => copy(`token-${t}`, t)}
                    title="Copy token name"
                    className="ds-code-sm inline-flex items-center gap-[6px] rounded-[6px] bg-tag px-[9px] py-[4px] text-tag-ink transition-colors hover:bg-[#2e4652]"
                  >
                    {t}
                    {copied === `token-${t}` ? <Check size={12} strokeWidth={2} className="text-positive" /> : null}
                  </button>
                </li>
              ))}
            </ul>
          </section>

          {/* Usage */}
          <section aria-labelledby="usage-title" className={panel}>
            <div className="border-b border-white/[0.07] px-[20px] py-[14px]">
              <h2 id="usage-title" className="ds-title text-ink">
                Usage
              </h2>
              <p className="ds-body pt-[2px] text-[#9eabb3]">{component.usage}</p>
            </div>
            <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
              <div className="bg-panel p-[20px]">
                <p className="ds-caption-strong flex items-center gap-[7px] text-[#7ff0cf]">
                  <Check size={15} strokeWidth={2} /> Use when
                </p>
                <ul className="grid gap-[7px] pt-[11px]">
                  {component.useWhen.map((u) => (
                    <li key={u} className="ds-body flex gap-[8px] text-ink-2">
                      <span aria-hidden className="mt-[8px] size-[5px] shrink-0 rounded-full bg-positive" />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-panel p-[20px]">
                <p className="ds-caption-strong flex items-center gap-[7px] text-[#ff8eab]">
                  <X size={15} strokeWidth={2} /> Avoid
                </p>
                <ul className="grid gap-[7px] pt-[11px]">
                  {api.avoid.map((u) => (
                    <li key={u} className="ds-body flex gap-[8px] text-ink-2">
                      <span aria-hidden className="mt-[8px] size-[5px] shrink-0 rounded-full bg-[#ff5580]" />
                      {u}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>
        </div>

        {/* Aside */}
        <aside className="grid gap-[16px] lg:sticky lg:top-[21px]">
          <nav aria-labelledby="siblings-title" className={panel}>
            <p id="siblings-title" className="ds-caption flex h-[49px] items-center border-b border-white/[0.07] px-[15px] tracking-[0.06em] text-[#8999a2] uppercase">
              In {category.label}
            </p>
            <ul>
              {siblings.map((c) => {
                const active = c.slug === component.slug
                return (
                  <li key={c.slug} className="border-b border-white/[0.06] last:border-b-0">
                    <a
                      href={href(componentPath(c))}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-[11px] px-[14px] py-[11px] transition-colors ${active ? 'bg-selected' : 'hover:bg-white/[0.04]'}`}
                    >
                      <span className="min-w-0 flex-1">
                        <span className={`ds-label block truncate ${active ? 'text-selected-ink' : 'text-[#e9edef]'}`}>{c.name}</span>
                        <span className="ds-caption block truncate text-[#8c9ba4]">{c.description}</span>
                      </span>
                      <ChevronRight size={16} strokeWidth={1.7} className={active ? 'text-selected-ink' : 'text-[#e9edef]'} />
                    </a>
                  </li>
                )
              })}
            </ul>
          </nav>

          <div className="rounded-[12px] border border-[#2f5560] bg-[#18313a] p-[20px]">
            <p className="ds-overline text-eyebrow">Need a variation?</p>
            <h2 className="ds-title pt-[8px] text-ink">Request a change</h2>
            <p className="ds-body pt-[4px] text-[#9fb0b7]">Describe the case this component does not cover. Your request goes straight to the design team.</p>
            <div className="pt-[16px]">
              <PrimaryButton href={href('/contribute', { component: component.name, type: 'Missing variant' })}>Request a change</PrimaryButton>
            </div>
            <a
              href={href('/contribute', { component: component.name, type: 'Report an inconsistency' })}
              className="ds-caption-strong mt-[12px] inline-block text-link hover:underline"
            >
              Looks different in Saga and Mimir? Report it →
            </a>
          </div>
        </aside>
      </div>
    </Page>
  )
}
