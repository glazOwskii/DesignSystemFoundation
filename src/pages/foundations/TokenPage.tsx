import { useState } from 'react'
import { ArrowRight, Check, ChevronRight, Info, X } from 'lucide-react'
import { cssVar, isOtherProduct, type Foundation, type Scope, type Token, type TokenGroup } from '../../data/foundations'
import { contrast, hslString, rgbString } from '../../lib/color'
import { href } from '../../lib/router'
import { useCopy } from '../../lib/useCopy'
import { Breadcrumbs, CopyButton, Page, PageHeader, PrimaryButton } from '../../components/ui'
import { TokenVisual, parseType } from './previews'

function cssProperty(f: Foundation, g: TokenGroup) {
  switch (f.kind) {
    case 'color':
      return g.id === 'text' ? 'color' : 'background-color'
    case 'typography':
      return g.id === 'families' ? 'font-weight' : 'font'
    case 'spacing':
      return g.id === 'semantic' ? 'padding' : 'gap'
    case 'layout':
      return g.id === 'breakpoints' ? '@media (min-width)' : 'max-width'
    case 'shape':
      return g.id === 'borders' ? 'border-width' : 'border-radius'
    case 'elevation':
      return g.id === 'layers' ? 'z-index' : 'box-shadow'
    case 'icon':
      return g.id === 'stroke' ? 'stroke-width' : 'width'
    case 'motion':
      return g.id === 'easing' ? 'transition-timing-function' : 'transition-duration'
  }
}

function cssSnippet(f: Foundation, g: TokenGroup, t: Token) {
  const v = `var(${cssVar(t.token)})`
  const prop = cssProperty(f, g)
  if (prop === '@media (min-width)') return `/* Breakpoints can't use custom properties in media queries */\n@media (min-width: ${t.value}) {\n  /* ${t.token} */\n}`
  if (f.kind === 'typography' && g.id === 'scale') {
    const { size, line, weight } = parseType(t)
    return `.text-${t.slug} {\n  font: ${v};\n  /* ${weight} ${size}px/${line}px Inter */\n}`
  }
  if (f.kind === 'elevation' && g.id === 'overlay') return `.scrim {
  background: rgba(11, 27, 37, 0.6);
  backdrop-filter: blur(8px);
  /* ${t.token} */
}`
  if (prop === 'width') return `.icon {\n  width: ${v};\n  height: ${v};\n}`
  return `.element {\n  ${prop}: ${v};\n}`
}

function jsSnippet(t: Token) {
  return `import { tokens } from '@tandem/tokens'\n\ntokens.${t.token.replace(/\.(\d+)/g, '[$1]').replace(/-([a-z])/g, (_, c) => c.toUpperCase())}\n// → '${t.value}'`
}

