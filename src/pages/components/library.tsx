import { useEffect, useRef, useState, type ReactNode } from 'react'
import {
  AlertTriangle,
  Archive,
  ArrowDown,
  ArrowUp,
  Bell,
  CalendarDays,
  Check,
  CheckCircle2,
  Copy,
  FileVideo,
  Home,
  Info,
  MoreHorizontal,
  Pencil,
  Plus,
  Star,
  X,
  XCircle,
  LayoutList,
} from 'lucide-react'

/*
 * Previews (static) and playgrounds (interactive) for the components added from the
 * shared Saga/Mimir component atlas. Accent colors read from --accent / --on-accent so
 * the preview can switch between the shared, Saga and Mimir accents.
 */

const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-[#6bc9d6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1923]'
const press = 'transition-[background-color,border-color,color,transform,filter] duration-[120ms] active:scale-[0.96]'
const surface = 'rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.22)] bg-[#263441]'
const text = 'font-inter text-[14px] leading-[normal] text-[#eff0f0]'
const meta = 'font-inter text-[12px] leading-[normal] text-[#9eabb3]'
const accentSoft = 'bg-[color-mix(in_srgb,var(--accent)_18%,transparent)]'

/* Badges -------------------------------------------------------------- */

export type BadgeTone = 'priority' | 'positive' | 'saga' | 'mimir' | 'neutral' | 'critical'
const badgeTone: Record<BadgeTone, string> = {
  priority: 'text-[#ffb35c] bg-[rgba(255,146,14,0.14)] border-[rgba(255,146,14,0.34)]',
  positive: 'text-[#5fe3b6] bg-[rgba(42,223,177,0.12)] border-[rgba(42,223,177,0.3)]',
  saga: 'text-[#c79bff] bg-[rgba(139,24,238,0.18)] border-[rgba(139,24,238,0.45)]',
  mimir: 'text-[#82c7d3] bg-[rgba(66,173,193,0.14)] border-[rgba(66,173,193,0.36)]',
  neutral: 'text-[#b2bec8] bg-white/[0.06] border-white/[0.14]',
  critical: 'text-[#ff8eab] bg-[rgba(255,85,128,0.14)] border-[rgba(255,85,128,0.34)]',
}

export function Badge({ tone, children }: { tone: BadgeTone; children: ReactNode }) {
  return <span className={`inline-flex items-center rounded-full border px-[9px] py-[2px] font-inter text-[12px] leading-[16px] whitespace-nowrap ${badgeTone[tone]}`}>{children}</span>
}

/* Small building blocks ------------------------------------------------ */

function Box({ checked, size = 18 }: { checked: boolean; size?: number }) {
  return (
    <span
      aria-hidden
      className={`grid shrink-0 place-items-center rounded-[4px] border-[1.5px] transition-colors ${checked ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]' : 'border-[rgba(181,195,205,0.4)] bg-[#1f2a34]'}`}
      style={{ width: size, height: size }}
    >
      {checked ? <Check size={size - 6} strokeWidth={3} /> : null}
    </span>
  )
}

function Dot({ checked }: { checked: boolean }) {
  return (
    <span aria-hidden className={`grid size-[18px] shrink-0 place-items-center rounded-full border-[1.5px] bg-[#1f2a34] transition-colors ${checked ? 'border-[var(--accent)]' : 'border-[rgba(181,195,205,0.4)]'}`}>
      {checked ? <span className="size-[8px] rounded-full bg-[var(--accent)]" /> : null}
    </span>
  )
}

function Avatar({ initials, tone = '#465560', online }: { initials: string; tone?: string; online?: boolean }) {
  return (
    <span className="relative grid size-[34px] shrink-0 place-items-center rounded-full border-2 border-[#1b2730] font-inter-semi text-[12px] font-semibold text-[#eff0f0]" style={{ backgroundColor: tone }}>
      {initials}
      {online ? <span className="absolute -right-[1px] -bottom-[1px] size-[10px] rounded-full border-2 border-[#1b2730] bg-[#2adfb1]" /> : null}
    </span>
  )
}

const iconBtn = `grid size-[40px] place-items-center rounded-[10px] border-[1.5px] ${press} ${ring}`

/* Static previews ---------------------------------------------------- */

export function LibraryPreview({ slug }: { slug: string }): ReactNode {
  switch (slug) {
    case 'icon-button':
      return (
        <span className="flex items-center gap-[10px]">
          <span className={`${iconBtn} border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]`}><Plus size={18} strokeWidth={2} /></span>
          <span className={`${iconBtn} border-[rgba(181,195,205,0.4)] text-[#eff0f0]`}><Pencil size={16} strokeWidth={1.8} /></span>
          <span className={`${iconBtn} border-transparent bg-[#1f2a34] text-[#eff0f0]`}><MoreHorizontal size={18} strokeWidth={2} /></span>
        </span>
      )
    case 'checkbox':
      return (
        <span className="flex flex-col gap-[10px]">
          <span className={`flex items-center gap-[10px] ${text}`}><Box checked /> Include archived</span>
          <span className={`flex items-center gap-[10px] ${text}`}><Box checked={false} /> Only my items</span>
        </span>
      )
    case 'radio-group':
      return (
        <span className="flex items-center gap-[18px]">
          {['P1', 'P2', 'P3'].map((p, i) => (
            <span key={p} className={`flex items-center gap-[8px] ${text}`}><Dot checked={i === 0} /> {p}</span>
          ))}
        </span>
      )
    case 'text-area':
      return (
        <span className="relative block h-[80px] w-[240px] rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#1f2a34] px-[14px] py-[10px]">
          <span className="font-inter text-[15px] text-[#b2bec8]">Add a note…</span>
          <span className={`${meta} absolute right-[12px] bottom-[8px]`}>0 / 280</span>
        </span>
      )
    case 'date-field':
      return (
        <span className="flex h-[48px] w-[230px] items-center gap-[10px] rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#1f2a34] px-[14px]">
          <CalendarDays size={18} strokeWidth={1.8} className="text-[#b2bec8]" />
          <span className="font-inter text-[15px] text-[#eff0f0]">19 Jan 2025 · 12:00</span>
        </span>
      )
    case 'nav-item':
      return (
        <span className="flex w-[170px] flex-col gap-[4px] rounded-[12px] bg-[#0b1b25] p-[6px]">
          {[
            { icon: Home, label: 'Home' },
            { icon: Archive, label: 'Archive', active: true },
            { icon: CalendarDays, label: 'Planning' },
          ].map(({ icon: I, label, active }) => (
            <span key={label} className={`relative flex items-center gap-[10px] rounded-[8px] px-[10px] py-[7px] ${text} ${active ? `${accentSoft} text-[var(--accent)]` : 'text-[#b8c2c9]'}`}>
              {active ? <span className="absolute inset-y-[6px] left-0 w-[3px] rounded-full bg-[var(--accent)]" /> : null}
              <I size={16} strokeWidth={1.8} /> {label}
            </span>
          ))}
        </span>
      )
    case 'menu':
      return (
        <span className="flex w-[170px] flex-col rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#1b2730] p-[5px] shadow-[0_12px_24px_rgba(0,0,0,0.35)]">
          <span className={`rounded-[8px] px-[10px] py-[7px] ${text} bg-white/[0.06]`}>Rename</span>
          <span className={`rounded-[8px] px-[10px] py-[7px] ${text}`}>Duplicate</span>
          <span className="mx-[6px] my-[3px] h-px bg-white/10" />
          <span className="rounded-[8px] px-[10px] py-[7px] font-inter text-[14px] leading-[normal] text-[#ff8eab]">Delete</span>
        </span>
      )
    case 'toast':
      return <ToastCard onClose={() => {}} />
    case 'inline-alert':
      return <AlertCard tone="warning" />
    case 'tooltip':
      return (
        <span className="flex flex-col items-center gap-[8px]">
          <span className="relative rounded-[6px] bg-[#0b1b25] px-[10px] py-[5px] font-inter text-[12px] text-[#eff0f0] shadow-[0_6px_16px_rgba(0,0,0,0.35)]">
            Copy timecode <span className="pl-[6px] text-[#8e9da6]">⌘C</span>
            <span className="absolute -bottom-[4px] left-1/2 size-[8px] -translate-x-1/2 rotate-45 bg-[#0b1b25]" />
          </span>
          <span className={`${iconBtn} border-[rgba(181,195,205,0.4)] text-[#eff0f0]`}><Copy size={16} strokeWidth={1.8} /></span>
        </span>
      )
    case 'progress-bar':
      return <ProgressCard value={64} />
    case 'empty-state':
      return (
        <span className="flex w-[220px] flex-col items-center gap-[8px] text-center">
          <span className="grid size-[40px] place-items-center rounded-[10px] bg-white/[0.06] text-[#b2bec8]"><LayoutList size={18} strokeWidth={1.8} /></span>
          <span className="font-inter-semi text-[14px] font-semibold text-[#eff0f0]">No items yet</span>
          <span className="rounded-[8px] bg-[var(--accent)] px-[12px] py-[5px] font-inter-semi text-[12px] font-semibold text-[var(--on-accent)]">Create item</span>
        </span>
      )
    case 'status-badge':
      return (
        <span className="flex flex-wrap items-center justify-center gap-[8px]">
          <Badge tone="priority">P1</Badge>
          <Badge tone="positive">Ready</Badge>
          <Badge tone="saga">TV · 3</Badge>
          <Badge tone="mimir">CMS · 1</Badge>
        </span>
      )
    case 'item-row':
      return <ItemRowCard selected={false} />
    case 'planning-card':
      return <PlanningCardView priority="P1" />
    case 'avatar':
      return (
        <span className="flex items-center">
          <Avatar initials="ON" tone="#2b6f7a" online />
          <span className="-ml-[8px]"><Avatar initials="KH" tone="#5b4a8a" /></span>
          <span className="-ml-[8px]"><Avatar initials="TB" tone="#7a5a2b" /></span>
          <span className="-ml-[8px]"><Avatar initials="+3" /></span>
        </span>
      )
    case 'data-table':
      return <TableView sort={{ key: 'title', dir: 'asc' }} />
    case 'inspector-panel':
      return <InspectorView tab="Metadata" />
    default:
      return null
  }
}

/* Shared visual pieces (used by both preview and playground) ------------ */

function ToastCard({ onClose, onUndo }: { onClose: () => void; onUndo?: () => void }) {
  return (
    <span role="status" className="flex w-[260px] items-center gap-[10px] rounded-[12px] border border-white/10 bg-[#0b1b25] px-[12px] py-[10px] shadow-[0_12px_28px_rgba(0,0,0,0.4)]">
      <CheckCircle2 size={18} strokeWidth={1.8} className="shrink-0 text-[#2adfb1]" />
      <span className={`${text} flex-1`}>Saved to archive</span>
      <button type="button" onClick={onUndo} className={`rounded-[6px] px-[6px] py-[2px] font-inter-semi text-[13px] font-semibold text-[var(--accent)] hover:bg-white/[0.06] ${ring}`}>Undo</button>
      <button type="button" onClick={onClose} aria-label="Dismiss" className={`grid size-[22px] place-items-center rounded-[6px] text-[#8e9da6] hover:bg-white/10 ${ring}`}><X size={14} /></button>
    </span>
  )
}

type AlertTone = 'info' | 'positive' | 'warning' | 'critical'
const alertTone: Record<AlertTone, { icon: typeof Info; color: string; bg: string; title: string; body: string }> = {
  info: { icon: Info, color: '#6bc9d6', bg: 'rgba(107,201,214,0.1)', title: 'New version available', body: 'Reload to get the latest metadata fields.' },
  positive: { icon: CheckCircle2, color: '#2adfb1', bg: 'rgba(42,223,177,0.1)', title: 'Published to TV and CMS', body: 'The story is live on both channels.' },
  warning: { icon: AlertTriangle, color: '#f5b94a', bg: 'rgba(245,185,74,0.1)', title: 'Rights expire in 3 days', body: 'Renew the license before publishing.' },
  critical: { icon: XCircle, color: '#ff5580', bg: 'rgba(255,85,128,0.1)', title: 'Upload failed', body: 'The file is larger than 20 GB.' },
}

function AlertCard({ tone, onDismiss }: { tone: AlertTone; onDismiss?: () => void }) {
  const t = alertTone[tone]
  const I = t.icon
  return (
    <span role="status" className="flex w-[280px] items-start gap-[10px] rounded-[12px] border px-[12px] py-[10px] text-left" style={{ backgroundColor: t.bg, borderColor: `${t.color}55` }}>
      <I size={18} strokeWidth={1.8} className="mt-[1px] shrink-0" style={{ color: t.color }} />
      <span className="flex-1">
        <span className="block font-inter-semi text-[14px] font-semibold text-[#eff0f0]">{t.title}</span>
        <span className={`${meta} block pt-[2px] text-[#b2bec8]`}>{t.body}</span>
      </span>
      {onDismiss ? (
        <button type="button" onClick={onDismiss} aria-label="Dismiss" className={`grid size-[22px] place-items-center rounded-[6px] text-[#8e9da6] hover:bg-white/10 ${ring}`}><X size={14} /></button>
      ) : null}
    </span>
  )
}

function ProgressCard({ value, status }: { value: number; status?: ReactNode }) {
  return (
    <span className="flex w-[260px] flex-col gap-[8px]">
      <span className="flex items-center justify-between">
        <span className={`${text} flex items-center gap-[8px]`}><FileVideo size={16} strokeWidth={1.8} className="text-[#b2bec8]" /> bergenport.mov</span>
        <span className={meta}>{status ?? `${Math.round(value)}%`}</span>
      </span>
      <span role="progressbar" aria-valuenow={Math.round(value)} aria-valuemin={0} aria-valuemax={100} aria-label="Upload progress" className="block h-[8px] overflow-hidden rounded-full bg-[#1f2a34]">
        <span className="block h-full rounded-full bg-[var(--accent)] transition-[width] duration-300" style={{ width: `${value}%` }} />
      </span>
    </span>
  )
}

function ItemRowCard({ selected }: { selected: boolean }) {
  return (
    <span className={`flex w-[290px] items-center gap-[12px] rounded-[12px] border-[1.5px] bg-[#263441] p-[8px] pr-[12px] text-left transition-colors ${selected ? 'border-[var(--accent)]' : 'border-[rgba(181,195,205,0.22)]'}`}>
      <span className="grid h-[44px] w-[60px] shrink-0 place-items-center rounded-[8px] bg-[#0f1820] text-[#b2bec8]"><Archive size={18} strokeWidth={1.8} /></span>
      <span className="min-w-0 flex-1">
        <span className="block truncate font-inter-semi text-[14px] font-semibold text-[#eff0f0]">Archive recording 04</span>
        <span className={`${meta} block pt-[2px]`}>Created today · 1:24</span>
      </span>
      <Badge tone="mimir">Video</Badge>
    </span>
  )
}

const priorityTone: Record<string, BadgeTone> = { P1: 'priority', P2: 'mimir', P3: 'neutral' }

function PlanningCardView({ priority, onPriority, starred, onStar }: { priority: string; onPriority?: () => void; starred?: boolean; onStar?: () => void }) {
  return (
    <span className={`flex w-[250px] flex-col gap-[10px] p-[12px] text-left ${surface}`}>
      <span className="flex items-center justify-between">
        {onPriority ? (
          <button type="button" onClick={onPriority} title="Change priority" className={`rounded-full ${ring}`}>
            <Badge tone={priorityTone[priority]}>{priority}</Badge>
          </button>
        ) : (
          <Badge tone={priorityTone[priority]}>{priority}</Badge>
        )}
        <span className="flex items-center gap-[6px]">
          <span className={meta}>18 Mar</span>
          {onStar ? (
            <button type="button" onClick={onStar} aria-pressed={starred} aria-label="Follow story" className={`grid size-[22px] place-items-center rounded-[6px] hover:bg-white/10 ${ring}`}>
              <Star size={14} strokeWidth={1.8} className={starred ? 'fill-[#f5b94a] text-[#f5b94a]' : 'text-[#8e9da6]'} />
            </button>
          ) : null}
        </span>
      </span>
      <span className="font-inter-semi text-[15px] font-semibold text-[#eff0f0]">The Greenland dispute</span>
      <span className="flex items-center justify-between">
        <span className={meta}>19 Jan · 12:00</span>
        <span className="flex gap-[6px]"><Badge tone="saga">TV · 3</Badge></span>
      </span>
    </span>
  )
}

const rows = [
  { title: 'Election night', channel: 'TV', status: 'Ready' },
  { title: 'Bergen port', channel: 'CMS', status: 'Draft' },
  { title: 'Greenland', channel: 'Radio', status: 'Ready' },
]
type Sort = { key: 'title' | 'channel' | 'status'; dir: 'asc' | 'desc' }

function TableView({ sort, onSort }: { sort: Sort; onSort?: (k: Sort['key']) => void }) {
  const sorted = [...rows].sort((a, b) => (sort.dir === 'asc' ? 1 : -1) * a[sort.key].localeCompare(b[sort.key]))
  const head = (key: Sort['key'], label: string) => {
    const active = sort.key === key
    const Arrow = sort.dir === 'asc' ? ArrowUp : ArrowDown
    const content = (
      <>
        {label}
        {active ? <Arrow size={11} strokeWidth={2.2} /> : null}
      </>
    )
    return (
      <th aria-sort={active ? (sort.dir === 'asc' ? 'ascending' : 'descending') : undefined} className="px-[10px] py-[7px] text-left font-normal">
        {onSort ? (
          <button type="button" onClick={() => onSort(key)} className={`inline-flex items-center gap-[4px] rounded-[4px] hover:text-[#eff0f0] ${active ? 'text-[#eff0f0]' : ''} ${ring}`}>
            {content}
          </button>
        ) : (
          <span className={`inline-flex items-center gap-[4px] ${active ? 'text-[#eff0f0]' : ''}`}>{content}</span>
        )}
      </th>
    )
  }
  return (
    <span className={`block w-[290px] overflow-hidden ${surface}`}>
      <table className="w-full border-collapse font-inter text-[12px] leading-[normal]">
        <thead className="bg-black/15 text-[#9eabb3]">
          <tr>
            {head('title', 'Title')}
            {head('channel', 'Channel')}
            {head('status', 'Status')}
          </tr>
        </thead>
        <tbody>
          {sorted.map((r) => (
            <tr key={r.title} className="border-t border-white/[0.07] text-[#eff0f0]">
              <td className="px-[10px] py-[7px]">{r.title}</td>
              <td className="px-[10px] py-[7px] text-[#b2bec8]">{r.channel}</td>
              <td className="px-[10px] py-[7px]">
                <Badge tone={r.status === 'Ready' ? 'positive' : 'neutral'}>{r.status}</Badge>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </span>
  )
}

const inspectorContent: Record<string, [string, string][]> = {
  Metadata: [
    ['Title', 'Archive recording 04'],
    ['Duration', '1:24'],
    ['Rights', 'Until 22 Jan'],
  ],
  History: [
    ['Today 09:12', 'Uploaded by ON'],
    ['Today 09:20', 'Transcoded'],
    ['Today 10:02', 'Title edited by KH'],
  ],
}

function InspectorView({ tab, onTab, onClose }: { tab: string; onTab?: (t: string) => void; onClose?: () => void }) {
  return (
    <span className={`flex w-[260px] flex-col overflow-hidden text-left ${surface}`}>
      <span className="flex items-center justify-between border-b border-white/[0.08] px-[12px] py-[9px]">
        <span className="font-inter-semi text-[13px] font-semibold text-[#eff0f0]">Details</span>
        {onClose ? (
          <button type="button" onClick={onClose} aria-label="Close panel" className={`grid size-[22px] place-items-center rounded-[6px] text-[#8e9da6] hover:bg-white/10 ${ring}`}><X size={14} /></button>
        ) : (
          <X size={14} className="text-[#8e9da6]" />
        )}
      </span>
      <span role="tablist" className="flex gap-[4px] px-[10px] pt-[8px]">
        {Object.keys(inspectorContent).map((t) => {
          const active = t === tab
          const cls = `rounded-[6px] px-[9px] py-[4px] font-inter text-[12px] transition-colors ${active ? 'bg-[var(--accent)] text-[var(--on-accent)]' : 'text-[#b2bec8] hover:bg-white/[0.06]'}`
          return onTab ? (
            <button key={t} type="button" role="tab" aria-selected={active} onClick={() => onTab(t)} className={`${cls} ${ring}`}>{t}</button>
          ) : (
            <span key={t} className={cls}>{t}</span>
          )
        })}
      </span>
      <span className="flex flex-col gap-[6px] px-[12px] py-[10px]">
        {inspectorContent[tab].map(([k, v]) => (
          <span key={k} className="flex justify-between gap-[10px] font-inter text-[12px]">
            <span className="text-[#9eabb3]">{k}</span>
            <span className="truncate text-[#eff0f0]">{v}</span>
          </span>
        ))}
      </span>
    </span>
  )
}

/* Playgrounds -------------------------------------------------------- */

function IconButtonPlay() {
  const [starred, setStarred] = useState(false)
  const [count, setCount] = useState(0)
  return (
    <span className="flex flex-col items-center gap-[10px]">
      <span className="flex items-center gap-[10px]">
        <button type="button" aria-label="Add" onClick={() => setCount((c) => c + 1)} className={`${iconBtn} border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)] hover:brightness-110`}><Plus size={18} strokeWidth={2} /></button>
        <button type="button" aria-label="Follow" aria-pressed={starred} onClick={() => setStarred((v) => !v)} className={`${iconBtn} border-[rgba(181,195,205,0.4)] text-[#eff0f0] hover:bg-white/[0.06]`}>
          <Star size={16} strokeWidth={1.8} className={starred ? 'fill-[#f5b94a] text-[#f5b94a]' : ''} />
        </button>
        <button type="button" aria-label="Notifications" className={`${iconBtn} border-transparent bg-[#1f2a34] text-[#eff0f0] hover:bg-[#2a3843]`}><Bell size={16} strokeWidth={1.8} /></button>
      </span>
      <span className={meta}>{count ? `Added ${count} item${count === 1 ? '' : 's'}` : 'Press, focus with Tab, or follow'}</span>
    </span>
  )
}

function CheckboxPlay() {
  const [values, setValues] = useState({ archived: true, mine: false, drafts: false })
  const items: [keyof typeof values, string][] = [
    ['archived', 'Include archived'],
    ['mine', 'Only my items'],
    ['drafts', 'Show drafts'],
  ]
  return (
    <span className="flex flex-col gap-[10px]">
      {items.map(([k, l]) => (
        <label key={k} className={`flex cursor-pointer items-center gap-[10px] ${text}`}>
          <input type="checkbox" className="peer sr-only" checked={values[k]} onChange={() => setValues((v) => ({ ...v, [k]: !v[k] }))} />
          <span className="rounded-[4px] peer-focus-visible:ring-2 peer-focus-visible:ring-[#6bc9d6]/70"><Box checked={values[k]} /></span>
          {l}
        </label>
      ))}
    </span>
  )
}

function RadioPlay() {
  const [value, setValue] = useState('P1')
  return (
    <fieldset className="flex items-center gap-[18px]">
      <legend className="sr-only">Priority</legend>
      {['P1', 'P2', 'P3'].map((p) => (
        <label key={p} className={`flex cursor-pointer items-center gap-[8px] ${text}`}>
          <input type="radio" name="pg-priority" className="peer sr-only" checked={value === p} onChange={() => setValue(p)} />
          <span className="rounded-full peer-focus-visible:ring-2 peer-focus-visible:ring-[#6bc9d6]/70"><Dot checked={value === p} /></span>
          {p}
        </label>
      ))}
    </fieldset>
  )
}

function TextAreaPlay() {
  const [value, setValue] = useState('')
  const max = 280
  return (
    <span className="relative block w-[260px]">
      <textarea
        value={value}
        maxLength={max}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Add a note…"
        aria-label="Note"
        className="block h-[90px] w-full resize-none rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#1f2a34] px-[14px] py-[10px] pb-[24px] font-inter text-[15px] text-[#eff0f0] outline-none placeholder:text-[#b2bec8] focus:border-[var(--accent)]"
      />
      <span className={`${meta} absolute right-[12px] bottom-[8px] ${value.length > max - 20 ? 'text-[#f5b94a]' : ''}`}>
        {value.length} / {max}
      </span>
    </span>
  )
}

function DatePlay() {
  const [value, setValue] = useState('2025-01-19T12:00')
  return (
    <label className="flex h-[48px] w-[250px] items-center gap-[10px] rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#1f2a34] px-[14px] focus-within:border-[var(--accent)]">
      <CalendarDays size={18} strokeWidth={1.8} className="shrink-0 text-[#b2bec8]" />
      <input type="datetime-local" value={value} onChange={(e) => setValue(e.target.value)} aria-label="Broadcast time" className="min-w-0 flex-1 bg-transparent font-inter text-[14px] text-[#eff0f0] outline-none [color-scheme:dark]" />
    </label>
  )
}

function NavPlay() {
  const [active, setActive] = useState('Archive')
  const items = [
    { icon: Home, label: 'Home' },
    { icon: Archive, label: 'Archive' },
    { icon: CalendarDays, label: 'Planning' },
  ]
  return (
    <nav aria-label="Rail" className="flex w-[180px] flex-col gap-[4px] rounded-[12px] bg-[#0b1b25] p-[6px]">
      {items.map(({ icon: I, label }) => {
        const on = label === active
        return (
          <button
            key={label}
            type="button"
            aria-current={on ? 'page' : undefined}
            onClick={() => setActive(label)}
            className={`relative flex items-center gap-[10px] rounded-[8px] px-[10px] py-[7px] text-left ${text} transition-colors ${ring} ${on ? `${accentSoft} text-[var(--accent)]` : 'text-[#b8c2c9] hover:bg-white/[0.05]'}`}
          >
            {on ? <span className="absolute inset-y-[6px] left-0 w-[3px] rounded-full bg-[var(--accent)]" /> : null}
            <I size={16} strokeWidth={1.8} /> {label}
          </button>
        )
      })}
    </nav>
  )
}

function useOutside(open: boolean, close: () => void) {
  const ref = useRef<HTMLSpanElement>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('pointerdown', onDown)
    return () => document.removeEventListener('pointerdown', onDown)
  }, [open, close])
  return ref
}

function MenuPlay() {
  const [open, setOpen] = useState(false)
  const [last, setLast] = useState<string | null>(null)
  const ref = useOutside(open, () => setOpen(false))
  const items = ['Rename', 'Duplicate', 'Delete']
  return (
    <span ref={ref} className="relative flex flex-col items-center gap-[8px]">
      <button type="button" aria-haspopup="menu" aria-expanded={open} aria-label="More options" onClick={() => setOpen((v) => !v)} className={`${iconBtn} ${open ? 'border-[var(--accent)]' : 'border-transparent'} bg-[#1f2a34] text-[#eff0f0] hover:bg-[#2a3843]`}>
        <MoreHorizontal size={18} strokeWidth={2} />
      </button>
      {open ? (
        <span role="menu" className="absolute top-[46px] z-20 flex w-[160px] flex-col rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-[#1b2730] p-[5px] shadow-[0_12px_24px_rgba(0,0,0,0.4)]">
          {items.map((i) => (
            <button
              key={i}
              type="button"
              role="menuitem"
              onClick={() => {
                setLast(i)
                setOpen(false)
              }}
              className={`rounded-[8px] px-[10px] py-[7px] text-left font-inter text-[14px] hover:bg-white/[0.06] ${ring} ${i === 'Delete' ? 'text-[#ff8eab]' : 'text-[#eff0f0]'}`}
            >
              {i}
            </button>
          ))}
        </span>
      ) : (
        <span className={meta}>{last ? `Chose “${last}”` : 'Open the menu'}</span>
      )}
    </span>
  )
}

function ToastPlay() {
  const [shown, setShown] = useState(false)
  const [undone, setUndone] = useState(false)
  useEffect(() => {
    if (!shown) return
    const t = window.setTimeout(() => setShown(false), 4000)
    return () => window.clearTimeout(t)
  }, [shown])
  return (
    <span className="flex min-h-[56px] flex-col items-center justify-center gap-[8px]">
      {shown ? (
        <span className="animate-fade-up">
          <ToastCard
            onClose={() => setShown(false)}
            onUndo={() => {
              setUndone(true)
              setShown(false)
            }}
          />
        </span>
      ) : (
        <>
          <button
            type="button"
            onClick={() => {
              setUndone(false)
              setShown(true)
            }}
            className={`rounded-[10px] bg-[var(--accent)] px-[16px] py-[8px] font-inter-semi text-[14px] font-semibold text-[var(--on-accent)] hover:brightness-110 ${press} ${ring}`}
          >
            Save item
          </button>
          {undone ? <span className={meta}>Save undone</span> : null}
        </>
      )}
    </span>
  )
}

function AlertPlay() {
  const tones: AlertTone[] = ['info', 'positive', 'warning', 'critical']
  const [tone, setTone] = useState<AlertTone>('warning')
  const [visible, setVisible] = useState(true)
  return (
    <span className="flex flex-col items-center gap-[10px]">
      {visible ? (
        <AlertCard tone={tone} onDismiss={() => setVisible(false)} />
      ) : (
        <button type="button" onClick={() => setVisible(true)} className={`rounded-[8px] px-[10px] py-[6px] font-inter text-[13px] text-[var(--accent)] hover:bg-white/[0.06] ${ring}`}>
          Show alert again
        </button>
      )}
      <span role="radiogroup" aria-label="Tone" className="flex gap-[4px] rounded-[8px] bg-[#1f2a34] p-[3px]">
        {tones.map((t) => (
          <button key={t} type="button" role="radio" aria-checked={tone === t} onClick={() => { setTone(t); setVisible(true) }} className={`rounded-[6px] px-[8px] py-[3px] font-inter text-[11px] capitalize ${ring} ${tone === t ? 'bg-white/[0.12] text-[#eff0f0]' : 'text-[#9eabb3] hover:text-[#eff0f0]'}`}>
            {t}
          </button>
        ))}
      </span>
    </span>
  )
}

function TooltipPlay() {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState(false)
  return (
    <span className="relative flex flex-col items-center pt-[34px]">
      {open ? (
        <span role="tooltip" id="pg-tip" className="animate-fade-up absolute top-0 rounded-[6px] bg-[#0b1b25] px-[10px] py-[5px] font-inter text-[12px] whitespace-nowrap text-[#eff0f0] shadow-[0_6px_16px_rgba(0,0,0,0.35)]">
          {copied ? 'Copied 00:01:24:12' : 'Copy timecode'} <span className="pl-[6px] text-[#8e9da6]">⌘C</span>
          <span className="absolute -bottom-[4px] left-1/2 size-[8px] -translate-x-1/2 rotate-45 bg-[#0b1b25]" />
        </span>
      ) : null}
      <button
        type="button"
        aria-label="Copy timecode"
        aria-describedby={open ? 'pg-tip' : undefined}
        onMouseEnter={() => setOpen(true)}
        onMouseLeave={() => { setOpen(false); setCopied(false) }}
        onFocus={() => setOpen(true)}
        onBlur={() => { setOpen(false); setCopied(false) }}
        onClick={() => setCopied(true)}
        className={`${iconBtn} border-[rgba(181,195,205,0.4)] text-[#eff0f0] hover:bg-white/[0.06]`}
      >
        {copied ? <Check size={16} strokeWidth={2} className="text-[#2adfb1]" /> : <Copy size={16} strokeWidth={1.8} />}
      </button>
    </span>
  )
}

function ProgressPlay() {
  const [value, setValue] = useState(0)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    const t = window.setInterval(() => {
      setValue((v) => {
        const next = Math.min(100, v + 4 + Math.random() * 6)
        if (next >= 100) setRunning(false)
        return next
      })
    }, 250)
    return () => window.clearInterval(t)
  }, [running])
  const done = value >= 100
  return (
    <span className="flex flex-col items-center gap-[12px]">
      <ProgressCard value={value} status={done ? 'Done' : value === 0 ? 'Waiting' : undefined} />
      <button
        type="button"
        onClick={() => {
          if (done) setValue(0)
          setRunning((r) => (done ? true : !r))
        }}
        className={`rounded-[8px] border-[1.5px] border-[var(--accent)] px-[12px] py-[5px] font-inter-semi text-[13px] font-semibold text-[#eff0f0] hover:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] ${press} ${ring}`}
      >
        {done ? 'Upload again' : running ? 'Pause' : value ? 'Resume' : 'Start upload'}
      </button>
    </span>
  )
}

