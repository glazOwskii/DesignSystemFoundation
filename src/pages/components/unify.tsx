import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import {
  Bell,
  BookOpen,
  Building2,
  ChevronDown,
  Filter,
  HelpCircle,
  History,
  LayoutGrid,
  LogOut,
  MessageSquare,
  MoreVertical,
  Play,
  Plus,
  RefreshCw,
  Search,
  Settings,
  X,
  Check,
  Users,
  Pause,
} from 'lucide-react'
import { Badge } from './library'

/*
 * Components that unify Saga and Mimir (from the product comparison board).
 * Static previews for cards and interactive playgrounds for the preview dialog and
 * component page. Accent colors read from --accent / --on-accent.
 */

const ring = 'outline-none focus-visible:ring-2 focus-visible:ring-[#6bc9d6]/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1923]'
const press = 'transition-[background-color,border-color,color,transform,filter] duration-[120ms] active:scale-[0.97]'
const panel = 'rounded-[12px] border-[1.5px] border-[rgba(181,195,205,0.22)] bg-[#1b2730]'
const t13 = 'font-inter text-[13px] leading-[18px] text-[#eff0f0]'
const meta = 'font-inter text-[11px] leading-[14px] text-[#9eabb3]'
const fieldCls = 'rounded-[8px] border border-[#63727c] bg-[#202f39] font-inter text-[13px] text-[#eff0f0] outline-none placeholder:text-[#8e9da6] focus:border-[var(--accent)]'

/* Shared bits --------------------------------------------------------- */

function Initials({ text, size = 26, tone = '#2b6f7a' }: { text: string; size?: number; tone?: string }) {
  return (
    <span className="grid shrink-0 place-items-center rounded-full font-inter-semi font-semibold text-[#eff0f0]" style={{ width: size, height: size, backgroundColor: tone, fontSize: size * 0.4 }}>
      {text}
    </span>
  )
}

function Count({ n }: { n: number }) {
  if (!n) return null
  return <span className="absolute -top-[5px] -right-[6px] grid h-[15px] min-w-[15px] place-items-center rounded-full bg-[#ff5580] px-[3px] font-inter-semi text-[9px] font-semibold text-white">{n > 99 ? '99+' : n}</span>
}

function Thumb({ hue, duration, className = '' }: { hue: number; duration?: string; className?: string }) {
  return (
    <span className={`relative block overflow-hidden rounded-[6px] ${className}`} style={{ background: `linear-gradient(135deg, hsl(${hue} 35% 38%), hsl(${hue + 40} 30% 18%))` }}>
      <span className="absolute inset-x-0 bottom-0 h-1/2" style={{ background: `linear-gradient(to top, hsl(${hue + 20} 25% 14% / 0.9), transparent)` }} />
      <span className="absolute top-[22%] left-[18%] size-[22%] rounded-full" style={{ background: `hsl(${hue + 10} 45% 70% / 0.55)` }} />
      {duration ? <span className="absolute right-[4px] bottom-[4px] rounded-[3px] bg-black/70 px-[4px] font-inter text-[10px] leading-[14px] text-white">{duration}</span> : null}
    </span>
  )
}

function ProductMark({ product }: { product: 'Saga' | 'Mimir' }) {
  return <span className="grid size-[22px] shrink-0 place-items-center rounded-[5px] bg-[var(--accent)] font-inter-semi text-[12px] font-semibold text-[var(--on-accent)]">{product[0]}</span>
}

function useOutside<T extends HTMLElement>(open: boolean, close: () => void) {
  const ref = useRef<T>(null)
  useEffect(() => {
    if (!open) return
    const onDown = (e: PointerEvent) => {
      if (!ref.current?.contains(e.target as Node)) close()
    }
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && close()
    document.addEventListener('pointerdown', onDown)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onDown)
      document.removeEventListener('keydown', onKey)
    }
  }, [open, close])
  return ref
}

function clock(tz?: string) {
  return new Intl.DateTimeFormat('en-GB', { hour: '2-digit', minute: '2-digit', timeZone: tz }).format(new Date())
}

/* App top bar --------------------------------------------------------- */

function TopBar({ product, onProduct, query, onQuery, unread, onBell, interactive }: {
  product: 'Saga' | 'Mimir'
  onProduct?: () => void
  query?: string
  onQuery?: (v: string) => void
  unread: number
  onBell?: () => void
  interactive?: boolean
}) {
  const [, tick] = useState(0)
  useEffect(() => {
    if (!interactive) return
    const t = window.setInterval(() => tick((n) => n + 1), 30000)
    return () => window.clearInterval(t)
  }, [interactive])
  return (
    <span className="flex h-[44px] w-[340px] items-center gap-[8px] rounded-[10px] border border-white/[0.08] bg-[#0b1b25] px-[8px]">
      {onProduct ? (
        <button type="button" onClick={onProduct} title="Switch product" className={`flex items-center gap-[4px] rounded-[6px] p-[2px] hover:bg-white/[0.06] ${ring}`}>
          <ProductMark product={product} />
          <ChevronDown size={12} className="text-[#9eabb3]" />
        </button>
      ) : (
        <ProductMark product={product} />
      )}
      <span className="flex h-[28px] min-w-0 flex-1 items-center gap-[6px] rounded-[7px] border border-[#3f4d57] bg-white/[0.03] px-[8px] focus-within:border-[var(--accent)]">
        <Search size={13} className="shrink-0 text-[#9eabb3]" />
        {onQuery ? (
          <input value={query} onChange={(e) => onQuery(e.target.value)} placeholder={product === 'Mimir' ? 'Search the archive' : 'Search stories'} aria-label="Search" className="min-w-0 flex-1 bg-transparent font-inter text-[12px] text-[#eff0f0] outline-none placeholder:text-[#8e9da6]" />
        ) : (
          <span className="flex-1 truncate font-inter text-[12px] text-[#8e9da6]">{product === 'Mimir' ? 'Search the archive' : 'Search stories'}</span>
        )}
        <span className="rounded-[4px] border border-white/15 px-[3px] font-inter text-[9px] text-[#8e9da6]">⌘K</span>
      </span>
      <span className="flex flex-col items-end font-inter text-[10px] leading-[12px] tabular-nums">
        <span className="text-[#eff0f0]">{interactive ? clock() : '15:09'}</span>
        <span className="text-[#9eabb3]">{interactive ? clock('America/New_York') : '09:09'} EST</span>
      </span>
      {onBell ? (
        <button type="button" onClick={onBell} aria-label={`Notifications, ${unread} unread`} className={`relative grid size-[26px] place-items-center rounded-[6px] text-[#b8c2c9] hover:bg-white/[0.06] ${ring}`}>
          <Bell size={15} />
          <Count n={unread} />
        </button>
      ) : (
        <span className="relative grid size-[26px] place-items-center text-[#b8c2c9]">
          <Bell size={15} />
          <Count n={unread} />
        </span>
      )}
      <Initials text="JK" />
    </span>
  )
}

