import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Search, X } from 'lucide-react'

/**
 * Right-aligned search toggle that filters only the current page.
 * Collapsed it is an icon button; expanded it becomes a field.
 */
export function PageSearch({
  value,
  onChange,
  label,
  placeholder,
  status,
  className = '',
}: {
  value: string
  onChange: (v: string) => void
  /** Accessible name, e.g. "Search colors". */
  label: string
  placeholder: string
  /** Shown on the left while searching, e.g. "4 matching tokens". */
  status?: ReactNode
  className?: string
}) {
  const [open, setOpen] = useState(value !== '')
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => {
    if (open) inputRef.current?.focus()
  }, [open])

  const close = () => {
    onChange('')
    setOpen(false)
  }

  return (
    <div className={`flex min-h-[36px] items-center justify-end gap-[12px] ${className}`}>
      {open && value.trim() && status ? <p className="ds-caption mr-auto text-ink-3" aria-live="polite">{status}</p> : null}
      {open ? (
        <label className="animate-fade-up flex h-[36px] w-full max-w-[300px] items-center gap-[8px] rounded-[10px] border border-[#3f4d57] bg-white/[0.02] px-[11px] transition-colors duration-[120ms] focus-within:border-[rgba(57,215,231,0.6)]">
          <Search aria-hidden size={15} strokeWidth={1.8} className="shrink-0 text-ink-3" />
          <input
            ref={inputRef}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Escape') close()
            }}
            onBlur={() => {
              if (!value.trim()) setOpen(false)
            }}
            aria-label={label}
            placeholder={placeholder}
            className="h-full min-w-0 flex-1 bg-transparent font-inter text-[13px] text-ink outline-none placeholder:text-[#8e9da6]"
          />
          <button
            type="button"
            onClick={close}
            aria-label="Close search"
            className="grid size-[22px] shrink-0 place-items-center rounded-[6px] text-ink-3 transition-colors duration-[120ms] hover:bg-white/10 hover:text-ink"
          >
            <X size={14} strokeWidth={1.8} />
          </button>
        </label>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={label}
          title={label}
          className="grid size-[36px] place-items-center rounded-[10px] border border-[#3f4d57] text-ink-2 transition-colors duration-[120ms] hover:border-[rgba(57,215,231,0.5)] hover:bg-white/[0.04] hover:text-ink"
        >
          <Search size={16} strokeWidth={1.8} />
        </button>
      )}
    </div>
  )
}

/** Case-insensitive match of a query against any of the given fields. */
export function matchesQuery(query: string, ...fields: (string | undefined)[]) {
  const term = query.trim().toLowerCase()
  if (!term) return true
  return fields.some((f) => f?.toLowerCase().includes(term))
}
