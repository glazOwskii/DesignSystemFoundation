import { useEffect, useMemo, useRef, useState } from 'react'
import { Menu } from 'lucide-react'
import { Icon } from '../Icon'
import { icons } from '../../lib/asset'
import { href, navigate } from '../../lib/router'
import { kindIcon, search, type SearchResult } from '../../lib/search'

type Result = SearchResult

export function Header({ onOpenMenu, showSearch = true }: { onOpenMenu: () => void; showSearch?: boolean }) {
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const results = useMemo(() => search(query), [query])

  useEffect(() => {
    if (!showSearch) return
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        inputRef.current?.focus()
        setOpen(true)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [showSearch])

  const go = (r: Result) => {
    const [path, qs] = r.path.split('?')
    navigate(path, qs ? Object.fromEntries(new URLSearchParams(qs)) : undefined)
    setQuery('')
    setOpen(false)
    inputRef.current?.blur()
  }

  return (
    <div className="px-[18.286px]">
      <header className="flex h-[67.048px] items-center gap-[12.19px] border-b-[0.871px] border-hairline">
        <button
          type="button"
          onClick={onOpenMenu}
          aria-label="Open navigation"
          className="grid size-[33.088px] shrink-0 place-items-center rounded-[7.837px] text-nav hover:bg-white/5 lg:hidden"
        >
          <Menu size={18.286} strokeWidth={1.7} />
        </button>

        {showSearch ? (
        <div className="relative min-w-0 flex-1 xl:max-w-[640px]">
          <div className="flex h-[40px] items-center rounded-[12px] border border-[#3f4d57] bg-white/[0.02] px-[14px] focus-within:border-[#73808a]">
            <Icon src={icons.search} width={20} />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => {
                setQuery(e.target.value)
                setActive(0)
                setOpen(true)
              }}
              onFocus={() => setOpen(true)}
              onBlur={() => window.setTimeout(() => setOpen(false), 120)}
              onKeyDown={(e) => {
                if (e.key === 'ArrowDown') {
                  e.preventDefault()
                  setActive((i) => Math.min(i + 1, results.length - 1))
                } else if (e.key === 'ArrowUp') {
                  e.preventDefault()
                  setActive((i) => Math.max(i - 1, 0))
                } else if (e.key === 'Enter' && results[active]) {
                  go(results[active])
                } else if (e.key === 'Escape') {
                  setOpen(false)
                  inputRef.current?.blur()
                }
              }}
              role="combobox"
              aria-expanded={open && results.length > 0}
              aria-controls="global-search-results"
              aria-label="Search Tandem"
              placeholder="Search for components, keywords or use cases..."
              className="h-full min-w-0 flex-1 bg-transparent px-[12px] font-inter text-[14px] text-ink outline-none placeholder:text-[#aab4bc]"
            />
            <kbd className="ds-caption hidden rounded-[6px] border border-white/12 px-[6px] text-[#8e9da6] sm:inline">⌘ K</kbd>
          </div>

          {open && query.trim() ? (
            <div
              id="global-search-results"
              role="listbox"
              className="animate-fade-up absolute top-[calc(100%+8px)] right-0 left-0 z-[1000] overflow-hidden rounded-[12px] border border-white/10 bg-[#1b2730] py-[6px] shadow-[0_8px_24px_rgba(0,0,0,0.32)]"
            >
              {results.length === 0 ? (
                <div className="px-[16px] py-[14px]">
                  <p className="ds-body text-ink-2">No results for “{query.trim()}”.</p>
                  <a
                    href={href('/contribute', { type: 'New token or foundation', missing: query.trim() })}
                    className="ds-caption pt-[5px] text-link hover:underline"
                  >
                    Request it from the design team →
                  </a>
                </div>
              ) : (
                results.map((r, i) => {
                  const KindIcon = kindIcon[r.kind]
                  return (
                    <button
                      key={r.id}
                      type="button"
                      role="option"
                      aria-selected={i === active}
                      onMouseEnter={() => setActive(i)}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => go(r)}
                      className={`flex w-full items-center gap-[11px] px-[16px] py-[9px] text-left ${
                        i === active ? 'bg-white/6' : ''
                      }`}
                    >
                      <span className="grid size-[27px] shrink-0 place-items-center rounded-[6px] bg-tile text-[#60d5df]">
                        <KindIcon size={14} strokeWidth={1.7} />
                      </span>
                      <span className="min-w-0">
                        <span className="ds-label block text-ink">{r.label}</span>
                        <span className="ds-caption block truncate text-ink-3">{r.meta}</span>
                      </span>
                    </button>
                  )
                })
              )}
            </div>
          ) : null}
        </div>
        ) : null}
        <div className={`flex-1 ${showSearch ? 'hidden xl:block' : ''}`} />

        <button
          type="button"
          className="hidden h-[33.088px] shrink-0 items-center gap-[6.966px] rounded-[7.837px] border-[0.871px] border-[rgba(0,185,204,0.45)] px-[11.32px] text-[#5fb3bd] transition-colors duration-[120ms] hover:border-[rgba(57,215,231,0.75)] hover:bg-[rgba(0,185,204,0.06)] hover:text-[#8fdde4] sm:flex"
        >
          <Icon src={icons.importFigma} width={15.673} tint="currentColor" />
          <span className="font-inter-semi text-[10.449px] leading-[15.673px] font-semibold whitespace-nowrap">Import from Figma</span>
          <span className="pl-[10.449px] font-inter-semi text-[10.449px] leading-[15.673px] font-semibold">⌄</span>
        </button>
        <button
          type="button"
          aria-label="Notifications"
          className="grid h-[33.088px] w-[27.864px] shrink-0 place-items-center rounded-[4.354px] hover:bg-white/5"
        >
          <Icon src={icons.bell} width={15.673} />
        </button>
        <div className="hidden h-[26.122px] w-[0.871px] shrink-0 bg-[#46535c] sm:block" />
        <button
          type="button"
          aria-label="Toggle theme"
          className="grid h-[33.088px] w-[27.864px] shrink-0 place-items-center rounded-[4.354px] hover:bg-white/5"
        >
          <Icon src={icons.theme} width={18.286} />
        </button>
      </header>
    </div>
  )
}