function TopBarPlay() {
  const [product, setProduct] = useState<'Saga' | 'Mimir'>('Saga')
  const [query, setQuery] = useState('')
  const [unread, setUnread] = useState(12)
  return (
    <span className="flex flex-col items-center gap-[10px]">
      <TopBar interactive product={product} onProduct={() => setProduct((p) => (p === 'Saga' ? 'Mimir' : 'Saga'))} query={query} onQuery={setQuery} unread={unread} onBell={() => setUnread(0)} />
      <span className={meta}>{query ? `Searching ${product} for “${query}”` : 'Switch product, search, or open notifications'}</span>
    </span>
  )
}

/* Workspace tabs ------------------------------------------------------ */

const allTabs = ['Daily Rundowns', 'UK Office', 'Norway Office', 'Breaking Stories', 'US Office', 'Instances']

function TabsBar({ tabs, active, visible = 3, onSelect, onClose, onAdd, overflowOpen, onOverflow }: {
  tabs: string[]
  active: string
  visible?: number
  onSelect?: (t: string) => void
  onClose?: (t: string) => void
  onAdd?: () => void
  overflowOpen?: boolean
  onOverflow?: () => void
}) {
  const shown = tabs.slice(0, visible)
  const hidden = tabs.slice(visible)
  if (!shown.includes(active) && tabs.includes(active)) shown[shown.length - 1] = active
  return (
    <span className="relative flex h-[34px] w-[340px] items-end gap-[2px] border-b border-white/[0.1] px-[4px]">
      {shown.map((t) => {
        const on = t === active
        const cls = `group relative flex h-[30px] max-w-[110px] items-center gap-[6px] rounded-t-[6px] px-[9px] font-inter text-[12px] whitespace-nowrap transition-colors ${on ? 'bg-[#1b2730] text-[#eff0f0]' : 'text-[#9eabb3] hover:text-[#eff0f0]'}`
        return (
          <span key={t} className={cls}>
            {onSelect ? (
              <button type="button" role="tab" aria-selected={on} onClick={() => onSelect(t)} className={`truncate ${ring} rounded-[3px]`}>
                {t}
              </button>
            ) : (
              <span className="truncate">{t}</span>
            )}
            {onClose && on ? (
              <button type="button" aria-label={`Close ${t}`} onClick={() => onClose(t)} className="grid size-[14px] place-items-center rounded-[3px] text-[#9eabb3] hover:bg-white/10">
                <X size={10} />
              </button>
            ) : null}
            {on ? <span className="absolute inset-x-[6px] bottom-0 h-[2px] rounded-full bg-[var(--accent)]" /> : null}
          </span>
        )
      })}
      {onAdd ? (
        <button type="button" onClick={onAdd} aria-label="New workspace" className={`mb-[4px] grid size-[22px] place-items-center rounded-[5px] text-[#9eabb3] hover:bg-white/10 ${ring}`}>
          <Plus size={13} />
        </button>
      ) : (
        <span className="mb-[4px] grid size-[22px] place-items-center text-[#9eabb3]"><Plus size={13} /></span>
      )}
      {hidden.length ? (
        onOverflow ? (
          <button type="button" aria-expanded={overflowOpen} onClick={onOverflow} className={`mb-[4px] ml-auto rounded-[5px] px-[6px] py-[2px] font-inter-semi text-[12px] font-semibold text-[#f5b94a] hover:bg-white/10 ${ring}`}>
            +{hidden.length}
          </button>
        ) : (
          <span className="mb-[4px] ml-auto px-[6px] py-[2px] font-inter-semi text-[12px] font-semibold text-[#f5b94a]">+{hidden.length}</span>
        )
      ) : null}
      {overflowOpen && hidden.length ? (
        <span role="menu" className="absolute top-[36px] right-0 z-20 flex w-[160px] flex-col rounded-[10px] border border-white/10 bg-[#1b2730] p-[4px] shadow-[0_12px_24px_rgba(0,0,0,0.4)]">
          {hidden.map((t) => (
            <button key={t} type="button" role="menuitem" onClick={() => onSelect?.(t)} className={`rounded-[6px] px-[8px] py-[6px] text-left ${t13} hover:bg-white/[0.06]`}>
              {t}
            </button>
          ))}
        </span>
      ) : null}
    </span>
  )
}