export function TokenPage({
  foundation,
  group,
  token,
  product,
}: {
  foundation: Foundation
  group: TokenGroup
  token: Token
  product: Scope
}) {
  const otherProduct = isOtherProduct(token, product)
  const counterpart = otherProduct ? group.tokens.find((t) => t.scope === product) : undefined
  const { copied, copy } = useCopy()
  const [tab, setTab] = useState<'css' | 'js'>('css')
  const isColor = foundation.kind === 'color'
  const snippet = tab === 'css' ? cssSnippet(foundation, group, token) : jsSnippet(token)

  const specs: { label: string; value: string; copy?: boolean }[] = [
    { label: 'Token', value: token.token, copy: true },
    { label: 'CSS variable', value: `var(${cssVar(token.token)})`, copy: true },
    { label: 'Value', value: token.value, copy: true },
    ...(isColor
      ? [
          { label: 'RGB', value: rgbString(token.value), copy: true },
          { label: 'HSL', value: hslString(token.value), copy: true },
        ]
      : []),
    ...(token.specs ?? []).map((s) => ({ ...s, copy: false })),
    { label: 'Scope', value: token.scope && token.scope !== 'Shared' ? `${token.scope} only` : 'Shared by Saga + Mimir' },
  ]

  return (
    <Page>
      <Breadcrumbs
        items={[
          { label: 'Foundations', href: href('/foundations') },
          { label: foundation.name, href: href(`/foundations/${foundation.slug}`) },
          { label: group.name, href: href(`/foundations/${foundation.slug}`, { section: group.id }) },
          { label: token.name },
        ]}
      />
      <PageHeader
        eyebrow={`${foundation.name} · ${group.name}`}
        title={token.name}
        description={token.description}
        pill={token.scope && token.scope !== 'Shared' ? `${token.scope} only` : 'Shared'}
      />

      {otherProduct ? (
        <div role="note" className="mt-[20px] flex flex-wrap items-center gap-x-[12px] gap-y-[6px] rounded-[10px] border border-[#4a3a63] bg-[#2a2338] px-[16px] py-[12px]">
          <Info aria-hidden size={16} strokeWidth={1.7} className="shrink-0 text-[#d9c2ff]" />
          <p className="ds-body flex-1 text-[#e6dbff]">
            This token is only used in {token.scope}. You are building for {product}.
          </p>
          {counterpart ? (
            <a
              href={href(`/foundations/${foundation.slug}/${counterpart.slug}`)}
              className="ds-caption-strong inline-flex items-center gap-[6px] rounded-full border border-[#6b5a8a] px-[12px] py-[5px] text-[#e6dbff] transition-colors hover:bg-white/5"
            >
              Use {counterpart.name} instead <ArrowRight aria-hidden size={13} strokeWidth={1.7} />
            </a>
          ) : null}
        </div>
      ) : null}

      <div className="grid items-start gap-[16px] pt-[20px] lg:grid-cols-[minmax(0,1fr)_320px]">
        <div className="grid min-w-0 gap-[16px]">
          {/* Preview */}
          <section
            aria-label="Preview"
            className={`overflow-hidden rounded-[12px] border border-white/10 ${
              isColor ? 'bg-[#10232c] p-[17px]' : 'grid min-h-[260px] place-items-center bg-[#10232c] p-[32px]'
            }`}
            style={
              isColor
                ? undefined
                : {
                    backgroundImage:
                      'linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)',
                    backgroundSize: '21px 21px',
                  }
            }
          >
            <div className={isColor ? '' : 'flex w-full max-w-[728px] justify-center'}>
              <TokenVisual kind={foundation.kind} groupId={group.id} token={token} size="hero" />
            </div>
          </section>

          {/* Specs */}
          <section aria-labelledby="specs-title" className="overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel">
            <h2 id="specs-title" className="ds-title border-b border-white/[0.07] px-[20px] py-[14px] text-ink">
              Specifications
            </h2>
            <dl>
              {specs.map((s) => {
                const key = `spec-${s.label}`
                return (
                  <div
                    key={s.label}
                    className="grid grid-cols-[143px_minmax(0,1fr)_auto] items-center gap-[14px] border-b border-white/[0.06] px-[20px] py-[10px] last:border-b-0"
                  >
                    <dt className="ds-caption text-ink-3">{s.label}</dt>
                    <dd className="ds-code truncate text-ink">{s.value}</dd>
                    {s.copy ? (
                      <CopyButton label={s.label} copied={copied === key} onCopy={() => copy(key, s.value)} />
                    ) : (
                      <span className="size-[27px]" />
                    )}
                  </div>
                )
              })}
            </dl>
          </section>

          {/* Code */}
          <section aria-labelledby="code-title" className="overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel">
            <div className="flex items-center justify-between border-b border-white/[0.07] px-[20px] py-[9px]">
              <h2 id="code-title" className="ds-title text-ink">
                Use in code
              </h2>
              <div role="tablist" aria-label="Code format" className="flex rounded-[6px] bg-field p-[3px]">
                {(['css', 'js'] as const).map((t) => (
                  <button
                    key={t}
                    type="button"
                    role="tab"
                    aria-selected={tab === t}
                    onClick={() => setTab(t)}
                    className={`ds-caption-strong rounded-[6px] px-[11px] py-[3px] transition-colors ${
                      tab === t ? 'bg-selected text-selected-ink' : 'text-ink-3 hover:text-ink'
                    }`}
                  >
                    {t === 'css' ? 'CSS' : 'JavaScript'}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative bg-field">
              <pre className="ds-code overflow-x-auto px-[20px] py-[17px] text-[#cfe9ec]">
                <code>{snippet}</code>
              </pre>
              <CopyButton
                className="absolute top-[11px] right-[11px]"
                label="code snippet"
                copied={copied === `code-${tab}`}
                onCopy={() => copy(`code-${tab}`, snippet)}
              />
            </div>
          </section>

          {isColor ? <ContrastPanel group={group} token={token} /> : null}

          {/* Usage */}
          <UsagePanel foundation={foundation} token={token} />
        </div>

        {/* Aside */}
        <aside className="grid gap-[16px] lg:sticky lg:top-[21px]">
          <nav aria-labelledby="siblings-title" className="overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel">
            <p id="siblings-title" className="ds-caption flex h-[49px] items-center border-b border-white/[0.07] px-[15px] tracking-[0.06em] text-[#8999a2] uppercase">
              In {group.name}
            </p>
            <ul>
              {group.tokens.map((t) => {
                const active = t.slug === token.slug
                return (
                  <li key={t.slug} className={`border-b border-white/[0.06] last:border-b-0 ${isOtherProduct(t, product) ? 'opacity-55' : ''}`}>
                    <a
                      href={href(`/foundations/${foundation.slug}/${t.slug}`)}
                      aria-current={active ? 'page' : undefined}
                      className={`flex items-center gap-[11px] px-[14px] py-[11px] transition-colors ${
                        active ? 'bg-selected' : 'hover:bg-white/[0.04]'
                      }`}
                    >
                      {isColor ? (
                        <span className="size-[27px] shrink-0 rounded-[6px] ring-1 ring-white/15" style={{ background: t.value }} />
                      ) : (
                        <span className="ds-code-sm grid h-[27px] min-w-[27px] shrink-0 place-items-center rounded-[6px] bg-[#243b46] px-[5px] text-[#60d5df]">
                          {t.value.length > 6 ? '··' : t.value.replace('px', '')}
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className={`ds-label block truncate ${active ? 'text-selected-ink' : 'text-[#e9edef]'}`}>{t.name}</span>
                        <span className="ds-code-sm block truncate text-[#8c9ba4]">{t.token}</span>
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
            <p className="ds-body pt-[4px] text-[#9fb0b7]">
              Describe the case this token does not cover. Your request goes straight to the design team.
            </p>
            <div className="pt-[16px]">
              <PrimaryButton
                href={href('/contribute', {
                  component: token.token,
                  type: 'Change to existing token',
                  needed: token.scope && token.scope !== 'Shared' ? token.scope : 'Shared',
                })}
              >
                Request a change
              </PrimaryButton>
            </div>
          </div>
        </aside>
      </div>
    </Page>
  )
}

const SURFACES = [
  { name: 'Sidebar', value: '#0B1B25' },
  { name: 'Canvas', value: '#1F2A34' },
  { name: 'Raised', value: '#34434E' },
  { name: 'Card', value: '#465560' },
]
const TEXTS = [
  { name: 'Primary text', value: '#EFF2F4' },
  { name: 'Secondary text', value: '#AEB9C0' },
  { name: 'Muted text', value: '#8E9DA6' },
  { name: 'On action', value: '#061B24' },
]

function Rating({ ratio }: { ratio: number }) {
  const level = ratio >= 7 ? 'AAA' : ratio >= 4.5 ? 'AA' : ratio >= 3 ? 'AA Large' : 'Fail'
  const pass = level !== 'Fail'
  return (
    <span
      className={`ds-caption inline-flex items-center gap-[5px] rounded-full px-[9px] py-[2px] ${
        pass ? 'bg-[#246c67] text-[#c9f8eb]' : 'bg-[#5a2533] text-[#ffc2d1]'
      }`}
    >
      {pass ? <Check size={11} strokeWidth={2.2} /> : <X size={11} strokeWidth={2.2} />}
      {level}
    </span>
  )
}

function ContrastPanel({ group, token }: { group: TokenGroup; token: Token }) {
  const asBackground = group.id === 'surfaces' || group.id === 'accent' || group.id === 'brand'
  const pairs = (asBackground ? TEXTS : SURFACES).filter((p) => p.value.toLowerCase() !== token.value.toLowerCase())
  return (
    <section aria-labelledby="contrast-title" className="overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel">
      <div className="border-b border-white/[0.07] px-[20px] py-[14px]">
        <h2 id="contrast-title" className="ds-title text-ink">
          Contrast
        </h2>
        <p className="ds-body pt-[2px] text-[#9eabb3]">
          {asBackground ? 'Text colors placed on this color.' : 'This color placed on our surfaces.'} WCAG 2.2 · AA requires 4.5:1 for body text and 3:1 for large text and UI.
        </p>
      </div>
      <ul className="grid sm:grid-cols-2">
        {pairs.map((p) => {
          const bg = asBackground ? token.value : p.value
          const fg = asBackground ? p.value : token.value
          const ratio = contrast(bg, fg)
          return (
            <li key={p.name} className="flex items-center gap-[14px] border-b border-white/[0.06] px-[20px] py-[12px] sm:odd:border-r sm:odd:border-r-white/[0.06]">
              <span
                className="grid h-[38px] w-[57px] shrink-0 place-items-center rounded-[6px] font-inter-semi text-[16px] font-semibold ring-1 ring-white/10"
                style={{ background: bg, color: fg }}
              >
                Aa
              </span>
              <span className="min-w-0 flex-1">
                <span className="ds-label block text-ink">{asBackground ? p.name : `On ${p.name.toLowerCase()}`}</span>
                <span className="ds-code-sm block text-ink-3">{ratio.toFixed(2)}:1</span>
              </span>
              <Rating ratio={ratio} />
            </li>
          )
        })}
      </ul>
    </section>
  )
}

function UsagePanel({ foundation, token }: { foundation: Foundation; token: Token }) {
  const hasUsage = (token.use?.length ?? 0) + (token.avoid?.length ?? 0) > 0
  return (
    <section aria-labelledby="usage-title" className="overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel">
      <h2 id="usage-title" className="ds-title border-b border-white/[0.07] px-[20px] py-[14px] text-ink">
        Usage
      </h2>
      {hasUsage ? (
        <div className="grid gap-px bg-white/[0.06] sm:grid-cols-2">
          <div className="bg-panel p-[20px]">
            <p className="ds-caption-strong flex items-center gap-[7px] text-[#7ff0cf]">
              <Check size={15} strokeWidth={2} /> Use for
            </p>
            <ul className="grid gap-[7px] pt-[11px]">
              {(token.use ?? ['Any case described above']).map((u) => (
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
              {(token.avoid ?? ['Hard-coding the raw value instead of the token']).map((u) => (
                <li key={u} className="ds-body flex gap-[8px] text-ink-2">
                  <span aria-hidden className="mt-[8px] size-[5px] shrink-0 rounded-full bg-[#ff5580]" />
                  {u}
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <div className="p-[20px]">
          <p className="ds-caption flex items-center gap-[7px] text-ink-3">
            <Info size={14} strokeWidth={1.7} /> These {foundation.name.toLowerCase()} rules apply to every token in this foundation.
          </p>
          <ul className="grid gap-[11px] pt-[11px] sm:grid-cols-2">
            {foundation.rules.map((r) => (
              <li key={r.title}>
                <p className="ds-label text-ink">{r.title}</p>
                <p className="ds-body pt-[2px] text-[#9fb0b7]">{r.text}</p>
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  )
}

