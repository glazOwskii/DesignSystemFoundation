import { MessageSquarePlus } from 'lucide-react'
import { OutlineButton, PrimaryButton } from '../../components/ui'
import { href } from '../../lib/router'

/** "Missing something?" panel shown at the end of foundation pages. */
export function RequestCallout() {
  return (
    <section className="pt-[25px]">
      <div className="flex flex-wrap items-center justify-between gap-4 rounded-[12px] border border-white/[0.07] bg-panel p-[20px]">
        <div className="flex items-start gap-[12px]">
          <span className="grid size-[40px] shrink-0 place-items-center rounded-[8px] bg-[#18343e] text-[#63d9e3]">
            <MessageSquarePlus size={18} strokeWidth={1.7} />
          </span>
          <div>
            <p className="ds-overline text-eyebrow">Missing something?</p>
            <h2 className="ds-title pt-[7px] text-ink">Ask before you invent a value</h2>
            <p className="ds-body max-w-[560px] pt-[4px] text-[#98a7af]">
              If no token fits your case, send a request. The designer reviews it within three days and adds it to the system for both products.
            </p>
          </div>
        </div>
        <div className="flex gap-[10px]">
          <OutlineButton href={href('/components')}>Browse components</OutlineButton>
          <PrimaryButton href={href('/contribute', { type: 'New token or foundation' })}>Request a foundation</PrimaryButton>
        </div>
      </div>
    </section>
  )
}
