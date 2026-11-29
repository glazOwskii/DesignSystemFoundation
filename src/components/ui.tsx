import type { ReactNode } from 'react'
import { Check, ChevronRight, Copy } from 'lucide-react'

export function Page({ children }: { children: ReactNode }) {
  return <div className="mx-auto w-full max-w-[1120px] px-[24px] pt-[20px] pb-[56px]">{children}</div>
}

export function Pill({ children }: { children: ReactNode }) {
  return (
    <span className="ds-caption inline-flex items-center gap-[8px] whitespace-nowrap rounded-full bg-pill px-[12px] py-[6px] text-pill-ink">
      {children}
    </span>
  )
}

export function PageHeader({
  eyebrow,
  title,
  description,
  pill,
}: {
  eyebrow: string
  title: string
  description: string
  pill?: ReactNode
}) {
  return (
    <header className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
      <div className="min-w-0">
        <p className="ds-overline text-eyebrow">{eyebrow}</p>
        <h1 className="ds-h1 pt-[6px] text-ink">{title}</h1>
        <p className="ds-body-lg max-w-[640px] pt-[8px] text-ink-2">{description}</p>
      </div>
      {pill ? (
        <div className="mt-[4px] shrink-0">
          <Pill>{pill}</Pill>
        </div>
      ) : null}
    </header>
  )
}

export type Crumb = { label: string; href?: string }

export function Breadcrumbs({ items }: { items: Crumb[] }) {
  return (
    <nav aria-label="Breadcrumb" className="pb-[16px]">
      <ol className="flex flex-wrap items-center gap-[6px]">
        {items.map((item, i) => {
          const last = i === items.length - 1
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-[6px]">
              {last || !item.href ? (
                <span aria-current={last ? 'page' : undefined} className="ds-caption-strong text-ink">
                  {item.label}
                </span>
              ) : (
                <a
                  href={item.href}
                  className="ds-caption rounded-[4px] text-ink-3 transition-colors duration-[120ms] hover:text-selected-ink"
                >
                  {item.label}
                </a>
              )}
              {!last ? <ChevronRight aria-hidden size={13} strokeWidth={1.7} className="text-[#5c6b75]" /> : null}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

const buttonBase =
  'ds-label inline-flex h-[36px] items-center justify-center gap-[8px] whitespace-nowrap rounded-[8px] px-[14px] text-center transition-colors duration-[120ms]'

export function PrimaryButton({
  children,
  href,
  onClick,
  type = 'button',
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
  type?: 'button' | 'submit'
}) {
  const cls = `${buttonBase} bg-action text-[#071c24] hover:bg-[#19c6d8]`
  return href ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <button type={type} onClick={onClick} className={cls}>
      {children}
    </button>
  )
}

export function OutlineButton({
  children,
  href,
  onClick,
}: {
  children: ReactNode
  href?: string
  onClick?: () => void
}) {
  const cls = `${buttonBase} border border-white/20 text-[#eef1f3] hover:border-white/35 hover:bg-white/5`
  return href ? (
    <a href={href} className={cls}>
      {children}
    </a>
  ) : (
    <button type="button" onClick={onClick} className={cls}>
      {children}
    </button>
  )
}

export function SectionHeading({
  title,
  description,
  aside,
  id,
}: {
  title: string
  description?: string
  aside?: ReactNode
  id?: string
}) {
  return (
    <div className="flex items-end justify-between gap-4">
      <div>
        <h2 id={id} className="ds-title text-ink">
          {title}
        </h2>
        {description ? <p className="ds-body pt-[2px] text-[#93a1aa]">{description}</p> : null}
      </div>
      {aside}
    </div>
  )
}

export function CopyButton({
  label,
  copied,
  onCopy,
  className = '',
}: {
  label: string
  copied: boolean
  onCopy: () => void
  className?: string
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      aria-label={copied ? `${label} copied` : `Copy ${label}`}
      title={copied ? 'Copied' : `Copy ${label}`}
      className={`grid size-[28px] shrink-0 place-items-center rounded-[6px] text-[#8e9da6] transition-colors duration-[120ms] hover:bg-white/8 hover:text-ink ${className}`}
    >
      {copied ? <Check size={15} strokeWidth={2} className="text-positive" /> : <Copy size={14} strokeWidth={1.7} />}
    </button>
  )
}

/** Static container. Interactive cards use `.card-glow` instead. */
export const panelCls = 'overflow-hidden rounded-[12px] border border-white/[0.07] bg-panel'