function TabsPlay() {
  const [tabs, setTabs] = useState(allTabs)
  const [active, setActive] = useState('Daily Rundowns')
  const [overflow, setOverflow] = useState(false)
  const ref = useOutside<HTMLSpanElement>(overflow, () => setOverflow(false))
  return (
    <span ref={ref} className="flex flex-col items-center gap-[10px]">
      <TabsBar
        tabs={tabs}
        active={active}
        onSelect={(t) => {
          // Bring a tab from the overflow to the front.
          setTabs((list) => (list.indexOf(t) >= 3 ? [t, ...list.filter((x) => x !== t)] : list))
          setActive(t)
          setOverflow(false)
        }}
        onClose={(t) => {
          setTabs((list) => {
            const next = list.filter((x) => x !== t)
            setActive(next[0] ?? '')
            return next
          })
        }}
        onAdd={() => {
          const name = `Workspace ${tabs.length + 1}`
          setTabs((list) => [name, ...list])
          setActive(name)
        }}
        overflowOpen={overflow}
        onOverflow={() => setOverflow((v) => !v)}
      />
      <span className={meta}>Select, close (×), add (+) or open the overflow</span>
    </span>
  )
}

/* User menu ------------------------------------------------------------ */

const menuSections: { icon: typeof Settings; label: string; meta?: string }[][] = [
  [
    { icon: Settings, label: 'Settings' },
    { icon: Building2, label: 'My organization' },
  ],
  [
    { icon: HelpCircle, label: 'Help center' },
    { icon: BookOpen, label: 'Documentation' },
    { icon: MessageSquare, label: 'Send us feedback' },
  ],
  [{ icon: History, label: 'Change log', meta: 'Up to date' }],
]

function UserMenuView({ onSelect }: { onSelect?: (label: string) => void }) {
  return (
    <span role="menu" className={`flex w-[230px] flex-col p-[5px] text-left shadow-[0_12px_28px_rgba(0,0,0,0.4)] ${panel}`}>
      <span className="flex items-center gap-[9px] px-[8px] py-[8px]">
        <Initials text="JK" size={30} />
        <span className="min-w-0">
          <span className="block font-inter-semi text-[13px] font-semibold text-[#eff0f0]">Jakub Krata</span>
          <span className={`${meta} block truncate`}>jakub@saganews.app</span>
        </span>
      </span>
      {menuSections.map((section, i) => (
        <span key={i} className="flex flex-col border-t border-white/[0.08] py-[4px]">
          {section.map(({ icon: I, label, meta: m }) => {
            const inner = (
              <>
                <I size={14} className="text-[#9eabb3]" />
                <span className="flex-1">{label}</span>
                {m ? <span className={meta}>{m}</span> : null}
              </>
            )
            const cls = `flex items-center gap-[9px] rounded-[6px] px-[8px] py-[6px] text-left ${t13}`
            return onSelect ? (
              <button key={label} type="button" role="menuitem" onClick={() => onSelect(label)} className={`${cls} hover:bg-white/[0.06] ${ring}`}>
                {inner}
              </button>
            ) : (
              <span key={label} className={cls}>{inner}</span>
            )
          })}
        </span>
      ))}
      <span className="border-t border-white/[0.08] pt-[4px]">
        {onSelect ? (
          <button type="button" role="menuitem" onClick={() => onSelect('Log out')} className={`flex w-full items-center gap-[9px] rounded-[6px] px-[8px] py-[6px] text-left ${t13} hover:bg-white/[0.06] ${ring}`}>
            <LogOut size={14} className="text-[#9eabb3]" /> Log out
          </button>
        ) : (
          <span className={`flex items-center gap-[9px] px-[8px] py-[6px] ${t13}`}><LogOut size={14} className="text-[#9eabb3]" /> Log out</span>
        )}
        <span className={`${meta} block px-[8px] pt-[4px] pb-[3px]`}>Saga v1.81.1 · Tandem shell</span>
      </span>
    </span>
  )
}

function UserMenuPlay() {
  const [open, setOpen] = useState(true)
  const [last, setLast] = useState<string | null>(null)
  const [signedOut, setSignedOut] = useState(false)
  const ref = useOutside<HTMLSpanElement>(open, () => setOpen(false))
  if (signedOut)
    return (
      <span className="flex flex-col items-center gap-[8px]">
        <span className={t13}>You are signed out</span>
        <button type="button" onClick={() => { setSignedOut(false); setLast(null) }} className={`rounded-[8px] bg-[var(--accent)] px-[14px] py-[6px] font-inter-semi text-[13px] font-semibold text-[var(--on-accent)] ${press} ${ring}`}>
          Sign in again
        </button>
      </span>
    )
  return (
    <span ref={ref} className="relative flex flex-col items-center gap-[8px]">
      <button type="button" aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen((v) => !v)} className={`rounded-full ${open ? 'ring-2 ring-[var(--accent)]' : ''} ${ring}`}>
        <Initials text="JK" size={32} />
      </button>
      {open ? (
        <UserMenuView
          onSelect={(l) => {
            setOpen(false)
            if (l === 'Log out') setSignedOut(true)
            else setLast(l)
          }}
        />
      ) : (
        <span className={meta}>{last ? `Opened “${last}”` : 'Click the avatar'}</span>
      )}
    </span>
  )
}

/* Form dialog ---------------------------------------------------------- */

