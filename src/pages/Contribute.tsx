import { useState, type ReactNode } from 'react'
import { CheckCircle2 } from 'lucide-react'
import { Icon } from '../components/Icon'
import { OutlineButton, Page, PageHeader, PrimaryButton } from '../components/ui'
import { icons } from '../lib/asset'
import { href } from '../lib/router'
import { saveRequest } from '../lib/storage'

const requestTypes = ['Missing variant', 'New component', 'New token or foundation', 'Change to existing token', 'Bug or inconsistency', 'Documentation']
const neededIn = ['Shared', 'Saga', 'Mimir']
const priorities = ['Planned work', 'Blocking a release', 'Nice to have']

const fieldCls =
  'ds-body w-full rounded-[8px] border border-field-line bg-field text-[#eef2f4] outline-none transition-colors placeholder:text-[#6f8088] focus:border-[#39d7e7]'

function Field({ label, children, error }: { label: string; children: ReactNode; error?: string }) {
  return (
    <label className="grid gap-[8px]">
      <span className="ds-caption-strong text-[#dce2e5]">{label}</span>
      {children}
      {error ? <span className="ds-caption text-[#ff8eab]">{error}</span> : null}
    </label>
  )
}

function Select({ value, onChange, options, chevron }: { value: string; onChange: (v: string) => void; options: string[]; chevron: string }) {
  const list = options.includes(value) ? options : [value, ...options]
  return (
    <span className="relative block">
      <select value={value} onChange={(e) => onChange(e.target.value)} className={`${fieldCls} h-[40px] appearance-none pr-[36px] pl-[12px]`}>
        {list.map((o) => (
          <option key={o} value={o} className="bg-field">
            {o}
          </option>
        ))}
      </select>
      <span className="pointer-events-none absolute top-0 right-[2px] flex h-full w-[23px] items-center justify-center">
        <Icon src={chevron} width={11} height={7} />
      </span>
    </span>
  )
}

type Form = { component: string; type: string; missing: string; need: string; needed: string; priority: string }

