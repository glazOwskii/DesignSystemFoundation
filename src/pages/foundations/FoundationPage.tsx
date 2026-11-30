import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronDown } from 'lucide-react'
import { PageSearch, matchesQuery } from '../../components/PageSearch'
import { IconLibrary } from './IconLibrary'
import { LegacyColorMap } from './LegacyColorMap'
import { RequestCallout } from './RequestCallout'
import { cssVar, foundations, isOtherProduct, tokenCount, type Foundation, type Scope, type Token, type TokenGroup } from '../../data/foundations'
import { href } from '../../lib/router'
import { useCopy } from '../../lib/useCopy'
import { Breadcrumbs, CopyButton, Page, PageHeader } from '../../components/ui'
import { TokenVisual, parseType } from './previews'

const ROW_GROUPS = new Set([
  'typography/scale',
  'spacing/scale',
  'spacing/semantic',
  'spacing/density',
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
  const [query, setQuery] = useState('')
  const [rulesOpen, setRulesOpen] = useState(true)
  const [collapsed, setCollapsed] = useState<Set<string>>(() => new Set())
  const searching = query.trim() !== ''
  const groups = foundation.groups
    .map((g) => ({ group: g, tokens: g.tokens.filter((t) => matchesQuery(query, t.name, t.token, t.value, t.description)) }))
    .filter((g) => g.tokens.length)
  const matchCount = groups.reduce((n, g) => n + g.tokens.length, 0)
  const allCollapsed = foundation.groups.every((g) => collapsed.has(g.id))

  const toggleGroup = (id: string) =>
    setCollapsed((prev) => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  const openGroup = (id: string) =>
    setCollapsed((prev) => {
      if (!prev.has(id)) return prev
      const next = new Set(prev)
      next.delete(id)
      return next
    })

  const index = foundations.indexOf(foundation)
  const prev = foundations[index - 1]
  const next = foundations[index + 1]

  useEffect(() => {
    if (!section) return
    openGroup(section)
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

      {/* Rules */}
      <section aria-label="Rules of thumb" className="pt-[23px]">
        <div className="overflow-hidden rounded-[12px] border border-[#2f5560] bg-[#18313a]">
          <button
            type="button"
            aria-expanded={rulesOpen}
            aria-controls="foundation-rules"
            onClick={() => setRulesOpen((v) => !v)}
            className="flex w-full flex-wrap items-center gap-x-[14px] gap-y-[8px] px-[17px] py-[12px] text-left transition-colors duration-[120ms] hover:bg-white/[0.03]"
          >
            <span className="mr-auto">
              <span className="ds-overline block text-eyebrow">Rules of thumb</span>
              <span className="ds-label block pt-[1px] text-ink">How to use {foundation.name.toLowerCase()}</span>
            </span>
            {!rulesOpen && foundation.rules.length > 4 ? (
              <span className="ds-caption rounded-full border border-white/10 bg-white/[0.03] px-[10px] py-[3px] text-ink-2">{foundation.rules.length} rules</span>
            ) : !rulesOpen ? (
              <span className="flex flex-wrap gap-[6px]">
                {foundation.rules.map((r) => (
                  <span key={r.title} className="ds-caption rounded-full border border-white/10 bg-white/[0.03] px-[10px] py-[3px] text-ink-2">
                    {r.title}
                  </span>
                ))}
              </span>
            ) : null}
            <ChevronDown aria-hidden size={17} strokeWidth={1.7} className={`shrink-0 text-ink-3 transition-transform duration-200 ${rulesOpen ? 'rotate-180' : ''}`} />
          </button>
          {rulesOpen ? (
            <div
              id="foundation-rules"
              className={`grid gap-px border-t border-white/[0.06] bg-white/[0.06] ${foundation.rules.length % 3 === 0 ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}
            >
              {foundation.rules.map((r) => (
                <div key={r.title} className="flex gap-[11px] bg-[#18313a] p-[17px]">
                  <CheckCircle2 aria-hidden size={17} strokeWidth={1.7} className="mt-[1px] shrink-0 text-[#60d5df]" />
                  <div>
                    <p className="ds-label text-ink">{r.title}</p>
                    <p className="ds-body pt-[2px] text-[#9fb0b7]">{r.text}</p>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>
      </section>

      {/* Page search + fold all */}
      <div className="flex items-center gap-[12px] pt-[20px]">
        {!searching ? (
          <button
            type="button"
            onClick={() => setCollapsed(allCollapsed ? new Set() : new Set(foundation.groups.map((g) => g.id)))}
            className="ds-caption-strong mr-auto rounded-[6px] px-[2px] text-ink-3 transition-colors duration-[120ms] hover:text-ink"
          >
            {allCollapsed ? 'Expand all' : 'Collapse all'}
          </button>
        ) : null}
        <PageSearch
          className="flex-1"
          value={query}
          onChange={setQuery}
          label={`Search ${foundation.name.toLowerCase()}`}
          placeholder={`Search ${foundation.name.toLowerCase()} tokens`}
          status={`${matchCount} matching token${matchCount === 1 ? '' : 's'}`}
        />
      </div>

      {/* Groups */}
      <div className="grid gap-[20px] pt-[12px]">
        {groups.length === 0 ? (
          <div className="rounded-[12px] border border-dashed border-white/15 p-[32px] text-center">
            <p className="ds-body text-ink-2">No {foundation.name.toLowerCase()} tokens match “{query.trim()}”.</p>
            <a href={href('/contribute', { type: 'New token or foundation', missing: query.trim() })} className="ds-caption-strong inline-block pt-[6px] text-link hover:underline">
              Request a new token →
            </a>
          </div>
        ) : null}
        {groups.map(({ group: g, tokens }) => (
          <GroupPanel
            key={g.id}
            foundation={foundation}
            group={g}
            tokens={tokens}
            open={searching || !collapsed.has(g.id)}
            onToggle={() => toggleGroup(g.id)}
            rows={ROW_GROUPS.has(`${foundation.slug}/${g.id}`)}
            copied={copied}
            copy={copy}
            product={product}
          />
        ))}
      </div>

      {foundation.slug === 'colors' && !searching ? <LegacyColorMap /> : null}
      {foundation.slug === 'iconography' && !searching ? <IconLibrary /> : null}

      <RequestCallout />

      {/* Prev / next */}
      <nav aria-label="Foundation pagination" className="grid gap-[14px] pt-[32px] sm:grid-cols-2">
        {prev ? (
          <a
            href={href(`/foundations/${prev.slug}`)}
            className="card-glow group flex items-center gap-[14px] rounded-[12px] bg-none bg-[#34434e] p-[18px]"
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
            className="card-glow group flex items-center justify-end gap-[14px] rounded-[12px] bg-none bg-[#34434e] p-[18px] text-right"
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
  tokens: visibleTokens,
  open,
  onToggle,
  rows,
  copied,
  copy,
  product,
}: {
  foundation: Foundation
  group: TokenGroup
  tokens: Token[]
  open: boolean
  onToggle: () => void
  rows: boolean
  copied: string | null
  copy: (key: string, text: string) => void
  product: Scope
}) {
  // Tokens for the selected product come first; the other product's tokens stay visible but dimmed.
  const rank = (t: Token) => (!t.scope || t.scope === 'Shared' ? 1 : t.scope === product ? 0 : 2)
  const tokens = [...visibleTokens].sort((a, b) => rank(a) - rank(b))
  return (
    <section
      id={`group-${group.id}`}
      aria-labelledby={`group-${group.id}-title`}
      className="scroll-mt-[20px] overflow-hidden rounded-[12px] border border-white/[0.07] bg-card"
    >
      <h2 id={`group-${group.id}-title`}>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`group-${group.id}-body`}
          onClick={onToggle}
          className={`flex w-full items-center justify-between gap-4 px-[20px] py-[16px] text-left transition-colors duration-[120ms] hover:bg-white/[0.03] ${open ? 'border-b border-white/[0.07]' : ''}`}
        >
          <span>
            <span className="ds-title block text-ink">{group.name}</span>
            <span className="ds-body block pt-[2px] text-[#9eabb3]">{group.description}</span>
          </span>
          <span className="flex shrink-0 items-center gap-[12px]">
            <span className="ds-caption text-ink-3">
              {visibleTokens.length === group.tokens.length ? `${group.tokens.length} tokens` : `${visibleTokens.length} of ${group.tokens.length} tokens`}
            </span>
            <ChevronDown aria-hidden size={17} strokeWidth={1.7} className={`text-ink-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
      </h2>

      {!open ? null : rows ? (
        <ul id={`group-${group.id}-body`}>
          {tokens.map((t) => (
            <TokenRow key={t.slug} foundation={foundation} group={group} token={t} copied={copied} copy={copy} product={product} />
          ))}
        </ul>
      ) : (
        <ul
          id={`group-${group.id}-body`}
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