function DialogCard({ title, setTitle, product, setProduct, invalid, onCancel, onSubmit, interactive }: {
  title: string
  setTitle?: (v: string) => void
  product: string
  setProduct?: (v: string) => void
  invalid?: boolean
  onCancel?: () => void
  onSubmit?: () => void
  interactive?: boolean
}) {
  return (
    <span role={interactive ? 'dialog' : undefined} aria-label={interactive ? 'Create new story' : undefined} className={`flex w-[280px] flex-col text-left shadow-[0_16px_40px_rgba(0,0,0,0.45)] ${panel} bg-[#1f2a34]`}>
      <span className="flex items-center justify-between border-b border-white/[0.08] px-[12px] py-[9px]">
        <span className="font-inter-semi text-[13px] font-semibold text-[#eff0f0]">Create new story</span>
        {onCancel ? (
          <button type="button" onClick={onCancel} aria-label="Close" className={`grid size-[20px] place-items-center rounded-[5px] text-[#9eabb3] hover:bg-white/10 ${ring}`}><X size={12} /></button>
        ) : (
          <X size={12} className="text-[#9eabb3]" />
        )}
      </span>
      <span className="flex flex-col gap-[9px] px-[12px] py-[10px]">
        <label className="flex flex-col gap-[4px]">
          <span className="font-inter-semi text-[11px] font-semibold text-[#dce2e5]">
            Story title <span className="text-[#9eabb3]">(required)</span>
          </span>
          {setTitle ? (
            <input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Type title here…" aria-invalid={invalid} className={`${fieldCls} h-[28px] px-[8px] ${invalid ? 'border-[#ff5580] focus:border-[#ff5580]' : ''}`} />
          ) : (
            <span className={`${fieldCls} flex h-[28px] items-center px-[8px] text-[#8e9da6]`}>Type title here…</span>
          )}
          {invalid ? <span className="font-inter text-[11px] text-[#ff8eab]">Add a title to create the story.</span> : null}
        </label>
        <label className="flex flex-col gap-[4px]">
          <span className="font-inter-semi text-[11px] font-semibold text-[#dce2e5]">Product</span>
          {setProduct ? (
            <select value={product} onChange={(e) => setProduct(e.target.value)} className={`${fieldCls} h-[28px] px-[6px] [color-scheme:dark]`}>
              <option>Saga</option>
              <option>Mimir</option>
            </select>
          ) : (
            <span className={`${fieldCls} flex h-[28px] items-center justify-between px-[8px]`}>{product}<ChevronDown size={12} className="text-[#9eabb3]" /></span>
          )}
        </label>
      </span>
      <span className="flex justify-end gap-[6px] border-t border-white/[0.08] px-[12px] py-[9px]">
        {onCancel ? (
          <button type="button" onClick={onCancel} className={`rounded-[7px] border border-[rgba(181,195,205,0.4)] px-[10px] py-[4px] font-inter-semi text-[12px] font-semibold text-[#eff0f0] hover:bg-white/[0.06] ${press} ${ring}`}>Cancel</button>
        ) : (
          <span className="rounded-[7px] border border-[rgba(181,195,205,0.4)] px-[10px] py-[4px] font-inter-semi text-[12px] font-semibold text-[#eff0f0]">Cancel</span>
        )}
        {onSubmit ? (
          <button type="button" onClick={onSubmit} className={`rounded-[7px] bg-[var(--accent)] px-[10px] py-[4px] font-inter-semi text-[12px] font-semibold text-[var(--on-accent)] hover:brightness-110 ${press} ${ring}`}>Create story</button>
        ) : (
          <span className="rounded-[7px] bg-[var(--accent)] px-[10px] py-[4px] font-inter-semi text-[12px] font-semibold text-[var(--on-accent)]">Create story</span>
        )}
      </span>
    </span>
  )
}

function FakePage() {
  return (
    <span aria-hidden className="absolute inset-0 flex flex-col gap-[8px] p-[12px]">
      <span className="h-[12px] w-1/2 rounded-[3px] bg-[#465560]" />
      {[0, 1, 2, 3].map((i) => (
        <span key={i} className="flex gap-[8px]">
          <span className="h-[26px] w-[40px] rounded-[4px] bg-[#34434e]" />
          <span className="h-[26px] flex-1 rounded-[4px] bg-[#2a3843]" />
        </span>
      ))}
    </span>
  )
}

function FormDialogPlay() {
  const [open, setOpen] = useState(true)
  const [title, setTitle] = useState('')
  const [product, setProduct] = useState('Saga')
  const [tried, setTried] = useState(false)
  const [created, setCreated] = useState<string | null>(null)
  const invalid = tried && !title.trim()
  return (
    <span className="relative block h-[260px] w-[340px] overflow-hidden rounded-[12px] border border-white/10 bg-[#1f2a34]">
      <FakePage />
      {open ? (
        <span className="absolute inset-0 grid place-items-center bg-[rgba(11,27,37,0.6)] backdrop-blur-[8px]">
          <DialogCard
            interactive
            title={title}
            setTitle={setTitle}
            product={product}
            setProduct={setProduct}
            invalid={invalid}
            onCancel={() => { setOpen(false); setTried(false) }}
            onSubmit={() => {
              setTried(true)
              if (!title.trim()) return
              setCreated(title.trim())
              setOpen(false)
              setTitle('')
              setTried(false)
            }}
          />
        </span>
      ) : (
        <span className="absolute inset-0 grid place-items-center">
          <span className="flex flex-col items-center gap-[8px] rounded-[10px] bg-[#1b2730]/90 px-[14px] py-[12px]">
            {created ? <span className={t13}>Created “{created}” in {product}</span> : null}
            <button type="button" onClick={() => setOpen(true)} className={`flex items-center gap-[6px] rounded-[8px] bg-[var(--accent)] px-[12px] py-[6px] font-inter-semi text-[13px] font-semibold text-[var(--on-accent)] ${press} ${ring}`}>
              <Plus size={14} /> Create new…
            </button>
          </span>
        </span>
      )}
    </span>
  )
}

/* Widget shell ---------------------------------------------------------- */

const assets = [
  { title: 'France G7 Foreign Ministers', meta: '9 Nov · 8.2 MB', hue: 205, d: '0:41' },
  { title: 'UK Russell Brand father', meta: '9 Nov · 64.1 KB', hue: 25, d: '1:12' },
  { title: 'Japan Vietnam', meta: '9 Nov · 34.9 KB', hue: 150, d: '0:58' },
]