function EmptyPlay() {
  const [items, setItems] = useState(0)
  if (items)
    return (
      <span className="flex w-[240px] flex-col items-center gap-[8px]">
        {Array.from({ length: items }).map((_, i) => (
          <span key={i} className={`animate-fade-up flex w-full items-center gap-[8px] px-[10px] py-[7px] ${surface} ${text}`}>
            <LayoutList size={14} className="text-[#b2bec8]" /> New item {i + 1}
          </span>
        ))}
        <button type="button" onClick={() => setItems(0)} className={`rounded-[6px] px-[8px] py-[2px] font-inter text-[12px] text-[var(--accent)] hover:underline ${ring}`}>
          Clear list
        </button>
      </span>
    )
  return (
    <span className="flex w-[240px] flex-col items-center gap-[8px] text-center">
      <span className="grid size-[44px] place-items-center rounded-[12px] bg-white/[0.06] text-[#b2bec8]"><LayoutList size={20} strokeWidth={1.8} /></span>
      <span className="font-inter-semi text-[15px] font-semibold text-[#eff0f0]">No items yet</span>
      <span className={meta}>Create your first item to get started.</span>
      <button type="button" onClick={() => setItems(1)} className={`mt-[2px] rounded-[8px] bg-[var(--accent)] px-[14px] py-[6px] font-inter-semi text-[13px] font-semibold text-[var(--on-accent)] hover:brightness-110 ${press} ${ring}`}>
        Create item
      </button>
    </span>
  )
}

