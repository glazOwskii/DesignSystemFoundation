import { useState } from 'react'
import { ArrowRight, ChevronDown } from 'lucide-react'
import { findFoundation, findToken, legacyColors } from '../../data/foundations'
import { href } from '../../lib/router'

/** Table mapping each current Saga/Mimir color to the Tandem token that replaces it. */
export function LegacyColorMap() {
  const [open, setOpen] = useState(true)
  const [filter, setFilter] = useState<'All' | 'Saga' | 'Mimir'>('All')
  const colors = findFoundation('colors')
  const rows = legacyColors.filter((c) => filter === 'All' || c.product === filter)

  return (
    <section id="group-legacy" aria-labelledby="legacy-title" className="mt-[20px] scroll-mt-[20px] overflow-hidden rounded-[12px] border border-white/[0.07] bg-card">
      <h2 id="legacy-title">
        <button
          type="button"
          aria-expanded={open}
          aria-controls="legacy-body"
          onClick={() => setOpen((v) => !v)}
          className={`flex w-full items-center justify-between gap-4 px-[20px] py-[16px] text-left transition-colors duration-[120ms] hover:bg-white/[0.03] ${open ? 'border-b border-white/[0.07]' : ''}`}
        >
          <span>
            <span className="ds-title block text-ink">Legacy color map</span>
            <span className="ds-body block pt-[2px] text-[#9eabb3]">Every color used in Saga and Mimir today, and the Tandem token that replaces it. Use it when migrating screens.</span>
          </span>
          <span className="flex shrink-0 items-center gap-[12px]">
            <span className="ds-caption text-ink-3">{legacyColors.length} colors</span>
            <ChevronDown aria-hidden size={17} strokeWidth={1.7} className={`text-ink-3 transition-transform duration-200 ${open ? 'rotate-180' : ''}`} />
          </span>
        </button>
      </h2>

      {open ? (
        <div id="legacy-body">
          <div className="flex flex-wrap items-center justify-between gap-[10px] px-[20px] pt-[14px]">
            <div role="radiogroup" aria-label="Product" className="flex rounded-[8px] bg-black/15 p-[3px]">
              {(['All', 'Saga', 'Mimir'] as const).map((f) => (
                <button
                  key={f}
                  type="button"
                  role="radio"
                  aria-checked={filter === f}
                  onClick={() => setFilter(f)}
                  className={`ds-caption-strong rounded-[6px] px-[11px] py-[3px] transition-colors ${filter === f ? 'bg-selected text-selected-ink' : 'text-ink-3 hover:text-ink'}`}
                >
                  {f}
                </button>
              ))}
            </div>
            <p className="ds-caption text-ink-3">Legacy values are approximate, sampled from screenshots. Confirm against the product code.</p>
          </div>
          <div className="overflow-x-auto p-[20px] pt-[12px]">
            <table className="w-full min-w-[640px] border-collapse">
              <thead>
                <tr className="ds-caption text-left text-ink-3">
                  <th className="py-[8px] pr-[12px] font-normal">Today</th>
                  <th className="w-[28px]" aria-label="Replaced by" />
                  <th className="py-[8px] pr-[12px] font-normal">Tandem token</th>
                  <th className="py-[8px] font-normal">Note</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((c) => {
                  const found = colors ? findToken(colors, c.replacement) : undefined
                  const t = found?.token
                  return (
                    <tr key={`${c.product}-${c.name}`} className="border-t border-white/[0.07] align-middle">
                      <td className="py-[10px] pr-[12px]">
                        <span className="flex items-center gap-[10px]">
                          <span className="size-[26px] shrink-0 rounded-[6px] ring-1 ring-white/15" style={{ background: c.legacy }} />
                          <span className="min-w-0">
                            <span className="ds-label block text-ink">{c.name}</span>
                            <span className="ds-code-sm block text-ink-3">
                              <span className="font-inter" style={{ color: c.product === 'Saga' ? '#6FA8F0' : '#82C7D3' }}>
                                {c.product}
                              </span>{' '}
                              · ~{c.legacy}
                            </span>
                          </span>
                        </span>
                      </td>
                      <td className="text-ink-3">
                        <ArrowRight aria-hidden size={15} strokeWidth={1.7} />
                      </td>
                      <td className="py-[10px] pr-[12px]">
                        {t ? (
                          <a href={href(`/foundations/colors/${t.slug}`)} className="group flex items-center gap-[10px]">
                            <span className="size-[26px] shrink-0 rounded-[6px] ring-1 ring-white/15" style={{ background: t.value }} />
                            <span className="min-w-0">
                              <span className="ds-label block text-ink group-hover:text-selected-ink">{t.name}</span>
                              <span className="ds-code-sm block text-ink-3">{t.token}</span>
                            </span>
                          </a>
                        ) : (
                          <span className="ds-caption text-ink-3">{c.replacement}</span>
                        )}
                      </td>
                      <td className="ds-caption py-[10px] text-ink-2">{c.note ?? ''}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}
    </section>
  )
}