function WidgetView({ query, onQuery, collapsed, onCollapse, spinning, onRefresh }: {
  query?: string
  onQuery?: (v: string) => void
  collapsed?: boolean
  onCollapse?: () => void
  spinning?: boolean
  onRefresh?: () => void
}) {
  const rows = assets.filter((a) => !query || a.title.toLowerCase().includes(query.toLowerCase()))
  const iconBtn = `grid size-[22px] place-items-center rounded-[5px] text-[#9eabb3] hover:bg-white/10 ${ring}`
  return (
    <span className={`flex w-[290px] flex-col overflow-hidden text-left ${panel}`}>
      <span className="flex items-center gap-[7px] border-b border-white/[0.08] px-[10px] py-[7px]">
        <LayoutGrid size={14} className="text-[#9eabb3]" />
        <span className="flex-1 font-inter-semi text-[13px] font-semibold text-[#eff0f0]">Assets widget</span>
        {onRefresh ? (
          <button type="button" aria-label="Refresh" onClick={onRefresh} className={iconBtn}><RefreshCw size={12} className={spinning ? 'animate-spin' : ''} /></button>
        ) : (
          <span className="grid size-[22px] place-items-center text-[#9eabb3]"><RefreshCw size={12} /></span>
        )}
        <span className="grid size-[22px] place-items-center text-[#9eabb3]"><Filter size={12} /></span>
        {onCollapse ? (
          <button type="button" aria-label={collapsed ? 'Expand widget' : 'Collapse widget'} aria-expanded={!collapsed} onClick={onCollapse} className={iconBtn}>
            <ChevronDown size={13} className={`transition-transform ${collapsed ? '-rotate-90' : ''}`} />
          </button>
        ) : (
          <span className="grid size-[22px] place-items-center text-[#9eabb3]"><MoreVertical size={12} /></span>
        )}
      </span>
      {collapsed ? null : (
        <span className="flex flex-col gap-[6px] p-[8px]">
          <span className="flex h-[26px] items-center gap-[6px] rounded-[6px] border border-white/10 bg-black/15 px-[7px]">
            <Search size={12} className="text-[#9eabb3]" />
            {onQuery ? (
              <input value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Search here…" aria-label="Search assets" className="min-w-0 flex-1 bg-transparent font-inter text-[12px] text-[#eff0f0] outline-none placeholder:text-[#8e9da6]" />
            ) : (
              <span className="font-inter text-[12px] text-[#8e9da6]">Search here…</span>
            )}
          </span>
          {rows.map((a) => (
            <span key={a.title} className="flex items-center gap-[8px] rounded-[6px] px-[2px] py-[2px] hover:bg-white/[0.04]">
              <Thumb hue={a.hue} className="h-[30px] w-[46px] shrink-0" />
              <span className="min-w-0">
                <span className={`${t13} block truncate`}>{a.title}</span>
                <span className={`${meta} block`}>{a.meta}</span>
              </span>
            </span>
          ))}
          {rows.length === 0 ? <span className={`${meta} px-[4px] py-[6px]`}>No assets match.</span> : null}
        </span>
      )}
    </span>
  )
}

function WidgetPlay() {
  const [query, setQuery] = useState('')
  const [collapsed, setCollapsed] = useState(false)
  const [spinning, setSpinning] = useState(false)
  return (
    <WidgetView
      query={query}
      onQuery={setQuery}
      collapsed={collapsed}
      onCollapse={() => setCollapsed((v) => !v)}
      spinning={spinning}
      onRefresh={() => {
        setSpinning(true)
        window.setTimeout(() => setSpinning(false), 900)
      }}
    />
  )
}

/* Accordion ------------------------------------------------------------- */

const sections = [
  { id: 'members', title: 'Members', count: 1, body: 'Jakub Krata · Creator' },
  { id: 'metadata', title: 'Metadata', body: 'Genres, origin, language and bureau.' },
  { id: 'distribution', title: 'Distribution', body: 'TV · 3, CMS · 1' },
]

function AccordionView({ open, onToggle }: { open: string[]; onToggle?: (id: string) => void }) {
  return (
    <span className={`flex w-[270px] flex-col overflow-hidden text-left ${panel}`}>
      {sections.map((s, i) => {
        const isOpen = open.includes(s.id)
        const head = (
          <>
            <ChevronDown size={13} className={`text-[#9eabb3] transition-transform ${isOpen ? '' : '-rotate-90'}`} />
            <span className="flex-1 font-inter-semi text-[13px] font-semibold text-[#eff0f0]">{s.title}</span>
            {s.count ? <span className={meta}>{s.count}</span> : null}
          </>
        )
        const cls = `flex w-full items-center gap-[7px] px-[10px] py-[8px] text-left ${i ? 'border-t border-white/[0.08]' : ''}`
        return (
          <span key={s.id} className="block">
            {onToggle ? (
              <button type="button" aria-expanded={isOpen} onClick={() => onToggle(s.id)} className={`${cls} hover:bg-white/[0.04] ${ring}`}>{head}</button>
            ) : (
              <span className={cls}>{head}</span>
            )}
            {isOpen ? <span className={`${meta} block px-[30px] pb-[9px] text-[12px] text-[#b2bec8]`}>{s.body}</span> : null}
          </span>
        )
      })}
    </span>
  )
}

function AccordionPlay() {
  const [open, setOpen] = useState<string[]>(['members'])
  return <AccordionView open={open} onToggle={(id) => setOpen((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))} />
}

/* Member picker --------------------------------------------------------- */

type Member = { name: string; kind: 'Person' | 'Team'; role?: string; tone: string }
const directory: Member[] = [
  { name: 'Kari Hansen', kind: 'Person', tone: '#5b4a8a' },
  { name: 'Ola Nordmann', kind: 'Person', tone: '#2b5f8a' },
  { name: 'Foreign desk', kind: 'Team', tone: '#3f6b2b' },
  { name: 'Video editors', kind: 'Team', tone: '#7a5a2b' },
]

function initialsOf(name: string) {
  return name.split(' ').map((p) => p[0]).join('').slice(0, 2).toUpperCase()
}

function MemberRow({ m, onRemove }: { m: Member; onRemove?: () => void }) {
  return (
    <span className="flex items-center gap-[8px] px-[2px] py-[3px]">
      {m.kind === 'Team' ? <span className="grid size-[24px] place-items-center rounded-[6px]" style={{ backgroundColor: m.tone }}><Users size={12} className="text-white" /></span> : <Initials text={initialsOf(m.name)} size={24} tone={m.tone} />}
      <span className={`${t13} flex-1 truncate`}>{m.name}</span>
      <span className={meta}>{m.role ?? m.kind}</span>
      {onRemove ? (
        <button type="button" onClick={onRemove} aria-label={`Remove ${m.name}`} className={`grid size-[18px] place-items-center rounded-[4px] text-[#9eabb3] hover:bg-white/10 ${ring}`}><X size={11} /></button>
      ) : null}
    </span>
  )
}

function MemberPickerView({ members, query, onQuery, suggestions, onAdd, onRemove, restricted, onRestrict }: {
  members: Member[]
  query?: string
  onQuery?: (v: string) => void
  suggestions?: Member[]
  onAdd?: (m: Member) => void
  onRemove?: (m: Member) => void
  restricted?: boolean
  onRestrict?: () => void
}) {
  return (
    <span className={`relative flex w-[270px] flex-col gap-[7px] p-[10px] text-left ${panel}`}>
      {onQuery ? (
        <input value={query} onChange={(e) => onQuery(e.target.value)} placeholder="Add people, teams or departments…" aria-label="Add members" className={`${fieldCls} h-[28px] px-[8px]`} />
      ) : (
        <span className={`${fieldCls} flex h-[28px] items-center px-[8px] text-[#8e9da6]`}>Add people, teams or departments…</span>
      )}
      {suggestions && suggestions.length ? (
        <span role="listbox" className="absolute top-[42px] right-[10px] left-[10px] z-20 flex flex-col rounded-[8px] border border-white/10 bg-[#0f1820] p-[4px] shadow-[0_12px_24px_rgba(0,0,0,0.4)]">
          {suggestions.map((m) => (
            <button key={m.name} type="button" role="option" aria-selected={false} onClick={() => onAdd?.(m)} className={`rounded-[6px] px-[4px] text-left hover:bg-white/[0.06] ${ring}`}>
              <MemberRow m={m} />
            </button>
          ))}
        </span>
      ) : null}
      <span className="flex flex-col">
        {members.map((m) => (
          <MemberRow key={m.name} m={m} onRemove={onRemove && m.role !== 'Creator' ? () => onRemove(m) : undefined} />
        ))}
      </span>
      <label className={`flex items-center gap-[7px] ${meta} text-[12px] text-[#b2bec8] ${onRestrict ? 'cursor-pointer' : ''}`}>
        {onRestrict ? <input type="checkbox" checked={restricted} onChange={onRestrict} className="size-[14px] accent-[var(--accent)]" /> : <span className="size-[13px] rounded-[3px] border border-[rgba(181,195,205,0.4)]" />}
        Restrict access to members only
      </label>
    </span>
  )
}

function MemberPickerPlay() {
  const [members, setMembers] = useState<Member[]>([{ name: 'Jakub Krata', kind: 'Person', role: 'Creator', tone: '#2b6f7a' }])
  const [query, setQuery] = useState('')
  const [restricted, setRestricted] = useState(false)
  const suggestions = query.trim()
    ? directory.filter((d) => d.name.toLowerCase().includes(query.toLowerCase()) && !members.some((m) => m.name === d.name))
    : []
  return (
    <MemberPickerView
      members={members}
      query={query}
      onQuery={setQuery}
      suggestions={suggestions}
      onAdd={(m) => { setMembers((list) => [...list, { ...m, role: m.kind === 'Team' ? 'Team' : 'Editor' }]); setQuery('') }}
      onRemove={(m) => setMembers((list) => list.filter((x) => x.name !== m.name))}
      restricted={restricted}
      onRestrict={() => setRestricted((v) => !v)}
    />
  )
}

/* Channel picker -------------------------------------------------------- */

const channels = [
  { id: 'x', label: 'X', glyph: 'X', bg: '#000000' },
  { id: 'tiktok', label: 'TikTok', glyph: 'T', bg: '#111111' },
  { id: 'cms', label: 'CMS', glyph: 'C', bg: '#c2410c' },
  { id: 'instagram', label: 'Instagram', glyph: 'I', bg: '#c13584' },
  { id: 'facebook', label: 'Facebook', glyph: 'f', bg: '#1877f2' },
  { id: 'bluesky', label: 'Bluesky', glyph: 'B', bg: '#0a7aff' },
  { id: 'linear', label: 'Linear', glyph: 'L', bg: '#e11d48' },
  { id: 'audio', label: 'Audio', glyph: 'A', bg: '#8b18ee' },
]

function ChannelView({ selected, onToggle }: { selected: string[]; onToggle?: (id: string) => void }) {
  return (
    <span className="flex w-[280px] flex-col gap-[8px]">
      <span className="flex flex-wrap gap-[6px]">
        {channels.map((c) => {
          const on = selected.includes(c.id)
          const inner = (
            <>
              <span className="grid size-[16px] place-items-center rounded-[4px] font-inter-semi text-[10px] font-semibold text-white" style={{ backgroundColor: c.bg }}>{c.glyph}</span>
              {c.label}
              {on ? <Check size={11} strokeWidth={2.5} /> : null}
            </>
          )
          const cls = `flex h-[26px] items-center gap-[6px] rounded-[7px] border px-[7px] font-inter text-[12px] transition-colors ${on ? 'border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_16%,transparent)] text-[#eff0f0]' : 'border-white/[0.14] text-[#b2bec8]'}`
          return onToggle ? (
            <button key={c.id} type="button" aria-pressed={on} onClick={() => onToggle(c.id)} className={`${cls} hover:border-white/30 ${ring}`}>{inner}</button>
          ) : (
            <span key={c.id} className={cls}>{inner}</span>
          )
        })}
      </span>
      <span className={meta}>{selected.length} instance{selected.length === 1 ? '' : 's'} selected</span>
    </span>
  )
}

function ChannelPlay() {
  const [selected, setSelected] = useState(['cms', 'tiktok'])
  return <ChannelView selected={selected} onToggle={(id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))} />
}