function BadgePlay() {
  const states: { label: string; tone: BadgeTone }[] = [
    { label: 'Draft', tone: 'neutral' },
    { label: 'Ready', tone: 'positive' },
    { label: 'Published', tone: 'mimir' },
  ]
  const [i, setI] = useState(1)
  const [tv, setTv] = useState(3)
  return (
    <span className="flex flex-col items-center gap-[10px]">
      <span className="flex flex-wrap items-center justify-center gap-[8px]">
        <Badge tone="priority">P1</Badge>
        <Badge tone={states[i].tone}>{states[i].label}</Badge>
        <Badge tone="saga">TV · {tv}</Badge>
        <Badge tone="mimir">CMS · 1</Badge>
      </span>
      <span className="flex gap-[6px]">
        <button type="button" onClick={() => setI((n) => (n + 1) % states.length)} className={`rounded-[6px] bg-[#1f2a34] px-[8px] py-[4px] font-inter text-[12px] text-[#eff0f0] hover:bg-[#2a3843] ${ring}`}>Next status</button>
        <button type="button" onClick={() => setTv((n) => n + 1)} className={`rounded-[6px] bg-[#1f2a34] px-[8px] py-[4px] font-inter text-[12px] text-[#eff0f0] hover:bg-[#2a3843] ${ring}`}>Add TV slot</button>
      </span>
    </span>
  )
}