export function Contribute({ query }: { query: URLSearchParams }) {
  const initial: Form = {
    component: query.get('component') ?? '',
    type: query.get('type') ?? 'Missing variant',
    missing: query.get('missing') ?? '',
    need: '',
    needed: query.get('needed') ?? 'Shared',
    priority: 'Planned work',
  }
  const [form, setForm] = useState<Form>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({})
  const [sent, setSent] = useState<Form | null>(null)
  const set = (k: keyof Form) => (v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!form.component.trim()) next.component = 'Name the component or token.'
    if (!form.missing.trim()) next.missing = 'Tell us what is missing.'
    if (!form.need.trim()) next.need = 'Describe the user need.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      saveRequest({
        component: form.component.trim(),
        type: form.type,
        missing: form.missing.trim(),
        needed: form.needed,
        priority: form.priority,
      })
      setSent(form)
    }
  }

  return (
    <Page>
      <PageHeader
        eyebrow="Contribute to Tandem"
        title="Request a component change"
        description="Tell the Core UI team what is missing and where the current component falls short."
        pill="Review target · 3 days"
      />

      <div className="grid items-start gap-[16px] pt-[25px] lg:grid-cols-[minmax(0,763.65fr)_minmax(0,248.16fr)]">
        {sent ? (
          <div className="animate-fade-up rounded-[12px] border border-white/[0.07] bg-form p-[32px]">
            <CheckCircle2 size={31} strokeWidth={1.7} className="text-positive" />
            <h2 className="ds-title pt-[14px] text-ink">Request sent to Core UI</h2>
            <p className="ds-body pt-[4px] text-[#9eabb3]">
              {sent.type} for <strong className="text-ink">{sent.component}</strong> · {sent.needed} · {sent.priority}. You will get an owner and a next step within three days.
            </p>
            <div className="flex gap-[9px] pt-[23px]">
              <OutlineButton href={href('/foundations')}>Back to foundations</OutlineButton>
              <PrimaryButton
                onClick={() => {
                  setSent(null)
                  setForm({ ...initial, component: '', missing: '' })
                }}
              >
                Submit another request
              </PrimaryButton>
            </div>
          </div>
        ) : (
          <form noValidate onSubmit={submit} className="grid gap-[18px] rounded-[12px] border border-white/[0.07] bg-form p-[23px]">
            <div className="flex items-start gap-[12px] border-b border-white/[0.07] pb-[18px]">
              <span className="ds-caption-strong pt-[3px] text-[#60d7e1]">01</span>
              <div>
                <h2 className="ds-title text-ink">Describe the request</h2>
                <p className="ds-body pt-[4px] text-[#9eabb3]">Required fields help us route the request to the right product team.</p>
              </div>
            </div>

            <div className="grid gap-[14px] sm:grid-cols-2">
              <Field label="Component" error={errors.component}>
                <input value={form.component} onChange={(e) => set('component')(e.target.value)} placeholder="Modal" className={`${fieldCls} h-[40px] px-[12px]`} />
              </Field>
              <Field label="Request type">
                <Select value={form.type} onChange={set('type')} options={requestTypes} chevron={icons.selectChevron1} />
              </Field>
            </div>

            <Field label="What is missing?" error={errors.missing}>
              <input
                value={form.missing}
                onChange={(e) => set('missing')(e.target.value)}
                placeholder="A non-blocking progress variant for long-running tasks"
                className={`${fieldCls} h-[40px] px-[12px]`}
              />
            </Field>

            <Field label="Describe the user need" error={errors.need}>
              <textarea
                value={form.need}
                onChange={(e) => set('need')(e.target.value)}
                placeholder="Developers need to show progress for an operation that takes several seconds while preventing accidental dismissal."
                className={`${fieldCls} min-h-[104px] resize-y p-[12px]`}
              />
            </Field>

            <div className="grid gap-[14px] sm:grid-cols-2">
              <Field label="Needed in">
                <Select value={form.needed} onChange={set('needed')} options={neededIn} chevron={icons.selectChevron2} />
              </Field>
              <Field label="Priority">
                <Select value={form.priority} onChange={set('priority')} options={priorities} chevron={icons.selectChevron3} />
              </Field>
            </div>

            <div className="flex justify-end gap-[9px] border-t border-white/[0.07] pt-[16px]">
              <OutlineButton
                onClick={() => {
                  setForm(initial)
                  setErrors({})
                  if (window.history.length > 1) window.history.back()
                }}
              >
                Cancel
              </OutlineButton>
              <PrimaryButton type="submit">Submit component request</PrimaryButton>
            </div>
          </form>
        )}

        <aside className="rounded-[12px] border border-white/[0.07] bg-panel p-[20px]">
          <p className="ds-overline text-eyebrow">Before you submit</p>
          <h2 className="ds-title pt-[8px] text-ink">What happens next?</h2>
          <ol className="grid gap-[19px] pt-[19px]">
            {[
              ['Triage', 'Core UI checks scope and duplicates.'],
              ['Product review', 'Saga and Mimir confirm the shared need.'],
              ['Decision', 'You receive an owner and next step.'],
            ].map(([t, d], i) => (
              <li key={t} className="flex items-start gap-[11px]">
                <span className="ds-caption grid size-[24px] shrink-0 place-items-center rounded-[12px] bg-[#17454d] text-[#70dce5]">{i + 1}</span>
                <span className="max-w-[208px]">
                  <span className="ds-label block pb-[3px] text-[#e8edef]">{t}</span>
                  <span className="ds-caption block text-[#97a6ae]">{d}</span>
                </span>
              </li>
            ))}
          </ol>
          <div className="mt-[20px] flex gap-[10px] rounded-[10px] border border-[#2f5560] bg-[#16303a] p-[12px]">
            <Icon src={icons.info} width={14} height={19} />
            <p className="ds-caption text-[#9fb0b7]">
              Include the user need, not only the visual solution you have in mind.
            </p>
          </div>
        </aside>
      </div>
    </Page>
  )
}
