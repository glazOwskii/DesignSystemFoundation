import { Icon } from '../../components/Icon'
import { icons } from '../../lib/asset'
import { LibraryPreview, librarySlugs } from './library'
import { UnifyPreview, unifySlugs } from './unify'

/** Centers an SVG at its native size inside a fixed icon slot, like the Figma icon frames. */
export function Glyph({ src, slot, width, height }: { src: string; slot: number; width: number; height: number }) {
  return (
    <span aria-hidden className="grid shrink-0 place-items-center" style={{ width: slot, height: slot }}>
      <Icon src={src} width={width} height={height} />
    </span>
  )
}

export const label = "font-inter-semi font-semibold text-[16px] leading-[normal] whitespace-nowrap"
export const field = 'rounded-[15px] border-[1.5px] border-[rgba(181,195,205,0.32)] bg-canvas'
export const fieldText = 'font-inter text-[18px] leading-[normal] whitespace-nowrap text-[#b2bec8]'

function OverlayMock({ slug }: { slug: string }) {
  if (slug === 'drawer') {
    return (
      <div className="relative h-[127px] w-[215px] overflow-hidden rounded-[10px] border border-[#576772] bg-[#1b2a33]">
        <div className="absolute inset-y-0 right-0 w-[91px] border-l border-[#576772] bg-[#2a3944] p-[14px] shadow-[-8px_0_12px_rgba(0,0,0,0.3)]">
          <div className="h-[8px] w-[47px] rounded-[2px] bg-[#dbe2e5]" />
          <div className="mt-[11px] h-[5px] w-[57px] rounded-[2px] bg-[#788891]" />
          <div className="mt-[7px] h-[5px] w-[39px] rounded-[2px] bg-[#788891]" />
          <div className="absolute right-[14px] bottom-[14px] h-[16px] w-[39px] rounded-[4px] bg-[var(--accent)]" />
        </div>
      </div>
    )
  }
  if (slug === 'popover') {
    return (
      <div className="flex flex-col items-center">
        <div className="w-[156px] rounded-[10px] border border-[#576772] bg-[#2a3944] p-[14px] drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]">
          <div className="h-[7px] w-[65px] rounded-[2px] bg-[#dbe2e5]" />
          <div className="mt-[9px] h-[5px] w-[117px] rounded-[2px] bg-[#788891]" />
        </div>
        <div className="mt-[14px] h-[20px] w-[57px] rounded-[4px] border border-[#72818a]" />
      </div>
    )
  }
  return (
    <div className="relative h-[110px] w-[200px] rounded-[10px] border border-[#576772] bg-[#2a3944] p-[18px] drop-shadow-[0_14px_14px_rgba(0,0,0,0.3)]">
      <div className="h-[8px] w-[70px] rounded-[2px] bg-[#dbe2e5]" />
      <div className="mt-[14px] h-[5px] w-[140px] rounded-[2px] bg-[#788891]" />
      <div className={`absolute right-[16px] bottom-[16px] h-[20px] w-[57px] rounded-[4px] ${slug === 'alert-dialog' ? 'bg-[#ff5580]' : 'bg-[var(--accent)]'}`} />
      <div className="absolute right-[80px] bottom-[16px] h-[20px] w-[48px] rounded-[4px] border border-[#72818a]" />
    </div>
  )
}

/** Components rendered as larger mock layouts; shown smaller inside cards. */
export const overlaySlugs = new Set(['modal', 'drawer', 'popover', 'alert-dialog'])

/** Zoom for a preview inside a library card. */
export const cardZoom = (slug: string) => (overlaySlugs.has(slug) ? 0.62 : unifySlugs.has(slug) ? 0.7 : librarySlugs.has(slug) ? 0.78 : 0.85)

/** Zoom for the large try-out preview (dialog and component page). */
export const stageZoom = (slug: string) => (unifySlugs.has(slug) ? 1.1 : overlaySlugs.has(slug) || librarySlugs.has(slug) ? 1.15 : 1.4)