function ItemRowPlay() {
  const [selected, setSelected] = useState<number | null>(0)
  const items = [
    { title: 'Archive recording 04', meta: 'Created today · 1:24', badge: 'Video' },
    { title: 'Bergen port aerial', meta: 'Yesterday · 0:48', badge: 'Video' },
  ]
  return (
    <span className="flex flex-col gap-[8px]">
      {items.map((it, i) => (
        <button
          key={it.title}
          type="button"
          aria-pressed={selected === i}
          onClick={() => setSelected(selected === i ? null : i)}
          className={`flex w-[290px] items-center gap-[12px] rounded-[12px] border-[1.5px] bg-[#263441] p-[8px] pr-[12px] text-left transition-colors ${ring} ${selected === i ? 'border-[var(--accent)]' : 'border-[rgba(181,195,205,0.22)] hover:border-[rgba(181,195,205,0.45)]'}`}
        >
          <span className="grid h-[44px] w-[60px] shrink-0 place-items-center rounded-[8px] bg-[#0f1820] text-[#b2bec8]"><Archive size={18} strokeWidth={1.8} /></span>
          <span className="min-w-0 flex-1">
            <span className="block truncate font-inter-semi text-[14px] font-semibold text-[#eff0f0]">{it.title}</span>
            <span className={`${meta} block pt-[2px]`}>{it.meta}</span>
          </span>
          <Badge tone="mimir">{it.badge}</Badge>
        </button>
      ))}
    </span>
  )
}

