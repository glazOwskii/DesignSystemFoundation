import { Icon } from '../Icon'
import { icons } from '../../lib/asset'
import { href } from '../../lib/router'

export type Product = 'saga' | 'mimir'

const primaryNav = [
  { label: 'Home', path: '/', icon: icons.home },
  { label: 'Components', path: '/components', icon: icons.components },
  { label: 'Foundations', path: '/foundations', icon: icons.foundations },
  { label: 'Decisions', path: '/decisions', icon: icons.decisions },
  { label: 'Templates', path: '/templates', icon: icons.templates },
  { label: 'Contribute', path: '/contribute', icon: icons.contribute },
]

function isActive(current: string, path: string) {
  return path === '/' ? current === '/' : current === path || current.startsWith(`${path}/`)
}

function NavLink({
  label,
  path,
  icon,
  current,
  onNavigate,
  iconWidth = 15.673,
  multiline = false,
}: {
  label: string
  path: string
  icon: string
  current: string
  onNavigate?: () => void
  iconWidth?: number
  multiline?: boolean
}) {
  const active = isActive(current, path)
  return (
    <a
      href={href(path)}
      onClick={onNavigate}
      aria-current={active ? 'page' : undefined}
      className={`flex min-h-[31.347px] items-center gap-[10.449px] rounded-[3.483px] px-[11.32px] transition-colors duration-[120ms] ${
        active ? 'bg-selected text-selected-ink' : 'text-nav hover:bg-white/5 hover:text-ink'
      }`}
    >
      <Icon src={icon} width={iconWidth} height={15.673} tint="currentColor" />
      <span className={`type-nav ${multiline ? 'w-[83.592px]' : 'whitespace-nowrap'}`}>{label}</span>
    </a>
  )
}

export function Sidebar({
  current,
  product,
  onProductChange,
  onNavigate,
}: {
  current: string
  product: Product
  onProductChange: (p: Product) => void
  onNavigate?: () => void
}) {
  return (
    <aside className="flex h-full w-[155px] flex-col border-r-[0.871px] border-sidebar-line bg-sidebar px-[11.32px] pt-[21.769px] pb-[16.544px]">
      <div className="px-[13.061px] pb-[20.027px]">
        <a
          href={href('/')}
          onClick={onNavigate}
          className="font-inter-bold text-[19.156px] leading-[28.735px] font-bold tracking-[-0.4857px] text-ink"
        >
          Tandem
        </a>
      </div>

      <div role="radiogroup" aria-label="Product" className="grid gap-[4.354px]">
        {(['saga', 'mimir'] as const).map((p) => {
          const selected = product === p
          return (
            <button
              key={p}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onProductChange(p)}
              className={`flex h-[32.218px] w-[131.483px] items-center gap-[10.449px] rounded-[3.483px] px-[12.19px] text-left transition-colors duration-[120ms] ${
                selected ? 'bg-[#1f2d38]' : 'hover:bg-white/5'
              }`}
            >
              {p === 'saga' ? (
                <span className="grid size-[20.898px] place-items-center rounded-[4.354px] bg-action font-inter-semi text-[14.803px] leading-[22.204px] font-semibold tracking-[-0.3759px] text-[#08202a]">
                  S
                </span>
              ) : (
                <span className="grid size-[20.898px] place-items-center rounded-[4.354px] font-inter-semi text-[16.544px] leading-[24.816px] font-semibold tracking-[-0.3878px] text-[#73ced8]">
                  M
                </span>
              )}
              <span className={`type-nav ${selected ? 'text-ink' : 'text-[#bdc7ce]'}`}>
                {p === 'saga' ? 'Saga' : 'Mimir'}
              </span>
            </button>
          )
        })}
      </div>

      <div className="px-[6.966px] pt-[17.415px] pb-[12.19px]">
        <div className="h-[0.871px] bg-[#31404a]" />
      </div>

      <nav aria-label="Primary" className="grid gap-[2.612px]">
        {primaryNav.map((item) => (
          <NavLink key={item.path} {...item} current={current} onNavigate={onNavigate} />
        ))}
      </nav>

      <div className="mt-auto grid gap-[2.612px] border-t-[0.871px] border-[#31404a] pt-[10.449px]">
        <NavLink label="Settings" path="/settings" icon={icons.settings} current={current} onNavigate={onNavigate} />
        <NavLink
          label="Help & support"
          path="/help"
          icon={icons.help}
          iconWidth={15.32}
          current={current}
          onNavigate={onNavigate}
          multiline
        />
        <div className="px-[6.095px] pt-[6.095px]">
          <div className="relative grid size-[29.605px] place-items-center rounded-full bg-[#f2f3f3]">
            <span className="type-caption text-[9.578px] leading-[14.367px] tracking-[0.0561px] text-[#14232c]">ON</span>
            <span
              aria-label="Online"
              className="absolute top-[-0.87px] left-[24.38px] size-[6.095px] rounded-[3.048px] border-[0.871px] border-sidebar bg-[#20d7b4]"
            />
          </div>
        </div>
      </div>
    </aside>
  )
}
