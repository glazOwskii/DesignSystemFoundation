import { useEffect, useState } from 'react'
import { ChevronDown, MessageSquarePlus } from 'lucide-react'
import { PageSearch, matchesQuery } from '../components/PageSearch'
import { OutlineButton, Page, PageHeader, PrimaryButton } from '../components/ui'
import { decisions, type Decision, type DecisionStatus } from '../data/decisions'
import { href } from '../lib/router'

const statusStyle: Record<DecisionStatus, string> = {
  Decided: 'bg-[rgba(42,223,177,0.14)] text-[#7ff0cf] ring-[rgba(42,223,177,0.3)]',
  Proposed: 'bg-[rgba(245,185,74,0.14)] text-[#f5c46a] ring-[rgba(245,185,74,0.3)]',
  Open: 'bg-[rgba(107,201,214,0.14)] text-[#8fdde4] ring-[rgba(107,201,214,0.3)]',
}

function StatusPill({ status }: { status: DecisionStatus }) {
  return <span className={`ds-caption-strong inline-flex rounded-full px-[9px] py-[2px] ring-1 ${statusStyle[status]}`}>{status}</span>
}

function DecisionCard({ d, open, onToggle }: { d: Decision; open: boolean; onToggle: () => void }) {
  return (
    <article id={d.id} className="scroll-mt-[20px] overflow-hidden rounded-[12px] border border-white/[0.07] bg-card">
      <h2>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={`${d.id}-body`}
          onClick={onToggle}
          className={`flex w-full items-start gap-[14px] px-[20px] py-[15px] text-left transition-colors duration-[120ms] hover:bg-white/[0.03] ${open ? 'border-b border-white/[0.07]' : ''}`}
        >
          <span className="ds-code-sm mt-[3px] shrink-0 text-ink-3">{d.id}</span>
          <span className="min-w-0 flex-1">
            <span className="ds-title block text-ink">{d.title}</span>
            <span className="ds-body block pt-[2px] text-[#9eabb3]">{d.question}</span>
          </span>
          <span className="flex shrink-0 items-center gap-[12px] pt-[2px]">
            <StatusPill status={d.status} />
            <ChevronDown aria-hidden size={17} strokeWidth={1.7} className={`text-ink-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
      </h2>
      {open ? (
        <div id={`${d.id}-body`} className="grid gap-px bg-white/[0.06] md:grid-cols-[minmax(0,1fr)_260px]">
          <div className="grid gap-[16px] bg-[#3f4e59] p-[20px]">
            <section>
              <h3 className="ds-overline text-eyebrow">Context</h3>
              <p className="ds-body pt-[4px] text-ink-2">{d.context}</p>
            </section>
            {d.options?.length ? (
              <section>
                <h3 className="ds-overline text-eyebrow">Options considered</h3>
                <ol className="grid gap-[4px] pt-[6px]">
                  {d.options.map((o, i) => (
                    <li key={o} className="ds-body flex gap-[8px] text-ink-2">
                      <span className="ds-code-sm pt-[2px] text-ink-3">{String.fromCharCode(65 + i)}</span>
                      {o}
                    </li>
                  ))}
                </ol>
              </section>
            ) : null}
            {d.outcome ? (
              <section className="rounded-[10px] border border-[#2f5560] bg-[#18313a] p-[14px]">
                <h3 className="ds-overline text-eyebrow">{d.status === 'Decided' ? 'Decision' : 'Current proposal'}</h3>
                <p className="ds-body pt-[4px] text-ink">{d.outcome}</p>
              </section>
            ) : (
              <section className="rounded-[10px] border border-dashed border-white/20 p-[14px]">
                <h3 className="ds-overline text-eyebrow">No proposal yet</h3>
                <p className="ds-body pt-[4px] text-ink-2">This question is open. Add your view to help the teams decide.</p>
              </section>
            )}
            {d.consequences?.length ? (
              <section>
                <h3 className="ds-overline text-eyebrow">What changes</h3>
                <ul className="grid gap-[4px] pt-[6px]">
                  {d.consequences.map((c) => (
                    <li key={c} className="ds-body flex gap-[8px] text-ink-2">
                      <span aria-hidden className="mt-[8px] size-[5px] shrink-0 rounded-full bg-[#6bc9d6]" />
                      {c}
                    </li>
                  ))}
                </ul>
              </section>
            ) : null}
          </div>
          <aside className="grid content-start gap-[16px] bg-[#3f4e59] p-[20px]">
            <dl className="grid gap-[8px]">
              <div>
                <dt className="ds-caption text-ink-3">Owner</dt>
                <dd className="ds-label text-ink">{d.owner}</dd>
              </div>
              <div>
                <dt className="ds-caption text-ink-3">Last updated</dt>
                <dd className="ds-label text-ink">{d.date}</dd>
              </div>
            </dl>
            <div>
              <p className="ds-caption text-ink-3">Related</p>
              <ul className="flex flex-wrap gap-[6px] pt-[6px]">
                {d.links.map((l) => {
                  const [path, qs] = l.path.split('?')
                  return (
                    <li key={l.label}>
                      <a
                        href={href(path, qs ? Object.fromEntries(new URLSearchParams(qs)) : undefined)}
                        className="ds-caption-strong inline-flex rounded-full border border-white/15 bg-white/[0.04] px-[10px] py-[4px] text-ink-2 transition-colors hover:border-[rgba(57,215,231,0.5)] hover:text-ink"
                      >
                        {l.label}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
            <OutlineButton href={href('/contribute', { type: 'Decision feedback', component: `${d.id} ${d.title}` })}>
              {d.status === 'Decided' ? 'Comment on decision' : 'Add your view'}
            </OutlineButton>
          </aside>
        </div>
      ) : null}
    </article>
  )
}

export function Decisions({ focus }: { focus?: string | null }) {
  const [filter, setFilter] = useState<'All' | DecisionStatus>('All')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState<Set<string>>(() => new Set(focus ? [focus] : decisions.filter((d) => d.status !== 'Decided').map((d) => d.id)))
  useEffect(() => {
    if (!focus) return
    setOpen((prev) => new Set(prev).add(focus))
    window.requestAnimationFrame(() => document.getElementById(focus)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
  }, [focus])
  const counts = { All: decisions.length, Decided: 0, Proposed: 0, Open: 0 } as Record<'All' | DecisionStatus, number>
  decisions.forEach((d) => counts[d.status]++)
  const visible = decisions.filter((d) => (filter === 'All' || d.status === filter) && matchesQuery(query, d.id, d.title, d.question, d.context, d.outcome))

  return (
    <Page>
      <PageHeader
        eyebrow="Unifying Saga and Mimir"
        title="Decision log"
        description="The questions raised when comparing Saga and Mimir, and what we decided. Check here before changing a shared pattern."
        pill={`${counts.Decided} decided · ${counts.Proposed + counts.Open} open`}
      />

      <div className="flex flex-wrap items-center gap-[12px] pt-[23px]">
        <div role="radiogroup" aria-label="Status" className="flex rounded-[8px] bg-white/[0.05] p-[3px]">
          {(['All', 'Open', 'Proposed', 'Decided'] as const).map((f) => (
            <button
              key={f}
              type="button"
              role="radio"
              aria-checked={filter === f}
              onClick={() => setFilter(f)}
              className={`ds-caption-strong rounded-[6px] px-[11px] py-[4px] transition-colors ${filter === f ? 'bg-selected text-selected-ink' : 'text-ink-3 hover:text-ink'}`}
            >
              {f} <span className="font-inter font-normal opacity-70">{counts[f]}</span>
            </button>
          ))}
        </div>
        <PageSearch
          className="ml-auto sm:w-[300px]"
          value={query}
          onChange={setQuery}
          label="Search decisions"
          placeholder="Search decisions"
        />
        <PrimaryButton href={href('/contribute', { type: 'Decision feedback', component: 'New question' })}>
          <MessageSquarePlus size={15} strokeWidth={1.8} /> Raise a question
        </PrimaryButton>
      </div>

      <div className="grid gap-[12px] pt-[16px]">
        {visible.map((d) => (
          <DecisionCard
            key={d.id}
            d={d}
            open={open.has(d.id) || query.trim() !== ''}
            onToggle={() =>
              setOpen((prev) => {
                const next = new Set(prev)
                if (next.has(d.id)) next.delete(d.id)
                else next.add(d.id)
                return next
              })
            }
          />
        ))}
        {visible.length === 0 ? (
          <div className="rounded-[12px] border border-dashed border-white/15 p-[32px] text-center">
            <p className="ds-body text-ink-2">No decisions match.</p>
          </div>
        ) : null}
      </div>
    </Page>
  )
}
