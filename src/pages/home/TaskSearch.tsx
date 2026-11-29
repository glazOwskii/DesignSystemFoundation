import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, CornerDownLeft, Lightbulb, X } from 'lucide-react'
import { Icon } from '../../components/Icon'
import { icons } from '../../lib/asset'
import { href, navigate } from '../../lib/router'
import { kindIcon, searchTasks, suggestedTasks, type SearchResult } from '../../lib/search'

function go(r: SearchResult) {
  const [path, qs] = r.path.split('?')
  navigate(path, qs ? Object.fromEntries(new URLSearchParams(qs)) : undefined)
}

export function TaskSearch() {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const match = useMemo(() => searchTasks(query), [query])
  const hasQuery = query.trim().length > 0

  // On the homepage this replaces the header search, so it owns ⌘K.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        inputRef.current?.select()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const pick = (value: string) => {
    setQuery(value)
    setActive(0)
    inputRef.current?.focus()
  }

  return (
    <div className="flex min-w-0 flex-col">
      <p className="ds-overline text-[#77dce4]">Find what you need</p>
      <h2 className="ds-h3 pt-[4px] text-ink">What do you need to build?</h2>
      <p className="ds-body pt-[4px] text-[#b8c8cd]">Describe the task in your own words, or start from a common one.</p>

      <div className="mt-[16px] flex h-[52px] items-center gap-[12px] rounded-[10px] border border-white/15 bg-[rgba(7,27,36,0.55)] px-[16px] transition-colors duration-[120ms] focus-within:border-[rgba(57,215,231,0.7)] focus-within:bg-[rgba(7,27,36,0.7)]">
        <Icon src={icons.searchLarge} width={20} />
        <input
          ref={inputRef}
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setActive(0)
          }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') {
              e.preventDefault()
              setActive((i) => Math.min(i + 1, match.results.length - 1))
            } else if (e.key === 'ArrowUp') {
              e.preventDefault()
              setActive((i) => Math.max(i - 1, 0))
            } else if (e.key === 'Enter' && match.results[active]) {
              go(match.results[active])
            } else if (e.key === 'Escape') {
              setQuery('')
            }
          }}
          aria-label="Describe what you need to build"
          aria-controls="task-results"
          placeholder="e.g. confirm before deleting a project"
          className="ds-body-lg h-full min-w-0 flex-1 bg-transparent text-ink outline-none placeholder:text-[#7f969e]"
        />
        {hasQuery ? (
          <button
            type="button"
            onClick={() => pick('')}
            aria-label="Clear search"
            className="grid size-[28px] place-items-center rounded-[6px] text-[#8ea4ab] hover:bg-white/10 hover:text-ink"
          >
            <X size={16} strokeWidth={1.7} />
          </button>
        ) : (
          <kbd className="ds-caption rounded-[5px] border border-white/15 px-[6px] py-[1px] text-[#8ea4ab]">⌘ K</kbd>
        )}
      </div>

      <div id="task-results" aria-live="polite" className="pt-[14px]">
        {!hasQuery ? (
          <>
            <p className="ds-caption pb-[8px] text-[#8ea4ab]">Common tasks</p>
            <ul className="flex flex-wrap gap-[8px]">
              {suggestedTasks.map((t) => (
                <li key={t.label}>
                  <button
                    type="button"
                    onClick={() => pick(t.label)}
                    className="ds-caption-strong inline-flex rounded-full border border-white/15 bg-[rgba(7,27,36,0.4)] px-[12px] py-[7px] text-ink transition-colors duration-[120ms] hover:border-[rgba(57,215,231,0.5)] hover:text-[#bff4f8]"
                  >
                    {t.label}
                  </button>
                </li>
              ))}
            </ul>
          </>
        ) : match.results.length ? (
          <div className="animate-fade-up overflow-hidden rounded-[10px] border border-white/10 bg-[rgba(7,27,36,0.55)]">
            {match.task ? (
              <p className="ds-caption flex items-start gap-[8px] border-b border-white/[0.08] px-[14px] py-[10px] text-[#b8c8cd]">
                <Lightbulb aria-hidden size={14} strokeWidth={1.7} className="mt-[1px] shrink-0 text-[#f5c46a]" />
                <span>
                  <span className="ds-caption-strong text-ink">Best match · {match.task.label}.</span> {match.task.why}
                </span>
              </p>
            ) : null}
            <ul role="listbox" aria-label="Results">
              {match.results.map((r, i) => {
                const KindIcon = kindIcon[r.kind]
                const selected = i === active
                return (
                  <li key={r.id} role="option" aria-selected={selected}>
                    <a
                      href={href(r.path)}
                      onMouseEnter={() => setActive(i)}
                      className={`group flex items-center gap-[12px] px-[14px] py-[9px] transition-colors duration-[120ms] ${
                        selected ? 'bg-white/[0.07]' : ''
                      }`}
                    >
                      {r.swatch ? (
                        <span aria-hidden className="size-[28px] shrink-0 rounded-[7px] ring-1 ring-white/15" style={{ background: r.swatch }} />
                      ) : (
                        <span className="grid size-[28px] shrink-0 place-items-center rounded-[7px] bg-tile text-[#60d5df]">
                          <KindIcon size={15} strokeWidth={1.7} />
                        </span>
                      )}
                      <span className="min-w-0 flex-1">
                        <span className="ds-label block truncate text-ink">{r.label}</span>
                        <span className="ds-caption block truncate text-[#8ea4ab]">{r.meta}</span>
                      </span>
                      {selected ? (
                        <CornerDownLeft aria-hidden size={14} strokeWidth={1.7} className="text-[#8ea4ab]" />
                      ) : (
                        <ArrowRight aria-hidden size={14} strokeWidth={1.7} className="text-[#5f7680]" />
                      )}
                    </a>
                  </li>
                )
              })}
            </ul>
          </div>
        ) : (
          <div className="animate-fade-up rounded-[10px] border border-dashed border-white/15 px-[14px] py-[12px]">
            <p className="ds-body text-[#b8c8cd]">Nothing in the library matches “{query.trim()}” yet.</p>
            <a
              href={href('/contribute', { type: 'New component', missing: query.trim() })}
              className="ds-caption-strong inline-flex items-center gap-[6px] pt-[6px] text-link hover:underline"
            >
              Ask the design team for it <ArrowRight aria-hidden size={13} strokeWidth={1.7} />
            </a>
          </div>
        )}
      </div>
    </div>
  )
}