/* Facet filter ---------------------------------------------------------- */

const facets = [
  { id: 'video', label: 'Video', count: 3300 },
  { id: 'image', label: 'Image', count: 6700 },
  { id: 'audio', label: 'Audio', count: 474 },
  { id: 'file', label: 'File', count: 333 },
  { id: 'sequence', label: 'Sequence', count: 11 },
]
const fmt = (n: number) => (n >= 1000 ? `${(n / 1000).toFixed(1).replace('.0', '')}K` : `${n}`)

function FacetView({ selected, onToggle }: { selected: string[]; onToggle?: (id: string) => void }) {
  const total = facets.filter((f) => selected.includes(f.id)).reduce((n, f) => n + f.count, 0)
  return (
    <span className={`flex w-[230px] flex-col p-[8px] text-left ${panel}`}>
      <span className="flex items-center gap-[6px] px-[4px] pb-[6px]">
        <Filter size={12} className="text-[#9eabb3]" />
        <span className="flex-1 font-inter-semi text-[12px] font-semibold text-[#eff0f0]">Assets</span>
        <span className={meta}>{fmt(total)} items</span>
      </span>
      {facets.map((f) => {
        const on = selected.includes(f.id)
        const inner = (
          <>
            <span className={`grid size-[14px] shrink-0 place-items-center rounded-[3px] border ${on ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]' : 'border-[rgba(181,195,205,0.4)]'}`}>{on ? <Check size={10} strokeWidth={3} /> : null}</span>
            <span className={`${t13} flex-1`}>{f.label}</span>
            <span className={`${meta} tabular-nums`}>{fmt(f.count)}</span>
          </>
        )
        const cls = 'flex items-center gap-[8px] rounded-[6px] px-[4px] py-[4px]'
        return onToggle ? (
          <button key={f.id} type="button" role="checkbox" aria-checked={on} onClick={() => onToggle(f.id)} className={`${cls} text-left hover:bg-white/[0.05] ${ring}`}>{inner}</button>
        ) : (
          <span key={f.id} className={cls}>{inner}</span>
        )
      })}
    </span>
  )
}

