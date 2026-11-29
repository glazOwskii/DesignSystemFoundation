import { ArrowRight, ChevronDown, MessageSquarePlus } from 'lucide-react'
import { foundations, principles, tokenCount } from '../../data/foundations'
import { href } from '../../lib/router'
import { OutlineButton, Page, PageHeader, PrimaryButton, SectionHeading } from '../../components/ui'
import { FoundationThumb } from './previews'
import { foundationIcon } from './foundationIcons'

export function FoundationsOverview() {
  const total = foundations.reduce((n, f) => n + tokenCount(f), 0)

  return (
    <Page>
      <PageHeader
        eyebrow="Design foundations"
        title="The rules behind every screen"
        description="Colors, type, spacing and the principles that keep Saga and Mimir consistent. Start here before you design or build something new."
        pill={`${foundations.length} foundations · ${total} tokens`}
      />

      {/* Principles */}
      <section aria-labelledby="principles-title" className="pt-[20px]">
        <details className="group overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel">
          <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-[16px] gap-y-[10px] px-[18px] py-[14px] marker:content-none">
            <div className="mr-auto min-w-[150px]">
              <p className="ds-overline text-eyebrow">Design principles</p>
              <h2 id="principles-title" className="ds-title pt-[2px] text-ink">
                Four rules we design by
              </h2>
            </div>
            <ul className="flex flex-wrap gap-[6px]" aria-label="Principle titles">
              {principles.map((p, i) => (
                <li key={p.title} className="ds-caption inline-flex items-center gap-[6px] rounded-full border border-white/10 bg-white/[0.03] px-[10px] py-[4px] text-ink-2">
                  <span className="font-mono text-[10px] text-[#63d9e3]">{String(i + 1).padStart(2, '0')}</span>
                  {p.title}
                </li>
              ))}
            </ul>
            <ChevronDown
              aria-hidden
              size={17}
              strokeWidth={1.7}
              className="ml-auto shrink-0 text-ink-3 transition-transform duration-[200ms] group-open:rotate-180"
            />
          </summary>
          <ol className="grid border-t border-white/[0.07] sm:grid-cols-2">
            {principles.map((p, i) => (
              <li key={p.title} className="flex gap-[12px] border-b border-white/[0.06] p-[16px] sm:odd:border-r sm:odd:border-r-white/[0.06]">
                <span className="font-mono text-[11px] leading-[20px] text-[#63d9e3]">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="ds-label text-ink">{p.title}</h3>
                  <p className="ds-body pt-[2px] text-[#aeb9c0]">{p.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </details>
      </section>

      {/* Foundations list */}
      <section aria-labelledby="browse-title" className="pt-[27px]">
        <SectionHeading
          id="browse-title"
          title="Browse foundations"
          description="Pick a foundation to see its tokens, values and usage rules."
          aside={<span className="ds-caption text-ink-3">Shared by Saga + Mimir</span>}
        />

        <ul className="grid gap-[11px] pt-[11px]">
          {foundations.map((f) => {
            const FIcon = foundationIcon[f.kind]
            return (
              <li key={f.slug}>
                <a
                  href={href(`/foundations/${f.slug}`)}
                  className="card-glow group grid items-center gap-x-[16px] gap-y-[14px] rounded-[12px] p-[18px] md:grid-cols-[minmax(0,1fr)_260px_auto]"
                >
                  <div className="flex min-w-0 items-start gap-[12px]">
                    <span className="grid size-[40px] shrink-0 place-items-center rounded-[8px] bg-[rgba(0,185,204,0.1)] text-[#54d3de] ring-1 ring-[rgba(97,211,221,0.18)] transition-colors duration-[200ms] group-hover:bg-[rgba(0,185,204,0.18)]">
                      <FIcon size={20} strokeWidth={1.7} />
                    </span>
                    <div className="min-w-0">
                      <h3 className="ds-title text-ink">{f.name}</h3>
                      <p className="ds-body max-w-[560px] pt-[4px] text-[#afbbc1]">{f.summary}</p>
                      <p className="ds-caption flex flex-wrap items-center gap-x-[9px] pt-[10px] text-ink-3">
                        <span className="ds-caption-strong rounded-[4px] bg-tag px-[8px] py-[1px] text-tag-ink">
                          {tokenCount(f)} tokens
                        </span>
                        <span>Owner · {f.owner}</span>
                        <span aria-hidden>·</span>
                        <span>Updated {f.updated}</span>
                      </p>
                    </div>
                  </div>

                  <div className="hidden h-[56px] items-center rounded-[8px] bg-white/[0.03] px-[16px] ring-1 ring-white/[0.06] md:flex">
                    <FoundationThumb foundation={f} />
                  </div>

                  <ArrowRight
                    aria-hidden
                    size={18}
                    strokeWidth={1.7}
                    className="hidden text-[#b8c4ca] transition-transform duration-[200ms] group-hover:translate-x-[4px] group-hover:text-ink md:block"
                  />
                </a>
              </li>
            )
          })}
        </ul>
      </section>

      {/* Request callout */}
      <section className="pt-[25px]">
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-white/[0.07] bg-panel p-[20px]">
          <div className="flex items-start gap-[12px]">
            <span className="grid size-[40px] shrink-0 place-items-center rounded-[8px] bg-[#18343e] text-[#63d9e3]">
              <MessageSquarePlus size={18} strokeWidth={1.7} />
            </span>
            <div>
              <p className="ds-overline text-eyebrow">Missing something?</p>
              <h2 className="ds-title pt-[7px] text-ink">Ask before you invent a value</h2>
              <p className="ds-body max-w-[560px] pt-[4px] text-[#98a7af]">
                If no token fits your case, send a request. The designer reviews it within three days and adds it to the system for both products.
              </p>
            </div>
          </div>
          <div className="flex gap-[10px]">
            <OutlineButton href={href('/components')}>Browse components</OutlineButton>
            <PrimaryButton href={href('/contribute', { type: 'New token or foundation' })}>Request a foundation</PrimaryButton>
          </div>
        </div>
      </section>
    </Page>
  )
}
