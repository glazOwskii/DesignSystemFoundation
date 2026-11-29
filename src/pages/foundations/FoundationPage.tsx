import { useEffect } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2 } from 'lucide-react'
import { cssVar, foundations, isOtherProduct, tokenCount, type Foundation, type Scope, type Token, type TokenGroup } from '../../data/foundations'
import { href } from '../../lib/router'
import { useCopy } from '../../lib/useCopy'
import { Breadcrumbs, CopyButton, Page, PageHeader } from '../../components/ui'
import { TokenVisual, parseType } from './previews'

const ROW_GROUPS = new Set([
  'typography/scale',
  'spacing/scale',
  'spacing/semantic',
  'layout/breakpoints',
  'layout/grid',
  'shape/borders',
  'elevation/layers',
])

export function FoundationPage({
  foundation,
  section,
  product,
}: {
  foundation: Foundation
  section?: string | null
  product: Scope
}) {
  const { copied, copy } = useCopy()
  const index = foundations.indexOf(foundation)
  const prev = foundations[index - 1]
  const next = foundations[index + 1]

  useEffect(() => {
    if (!section) return
    const el = document.getElementById(`group-${section}`)
    if (el) window.requestAnimationFrame(() => el.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [section, foundation.slug])

  return (
    <Page>
      <Breadcrumbs items={[{ label: 'Foundations', href: href('/foundations') }, { label: foundation.name }]} />
      <PageHeader
        eyebrow="Foundations"
        title={foundation.name}
        description={foundation.intro}
        pill={`${tokenCount(foundation)} tokens`}
      />

      <dl className="mt-[17px] flex flex-wrap gap-x-[27px] gap-y-[9px] border-y border-hairline py-[12px]">
        {[
          ['Owner', foundation.owner],
          ['Updated', foundation.updated],
          ['Applies to', 'Saga + Mimir'],
          ['Viewing as', product],
          ['Prefix', '--tdm-'],
        ].map(([k, v]) => (
          <div key={k} className="flex items-center gap-[7px]">
            <dt className="ds-caption text-ink-3">{k}</dt>
            <dd className="ds-label text-ink">{v}</dd>
          </div>
        ))}
      </dl>

      {/* Jump list */}
      <nav aria-label="On this page" className="flex flex-wrap items-center gap-[7px] pt-[17px]">
        <span className="ds-caption pr-[5px] text-ink-3">On this page</span>
        {foundation.groups.map((g) => (
          <a
            key={g.id}
            href={href(`/foundations/${foundation.slug}`, { section: g.id })}
            onClick={(e) => {
              e.preventDefault()
              document.getElementById(`group-${g.id}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
              history.replaceState(null, '', href(`/foundations/${foundation.slug}`, { section: g.id }))
            }}
            className="ds-caption-strong rounded-full border border-white/12 px-[12px] py-[5px] text-ink-2 transition-colors duration-[120ms] hover:border-[rgba(57,215,231,0.5)] hover:text-ink"
          >
            {g.name}
          </a>
        ))}
      </nav>

      {/* Rules */}
      <section aria-label="Rules of thumb" className="pt-[23px]">
        <div className="grid gap-[14px] md:grid-cols-3">
          {foundation.rules.map((r) => (
            <div key={r.title} className="flex gap-[11px] rounded-[12px] border border-[#2f5560] bg-[#18313a] p-[17px]">
              <CheckCircle2 aria-hidden size={17} strokeWidth={1.7} className="mt-[1px] shrink-0 text-[#60d5df]" />
              <div>
                <p className="ds-label text-ink">{r.title}</p>
                <p className="ds-body pt-[2px] text-[#9fb0b7]">{r.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Groups */}
      <div className="grid gap-[20px] pt-[27px]">
        {foundation.groups.map((g) => (
          <GroupPanel
            key={g.id}
            foundation={foundation}
            group={g}
            rows={ROW_GROUPS.has(`${foundation.slug}/${g.id}`)}
            copied={copied}
            copy={copy}
            product={product}
          />
        ))}
      </div>

      {/* Prev / next */}
      <nav aria-label="Foundation pagination" className="grid gap-[14px] pt-[32px] sm:grid-cols-2">
        {prev ? (
          <a
            href={href(`/foundations/${prev.slug}`)}
            className="card-glow group flex items-center gap-[14px] rounded-[12px] p-[18px]"
          >
            <ArrowLeft size={18} strokeWidth={1.7} className="text-[#b8c4ca] transition-transform group-hover:-translate-x-[4px]" />
            <span>
              <span className="ds-caption block text-ink-3">Previous</span>
              <span className="ds-title block text-ink">{prev.name}</span>
            </span>
          </a>
        ) : (
          <span />
        )}
        {next ? (
          <a
            href={href(`/foundations/${next.slug}`)}
            className="card-glow group flex items-center justify-end gap-[14px] rounded-[12px] p-[18px] text-right"
          >
            <span>
              <span className="ds-caption block text-ink-3">Next</span>
              <span className="ds-title block text-ink">{next.name}</span>
            </span>
            <ArrowRight size={18} strokeWidth={1.7} className="text-[#b8c4ca] transition-transform group-hover:translate-x-[4px]" />
          </a>
        ) : null}
      </nav>
    </Page>
  )
}

function GroupPanel({
  foundation,
  group,
  rows,
  copied,
  copy,
  product,
}: {
  foundation: Foundation
  group: TokenGroup
  rows: boolean
  copied: string | null
  copy: (key: string, text: string) => void
  product: Scope
}) {
  // Tokens for the selected product come first; the other product's tokens stay visible but dimmed.
  const rank = (t: Token) => (!t.scope || t.scope === 'Shared' ? 1 : t.scope === product ? 0 : 2)
  const tokens = [...group.tokens].sort((a, b) => rank(a) - rank(b))
  return (
    <section
      id={`group-${group.id}`}
      aria-labelledby={`group-${group.id}-title`}
      className="scroll-mt-[20px] overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel"
    >
      <header className="flex items-end justify-between gap-4 border-b border-white/[0.07] px-[20px] py-[16px]">
        <div>
          <h2 id={`group-${group.id}-title`} className="ds-title text-ink">
            {group.name}
          </h2>
          <p className="ds-body pt-[2px] text-[#9eabb3]">{group.description}</p>
        </div>
        <span className="ds-caption shrink-0 text-ink-3">{group.tokens.length} tokens</span>
      </header>

      {rows ? (
        <ul>
          {tokens.map((t) => (
            <TokenRow key={t.slug} foundation={foundation} group={group} token={t} copied={copied} copy={copy} product={product} />
          ))}
        </ul>
      ) : (
        <ul
          className={`grid gap-[14px] p-[20px] ${
            foundation.kind === 'color' ? 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-5' : 'grid-cols-2 sm:grid-cols-3 lg:grid-cols-4'
          }`}
        >
          {tokens.map((t) => (
            <TokenCard key={t.slug} foundation={foundation} group={group} token={t} copied={copied} copy={copy} product={product} />
          ))}
        </ul>
      )}
    </section>
  )
}

type ItemProps = {
  foundation: Foundation
  group: TokenGroup
  token: Token
  copied: string | null
  copy: (key: string, text: string) => void
  product: Scope
}

const tokenHref = (f: Foundation, t: Token) => href(`/foundations/${f.slug}/${t.slug}`)

export function ScopeTag({ token, product }: { token: Token; product: Scope }) {
  if (!token.scope || token.scope === 'Shared') return null
  if (token.scope === product)
    return (
      <span className="ds-caption-strong inline-flex rounded-[4px] bg-[rgba(0,185,204,0.14)] px-[7px] py-[1px] text-[#8fdde4]">
        {token.scope} only · your product
      </span>
    )
  return (
    <span className="ds-caption inline-flex rounded-[4px] bg-[#3b2f4a] px-[7px] py-[1px] text-[#d9c2ff]">
      {token.scope} only · not used in {product}
    </span>
  )
}

function TokenCard({ foundation, group, token, copied, copy, product }: ItemProps) {
  const key = `${token.slug}-value`
  const isColor = foundation.kind === 'color'
  const dimmed = isOtherProduct(token, product)
  return (
    <li className={`card-glow group flex flex-col overflow-hidden rounded-[10px] ${dimmed ? 'opacity-55 hover:opacity-100 focus-within:opacity-100' : ''}`}>
      <div
        className={
          isColor
            ? ''
            : `flex h-[96px] items-center justify-center bg-black/20 px-[16px] ${foundation.kind === 'motion' ? 'relative z-10' : ''}`
        }
      >
        <TokenVisual kind={foundation.kind} groupId={group.id} token={token} size="card" />
      </div>
      <div className="flex items-start justify-between gap-[6px] p-[12px]">
        <div className="min-w-0">
          <a href={tokenHref(foundation, token)} className="ds-label block truncate text-ink after:absolute after:inset-0 after:content-['']">
            {token.name}
          </a>
          <p className="ds-code-sm truncate pt-[2px] text-ink-3">{token.value}</p>
          <div className="pt-[5px]">
            <ScopeTag token={token} product={product} />
          </div>
        </div>
        <CopyButton
          className="relative z-10 opacity-60 group-hover:opacity-100"
          label={isColor ? 'hex value' : 'value'}
          copied={copied === key}
          onCopy={() => copy(key, token.value)}
        />
      </div>
    </li>
  )
}

function TokenRow({ foundation, group, token, copied, copy }: Omit<ItemProps, 'product'> & { product?: Scope }) {
  const key = `${token.slug}-var`
  const isType = foundation.kind === 'typography'
  const typeMeta = isType ? parseType(token) : null
  return (
    <li className="group relative grid items-center gap-x-[20px] gap-y-[9px] border-b border-white/[0.06] px-[20px] py-[14px] transition-colors duration-[120ms] last:border-b-0 hover:bg-white/[0.03] md:grid-cols-[195px_minmax(0,1fr)_190px_auto]">
      <div className="min-w-0">
        <a href={tokenHref(foundation, token)} className="ds-label text-ink after:absolute after:inset-0 after:content-['']">
          {token.name}
        </a>
        <p className="ds-caption truncate pt-[2px] text-ink-3">{token.description}</p>
      </div>
      <div className="min-w-0 overflow-hidden">
        <TokenVisual kind={foundation.kind} groupId={group.id} token={token} size="row" />
      </div>
      <div className="min-w-0">
        <p className="ds-code text-[#9edfe5]">
          {isType && typeMeta ? `${typeMeta.size}px / ${typeMeta.line}px · ${typeMeta.weight}` : token.value}
        </p>
        <p className="ds-code-sm truncate pt-[2px] text-ink-3">{token.token}</p>
      </div>
      <CopyButton
        className="relative z-10 opacity-60 group-hover:opacity-100"
        label="CSS variable"
        copied={copied === key}
        onCopy={() => copy(key, `var(${cssVar(token.token)})`)}
      />
    </li>
  )
}