function FacetPlay() {
  const [selected, setSelected] = useState(['video', 'image', 'audio', 'file'])
  return <FacetView selected={selected} onToggle={(id) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]))} />
}

/* Media asset ------------------------------------------------------------ */

function MediaCard({ selected, onSelect, playing, progress, onPlay }: { selected?: boolean; onSelect?: () => void; playing?: boolean; progress?: number; onPlay?: () => void }) {
  return (
    <span className={`group flex w-[220px] flex-col overflow-hidden rounded-[12px] border-[1.5px] bg-[#263441] text-left transition-colors ${selected ? 'border-[var(--accent)]' : 'border-[rgba(181,195,205,0.22)]'}`}>
      <span className="relative block">
        <Thumb hue={205} duration={playing ? undefined : '0:41'} className="h-[120px] w-full rounded-none" />
        {onPlay ? (
          <button type="button" onClick={onPlay} aria-label={playing ? 'Pause preview' : 'Play preview'} className={`absolute inset-0 grid place-items-center bg-black/0 transition-colors group-hover:bg-black/25 ${ring}`}>
            <span className={`grid size-[36px] place-items-center rounded-full bg-black/60 text-white transition-opacity ${playing ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-within:opacity-100'}`}>
              {playing ? <Pause size={15} /> : <Play size={15} className="translate-x-[1px]" />}
            </span>
          </button>
        ) : null}
        {progress !== undefined && progress > 0 ? <span className="absolute inset-x-0 bottom-0 h-[3px] bg-black/40"><span className="block h-full bg-[var(--accent)]" style={{ width: `${progress}%` }} /></span> : null}
        {onSelect ? (
          <button type="button" role="checkbox" aria-checked={selected} aria-label="Select asset" onClick={onSelect} className={`absolute top-[6px] left-[6px] grid size-[18px] place-items-center rounded-[4px] border ${selected ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]' : 'border-white/60 bg-black/40 opacity-0 group-hover:opacity-100 focus-visible:opacity-100'} ${ring}`}>
            {selected ? <Check size={11} strokeWidth={3} /> : null}
          </button>
        ) : null}
      </span>
      <span className="flex flex-col gap-[3px] px-[10px] py-[8px]">
        <span className="flex items-center justify-between gap-[6px]">
          <span className={`${t13} truncate font-inter-semi font-semibold`}>France G7 Foreign Ministers (CR)</span>
        </span>
        <span className="flex items-center justify-between">
          <span className={meta}>9 Nov 2026 · 8.2 MB</span>
          <Badge tone="mimir">Video</Badge>
        </span>
      </span>
    </span>
  )
}

function MediaPlay() {
  const [selected, setSelected] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  useEffect(() => {
    if (!playing) return
    const t = window.setInterval(() => setProgress((p) => (p >= 100 ? 0 : p + 2.5)), 100)
    return () => window.clearInterval(t)
  }, [playing])
  return <MediaCard selected={selected} onSelect={() => setSelected((v) => !v)} playing={playing} progress={progress} onPlay={() => setPlaying((v) => !v)} />
}

/* Notification panel ----------------------------------------------------- */

type Note = { id: number; text: string; time: string; unread: boolean; tone: string }
const initialNotes: Note[] = [
  { id: 1, text: 'Kari mentioned you in “Breakfast News”', time: '2 min', unread: true, tone: '#6bc9d6' },
  { id: 2, text: 'Story published to TV and CMS', time: '18 min', unread: true, tone: '#2adfb1' },
  { id: 3, text: 'Rights for bergenport.mov expire in 3 days', time: '1 h', unread: false, tone: '#f5b94a' },
]