function PlanningPlay() {
  const order = ['P1', 'P2', 'P3']
  const [p, setP] = useState(0)
  const [starred, setStarred] = useState(false)
  return (
    <span className="flex flex-col items-center gap-[8px]">
      <PlanningCardView priority={order[p]} onPriority={() => setP((n) => (n + 1) % 3)} starred={starred} onStar={() => setStarred((v) => !v)} />
      <span className={meta}>Click the priority to change it, or the star to follow</span>
    </span>
  )
}

function AvatarPlay() {
  const [expanded, setExpanded] = useState(false)
  const extra = [
    { i: 'AL', t: '#2b5f8a' },
    { i: 'MS', t: '#6b2b5a' },
    { i: 'EJ', t: '#3f6b2b' },
  ]
  return (
    <span className="flex items-center">
      <Avatar initials="ON" tone="#2b6f7a" online />
      <span className="-ml-[8px]"><Avatar initials="KH" tone="#5b4a8a" /></span>
      <span className="-ml-[8px]"><Avatar initials="TB" tone="#7a5a2b" /></span>
      {expanded ? (
        extra.map((e) => (
          <span key={e.i} className="animate-fade-up -ml-[8px]"><Avatar initials={e.i} tone={e.t} /></span>
        ))
      ) : (
        <button type="button" onClick={() => setExpanded(true)} aria-label="Show 3 more people" className={`-ml-[8px] rounded-full ${ring}`}>
          <Avatar initials="+3" />
        </button>
      )}
      {expanded ? (
        <button type="button" onClick={() => setExpanded(false)} className={`ml-[10px] rounded-[6px] px-[6px] font-inter text-[12px] text-[var(--accent)] hover:underline ${ring}`}>Collapse</button>
      ) : null}
    </span>
  )
}

