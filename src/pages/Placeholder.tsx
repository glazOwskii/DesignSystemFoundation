import type { ReactNode } from 'react'
import { Page, PageHeader, PrimaryButton } from '../components/ui'
import { href } from '../lib/router'

export function Placeholder({ title, children }: { title: string; children?: ReactNode }) {
  return (
    <Page>
      <PageHeader eyebrow="Tandem" title={title} description="This area is not part of the current version yet." />
      {children}
      <div className="mt-[23px] grid place-items-center rounded-[12px] border border-dashed border-white/[0.07] p-[54px] text-center">
        <p className="ds-body max-w-[416px] text-ink-2">
          We are still designing this section. In the meantime, the foundations cover the rules every screen follows.
        </p>
        <div className="pt-[17px]">
          <PrimaryButton href={href('/foundations')}>Go to foundations</PrimaryButton>
        </div>
      </div>
    </Page>
  )
}