function NotesView({ notes, onRead, onReadAll }: { notes: Note[]; onRead?: (id: number) => void; onReadAll?: () => void }) {
  const unread = notes.filter((n) => n.unread).length
  return (
    <span className={`flex w-[270px] flex-col p-[5px] text-left shadow-[0_12px_28px_rgba(0,0,0,0.4)] ${panel}`}>
      <span className="flex items-center justify-between px-[8px] py-[6px]">
        <span className="font-inter-semi text-[13px] font-semibold text-[#eff0f0]">Notifications {unread ? <span className="text-[#9eabb3]">· {unread} new</span> : null}</span>
        {onReadAll && unread ? (
          <button type="button" onClick={onReadAll} className={`rounded-[4px] font-inter text-[11px] text-[var(--accent)] hover:underline ${ring}`}>Mark all as read</button>
        ) : null}
      </span>
      {notes.map((n) => {
        const inner = (
          <>
            <span className="mt-[5px] size-[7px] shrink-0 rounded-full" style={{ backgroundColor: n.unread ? n.tone : 'transparent', boxShadow: n.unread ? 'none' : 'inset 0 0 0 1px rgba(255,255,255,0.2)' }} />
            <span className="min-w-0 flex-1">
              <span className={`block text-[12px] leading-[16px] ${n.unread ? 'font-inter-semi font-semibold text-[#eff0f0]' : 'font-inter text-[#b2bec8]'}`}>{n.text}</span>
              <span className={meta}>{n.time} ago</span>
            </span>
          </>
        )
        const cls = 'flex gap-[8px] rounded-[6px] px-[8px] py-[6px] text-left'
        return onRead ? (
          <button key={n.id} type="button" onClick={() => onRead(n.id)} className={`${cls} hover:bg-white/[0.05] ${ring}`}>{inner}</button>
        ) : (
          <span key={n.id} className={cls}>{inner}</span>
        )
      })}
    </span>
  )
}

function NotesPlay() {
  const [notes, setNotes] = useState(initialNotes)
  const [open, setOpen] = useState(true)
  const ref = useOutside<HTMLSpanElement>(open, () => setOpen(false))
  const unread = notes.filter((n) => n.unread).length
  return (
    <span ref={ref} className="flex flex-col items-center gap-[8px]">
      <button type="button" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-label={`Notifications, ${unread} unread`} className={`relative grid size-[34px] place-items-center rounded-[8px] border border-[rgba(181,195,205,0.3)] text-[#eff0f0] hover:bg-white/[0.06] ${ring}`}>
        <Bell size={16} />
        <Count n={unread} />
      </button>
      {open ? (
        <NotesView notes={notes} onRead={(id) => setNotes((list) => list.map((n) => (n.id === id ? { ...n, unread: false } : n)))} onReadAll={() => setNotes((list) => list.map((n) => ({ ...n, unread: false })))} />
      ) : (
        <button type="button" onClick={() => setNotes(initialNotes)} className={`rounded-[4px] font-inter text-[11px] text-[var(--accent)] hover:underline ${ring}`}>Reset</button>
      )}
    </span>
  )
}

/* Exports ------------------------------------------------------------------ */

export const unifySlugs = new Set([
  'app-top-bar', 'workspace-tabs', 'user-menu', 'form-dialog', 'widget-shell', 'accordion',
  'member-picker', 'channel-picker', 'facet-filter', 'media-asset', 'notification-panel',
])

export function UnifyPreview({ slug }: { slug: string }): ReactNode {
  switch (slug) {
    case 'app-top-bar':
      return <TopBar product="Saga" unread={12} />
    case 'workspace-tabs':
      return <TabsBar tabs={allTabs} active="Daily Rundowns" />
    case 'user-menu':
      return <UserMenuView />
    case 'form-dialog':
      return (
        <span className="relative block h-[230px] w-[320px] overflow-hidden rounded-[12px] bg-[#1f2a34]">
          <FakePage />
          <span className="absolute inset-0 grid place-items-center bg-[rgba(11,27,37,0.6)] backdrop-blur-[4px]">
            <DialogCard title="" product="Saga" />
          </span>
        </span>
      )
    case 'widget-shell':
      return <WidgetView />
    case 'accordion':
      return <AccordionView open={['members']} />
    case 'member-picker':
      return <MemberPickerView members={[{ name: 'Jakub Krata', kind: 'Person', role: 'Creator', tone: '#2b6f7a' }, { name: 'Foreign desk', kind: 'Team', role: 'Team', tone: '#3f6b2b' }]} />
    case 'channel-picker':
      return <ChannelView selected={['cms', 'tiktok', 'instagram']} />
    case 'facet-filter':
      return <FacetView selected={['video', 'image', 'audio', 'file']} />
    case 'media-asset':
      return <MediaCard />
    case 'notification-panel':
      return <NotesView notes={initialNotes} />
    default:
      return null
  }
}

export function UnifyPlayground({ slug }: { slug: string }): ReactNode {
  const map: Record<string, () => ReactNode> = useMemo(
    () => ({
      'app-top-bar': () => <TopBarPlay />,
      'workspace-tabs': () => <TabsPlay />,
      'user-menu': () => <UserMenuPlay />,
      'form-dialog': () => <FormDialogPlay />,
      'widget-shell': () => <WidgetPlay />,
      accordion: () => <AccordionPlay />,
      'member-picker': () => <MemberPickerPlay />,
      'channel-picker': () => <ChannelPlay />,
      'facet-filter': () => <FacetPlay />,
      'media-asset': () => <MediaPlay />,
      'notification-panel': () => <NotesPlay />,
    }),
    [],
  )
  return map[slug]?.() ?? null
}