function TablePlay() {
  const [sort, setSort] = useState<Sort>({ key: 'title', dir: 'asc' })
  return <TableView sort={sort} onSort={(key) => setSort((s) => ({ key, dir: s.key === key && s.dir === 'asc' ? 'desc' : 'asc' }))} />
}

function InspectorPlay() {
  const [tab, setTab] = useState('Metadata')
  const [open, setOpen] = useState(true)
  if (!open)
    return (
      <button type="button" onClick={() => setOpen(true)} className={`rounded-[10px] border-[1.5px] border-[var(--accent)] px-[16px] py-[8px] font-inter-semi text-[14px] font-semibold text-[#eff0f0] hover:bg-[color-mix(in_srgb,var(--accent)_14%,transparent)] ${press} ${ring}`}>
        Open details
      </button>
    )
  return <InspectorView tab={tab} onTab={setTab} onClose={() => setOpen(false)} />
}

export function LibraryPlayground({ slug }: { slug: string }): ReactNode {
  switch (slug) {
    case 'icon-button':
      return <IconButtonPlay />
    case 'checkbox':
      return <CheckboxPlay />
    case 'radio-group':
      return <RadioPlay />
    case 'text-area':
      return <TextAreaPlay />
    case 'date-field':
      return <DatePlay />
    case 'nav-item':
      return <NavPlay />
    case 'menu':
      return <MenuPlay />
    case 'toast':
      return <ToastPlay />
    case 'inline-alert':
      return <AlertPlay />
    case 'tooltip':
      return <TooltipPlay />
    case 'progress-bar':
      return <ProgressPlay />
    case 'empty-state':
      return <EmptyPlay />
    case 'status-badge':
      return <BadgePlay />
    case 'item-row':
      return <ItemRowPlay />
    case 'planning-card':
      return <PlanningPlay />
    case 'avatar':
      return <AvatarPlay />
    case 'data-table':
      return <TablePlay />
    case 'inspector-panel':
      return <InspectorPlay />
    default:
      return null
  }
}

export const librarySlugs = new Set([
  'icon-button', 'checkbox', 'radio-group', 'text-area', 'date-field', 'nav-item', 'menu', 'toast', 'inline-alert',
  'tooltip', 'progress-bar', 'empty-state', 'status-badge', 'item-row', 'planning-card', 'avatar', 'data-table', 'inspector-panel',
])
