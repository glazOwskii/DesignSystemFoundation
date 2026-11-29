import { Sparkles, X } from 'lucide-react'
import { href } from '../lib/router'

export const GUIDE_KEY = 'tandem.guide-dismissed'

export const guideSteps = [
  { title: 'Search the library', text: 'Find a component by name, task or use case.', path: '/components' },
  { title: 'Review the guidance', text: 'Check tokens, usage rules and product support.', path: '/foundations' },
  { title: 'Implement or contribute', text: 'Copy tested code or request what is missing.', path: '/contribute' },
]

/** Slim one-line onboarding strip for first-time visitors. */
export function GettingStartedStrip({ onDismiss }: { onDismiss: () => void }) {
  return (
    <section
      aria-label="Getting started"
      className="animate-fade-up relative mb-[24px] flex flex-col gap-[8px] rounded-[10px] border border-[#2f5560] bg-[#16303a] py-[10px] pr-[44px] pl-[14px] md:flex-row md:items-center md:gap-[16px] md:pr-[8px]"
    >
      <span className="flex items-center gap-[10px]">
        <span className="grid size-[28px] place-items-center rounded-[7px] bg-[rgba(0,185,204,0.14)] text-[#63d9e3]">
          <Sparkles aria-hidden size={15} strokeWidth={1.7} />
        </span>
        <span className="ds-label text-ink">New to Tandem?</span>
      </span>
      <ol className="flex flex-1 flex-col gap-[2px] md:flex-row md:flex-wrap md:items-center md:gap-[6px]">
        {guideSteps.map((s, i) => (
          <li key={s.title} className="flex items-center gap-[6px]">
            <a
              href={href(s.path)}
              className="ds-caption-strong inline-flex items-center gap-[8px] rounded-full px-[10px] py-[5px] text-ink-2 transition-colors duration-[120ms] hover:bg-white/[0.06] hover:text-ink"
            >
              <span className="grid size-[18px] place-items-center rounded-[5px] bg-[#18343e] text-[#63d9e3]">{i + 1}</span>
              {s.title}
            </a>
            {i < guideSteps.length - 1 ? (
              <span aria-hidden className="hidden text-[#4c6670] md:inline">
                →
              </span>
            ) : null}
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss getting-started guide"
        title="Dismiss · find it again under Help & support"
        className="absolute top-[9px] right-[8px] grid size-[30px] shrink-0 place-items-center rounded-[7px] text-[#8e9da6] transition-colors hover:bg-white/5 hover:text-ink md:static"
      >
        <X size={15} strokeWidth={1.7} />
      </button>
    </section>
  )
}

/** Full version used on the Help & support page. */
export function GettingStartedPanel({ dismissed, onRestore }: { dismissed: boolean; onRestore: () => void }) {
  return (
    <section aria-labelledby="guide-panel-title" className="mt-[23px] rounded-[12px] border border-white/[0.07] bg-panel p-[20px]">
      <p className="ds-overline text-eyebrow">Getting started</p>
      <h2 id="guide-panel-title" className="ds-title pt-[7px] text-ink">
        Three steps to your first screen
      </h2>
      <ol className="grid gap-[14px] pt-[16px] md:grid-cols-3">
        {guideSteps.map((s, i) => (
          <li key={s.title}>
            <a href={href(s.path)} className="flex items-start gap-[10px] rounded-[6px] p-[9px] transition-colors hover:bg-white/[0.04]">
              <span className="ds-caption grid size-[23px] shrink-0 place-items-center rounded-[6px] bg-[#18343e] text-[#63d9e3]">
                {i + 1}
              </span>
              <span>
                <span className="ds-label block text-ink">{s.title}</span>
                <span className="ds-caption block pt-[3px] text-[#98a7af]">{s.text}</span>
              </span>
            </a>
          </li>
        ))}
      </ol>
      {dismissed ? (
        <button type="button" onClick={onRestore} className="ds-caption mt-[14px] text-link hover:underline">
          Show the guide on the homepage again
        </button>
      ) : null}
    </section>
  )
}