/** Static, decorative rendering of a component, taken from the V3 component cards. */
export function ComponentPreview({ slug }: { slug: string }) {
  if (librarySlugs.has(slug)) return <LibraryPreview slug={slug} />
  if (unifySlugs.has(slug)) return <UnifyPreview slug={slug} />
  switch (slug) {
    case 'primary-button':
      return <span className={`${label} rounded-[14px] border-[1.5px] border-[var(--accent)] bg-[var(--accent)] px-[30px] py-[12px] text-[var(--on-accent)]`}>Button</span>
    case 'secondary-button':
      return <span className={`${label} rounded-[14px] border-[1.5px] border-[var(--accent)] px-[30px] py-[12px] text-[#eff0f0]`}>Button</span>
    case 'ghost-button':
      return <span className={`${label} rounded-[14px] border-[1.5px] border-canvas bg-canvas px-[30px] py-[12px] text-[#eff0f0]`}>Button</span>
    case 'text-button':
      return (
        <span className="flex items-center gap-[10px]">
          <span className={`${label} text-[#eff0f0]`}>Button</span>
          <Glyph src={icons.previewArrow} slot={24} width={18.8} height={13.8} />
        </span>
      )
    case 'options':
      return (
        <span className="flex items-center overflow-hidden rounded-[12px] bg-canvas">
          <span className="rounded-[12px] border-[1.5px] border-[var(--accent)] bg-[var(--accent)] px-[25px] py-[10px] font-inter text-[16px] leading-[normal] whitespace-nowrap text-[var(--on-accent)]">
            Option A
          </span>
          <span className="px-[25px] py-[10px] font-inter text-[16px] leading-[normal] whitespace-nowrap text-[#eff0f0]">Option B</span>
        </span>
      )
    case 'search-field':
      return (
        <span className={`${field} flex w-[214px] max-w-full items-center gap-[10px] py-[12px] pl-[15px]`}>
          <Glyph src={icons.previewSearch} slot={24} width={19.8} height={19.8} />
          <span className={fieldText}>Search...</span>
        </span>
      )
    case 'text-field':
      return (
        <span className={`${field} flex h-[56px] w-[253px] max-w-full items-center px-[18px]`}>
          <span className={fieldText}>Your email</span>
        </span>
      )
    case 'dropdown':
      return (
        <span className={`${field} flex h-[56px] w-[255px] max-w-full items-center justify-between pr-[16px] pl-[18px]`}>
          <span className={fieldText}>Select option</span>
          <Glyph src={icons.previewChevronDown} slot={22} width={12.8} height={7.3} />
        </span>
      )
    case 'toggle':
      return (
        <span className="relative block h-[56px] w-[101px] rounded-[28px] border-[1.5px] border-[var(--accent)] bg-[var(--accent)]">
          <span className="absolute top-[3.5px] left-[49.5px] h-[46px] w-[45px] rounded-[23px] border-[1.5px] border-white bg-white" />
        </span>
      )
    case 'tabs':
      return (
        <span className="flex h-[42px] items-center overflow-hidden rounded-[10px] bg-canvas font-inter text-[17px] leading-[normal] whitespace-nowrap">
          <span className="flex h-full w-[78px] items-center justify-center rounded-[8px] border-[1.5px] border-[var(--accent)] bg-[var(--accent)] text-[var(--on-accent)]">Tab 1</span>
          <span className="w-[80px] text-center text-[#eff0f0]">Tab 2</span>
          <span className="w-[80px] pr-[4px] text-center text-[#eff0f0]">Tab 3</span>
        </span>
      )
    case 'pagination': {
      const box = 'grid size-[44px] place-items-center rounded-[12px] border-[1.5px]'
      const num = 'font-inter-semi font-semibold text-[18px] leading-[normal] text-[#eff0f0]'
      return (
        <span className="flex items-center gap-[7px]">
          <span className={`${box} border-[rgba(181,195,205,0.32)] bg-canvas`}>
            <Glyph src={icons.previewChevronLeft} slot={22} width={8.217} height={14.633} />
          </span>
          <span className={`${box} border-[var(--accent)] bg-[color-mix(in_srgb,var(--accent)_30%,transparent)] ${num}`}>1</span>
          <span className={`grid w-[44px] place-items-center ${num}`}>2</span>
          <span className={`grid w-[22px] place-items-center ${num}`}>3</span>
          <span className={`${box} ml-[5px] border-[rgba(181,195,205,0.32)] bg-canvas`}>
            <Glyph src={icons.previewChevronRight} slot={22} width={8.217} height={14.633} />
          </span>
        </span>
      )
    }
    case 'breadcrumbs':
      return (
        <span className="flex items-center gap-[13px]">
          <Glyph src={icons.previewHome} slot={22} width={20.133} height={19.217} />
          <span className="font-inter text-[18px] leading-[normal] whitespace-pre text-[#b2bec8]">{'/   Section  /  Page'}</span>
        </span>
      )
    default:
      return <OverlayMock slug={slug} />
  }
}
