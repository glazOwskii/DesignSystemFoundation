import { useRef, useState, type ReactNode } from 'react'
import { CheckCircle2, ImagePlus, X } from 'lucide-react'
import { Icon } from '../components/Icon'
import { OutlineButton, Page, PageHeader, PrimaryButton } from '../components/ui'
import { icons } from '../lib/asset'
import { href } from '../lib/router'
import { saveRequest } from '../lib/storage'

export const INCONSISTENCY = 'Report an inconsistency'
export const DECISION_FEEDBACK = 'Decision feedback'
const requestTypes = ['Missing variant', 'New component', INCONSISTENCY, 'New token or foundation', 'Change to existing token', 'New icon', 'Bug', 'Documentation', DECISION_FEEDBACK]
const MAX_SHOTS = 3

/** Downscale an image file to a small JPEG data URL so it fits in local storage. */
function thumbnail(file: File, max = 360): Promise<string> {
  return new Promise((resolve, reject) => {
    const url = URL.createObjectURL(file)
    const img = new Image()
    img.onload = () => {
      const scale = Math.min(1, max / Math.max(img.width, img.height))
      const canvas = document.createElement('canvas')
      canvas.width = Math.round(img.width * scale)
      canvas.height = Math.round(img.height * scale)
      canvas.getContext('2d')?.drawImage(img, 0, 0, canvas.width, canvas.height)
      URL.revokeObjectURL(url)
      resolve(canvas.toDataURL('image/jpeg', 0.72))
    }
    img.onerror = () => {
      URL.revokeObjectURL(url)
      reject(new Error('Could not read image'))
    }
    img.src = url
  })
}

const copy = {
  default: {
    title: 'Request a component change',
    description: 'Tell the Core UI team what is missing and where the current component falls short.',
    component: ['Component', 'Modal'],
    missing: ['What is missing?', 'A non-blocking progress variant for long-running tasks'],
    need: ['Describe the user need', 'Developers need to show progress for an operation that takes several seconds while preventing accidental dismissal.'],
    submit: 'Submit component request',
  },
  [INCONSISTENCY]: {
    title: 'Report an inconsistency',
    description: 'Point out where Saga and Mimir look or behave differently, so Core UI can unify it.',
    component: ['Component or pattern', 'User menu'],
    missing: ['What differs between Saga and Mimir?', 'Log out is a red button in Saga and a plain row in Mimir'],
    need: ['Describe what each product does', 'Saga: large menu with a red log out button. Mimir: compact menu with initials, email and a plain log out row.'],
    submit: 'Submit report',
  },
  'New icon': {
    title: 'Request an icon',
    description: 'Describe the meaning you need. Core UI checks the approved library before adding a new icon.',
    component: ['Icon or meaning', 'Transcode'],
    missing: ['Where will it be used?', 'Mimir media toolbar, next to download'],
    need: ['Why no approved icon fits', 'Refresh means reloading a list; transcoding is a different action and needs its own icon.'],
    submit: 'Request icon',
  },
  [DECISION_FEEDBACK]: {
    title: 'Give feedback on a decision',
    description: 'Agree, disagree or add context to a decision in the decision log.',
    component: ['Decision', 'D-007 Default density'],
    missing: ['Your position', 'Agree, with one exception'],
    need: ['Context and reasoning', 'Rundown editors need comfortable density for long editing sessions.'],
    submit: 'Send feedback',
  },
} as const
const neededIn = ['Shared', 'Saga', 'Mimir']
const priorities = ['Planned work', 'Blocking a release', 'Nice to have']

const fieldCls =
  'ds-body w-full rounded-[8px] border border-[#63727c] bg-[#202f39] text-[#eef2f4] outline-none transition-colors placeholder:text-[#8e9da6] focus:border-[#39d7e7]'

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

type Form = { component: string; type: string; missing: string; need: string; needed: string; priority: string; products: string[] }

export function Contribute({ query }: { query: URLSearchParams }) {
  const initial: Form = {
    component: query.get('component') ?? '',
    type: query.get('type') ?? 'Missing variant',
    missing: query.get('missing') ?? '',
    need: '',
    needed: query.get('needed') ?? 'Shared',
    priority: 'Planned work',
    products: ['Saga', 'Mimir'],
  }
  const [form, setForm] = useState<Form>(initial)
  const [errors, setErrors] = useState<Partial<Record<keyof Form, string>>>({})
  const [sent, setSent] = useState<(Form & { shots: number }) | null>(null)
  const [shots, setShots] = useState<string[]>([])
  const [shotError, setShotError] = useState<string | null>(null)
  const [dragging, setDragging] = useState(false)
  const fileRef = useRef<HTMLInputElement>(null)
  const isReport = form.type === INCONSISTENCY
  const text = form.type === INCONSISTENCY ? copy[INCONSISTENCY] : form.type === DECISION_FEEDBACK ? copy[DECISION_FEEDBACK] : form.type === 'New icon' ? copy['New icon'] : copy.default

  const addFiles = async (files: FileList | File[]) => {
    setShotError(null)
    const images = [...files].filter((f) => f.type.startsWith('image/'))
    if (images.length < [...files].length) setShotError('Only image files can be attached.')
    const room = MAX_SHOTS - shots.length
    if (images.length > room) setShotError(`You can attach up to ${MAX_SHOTS} screenshots.`)
    try {
      const next = await Promise.all(images.slice(0, Math.max(0, room)).map((f) => thumbnail(f)))
      setShots((s) => [...s, ...next])
    } catch {
      setShotError('One of the images could not be read.')
    }
  }
  const set = (k: keyof Form) => (v: string) => setForm((f) => ({ ...f, [k]: v }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    const next: typeof errors = {}
    if (!form.component.trim()) next.component = isReport ? 'Name the component or pattern.' : 'Name the component or token.'
    if (!form.missing.trim()) next.missing = isReport ? 'Describe the difference.' : 'Tell us what is missing.'
    if (!form.need.trim()) next.need = isReport ? 'Describe what each product does.' : 'Describe the user need.'
    if (isReport && form.products.length === 0) next.products = 'Pick at least one product.'
    setErrors(next)
    if (Object.keys(next).length === 0) {
      saveRequest({
        component: form.component.trim(),
        type: form.type,
        missing: form.missing.trim(),
        needed: isReport ? form.products.join(' + ') : form.needed,
        priority: form.priority,
        screenshots: isReport && shots.length ? shots : undefined,
      })
      setSent({ ...form, shots: isReport ? shots.length : 0 })
      setShots([])
    }
  }

  return (
    <Page>
      <PageHeader
        eyebrow="Contribute to Tandem"
        title={text.title}
        description={text.description}
        pill="Review target · 3 days"
      />

      <div className="grid items-start gap-[16px] pt-[25px] lg:grid-cols-[minmax(0,763.65fr)_minmax(0,248.16fr)]">
        {sent ? (
          <div className="animate-fade-up rounded-[12px] border border-form-line bg-form p-[32px]">
            <CheckCircle2 size={31} strokeWidth={1.7} className="text-positive" />
            <h2 className="ds-title pt-[14px] text-ink">{sent.type === INCONSISTENCY ? 'Report sent to Core UI' : 'Request sent to Core UI'}</h2>
            <p className="ds-body pt-[4px] text-[#9eabb3]">
              {sent.type} for <strong className="text-ink">{sent.component}</strong> · {sent.type === INCONSISTENCY ? sent.products.join(' + ') : sent.needed} · {sent.priority}
              {sent.shots ? ` · ${sent.shots} screenshot${sent.shots === 1 ? '' : 's'}` : ''}. You will get an owner and a next step within three days.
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
          <form noValidate onSubmit={submit} className="grid gap-[18px] rounded-[12px] border border-form-line bg-form p-[23px]">
            <div className="flex items-start gap-[12px] border-b border-white/[0.07] pb-[18px]">
              <span className="ds-caption-strong pt-[3px] text-[#60d7e1]">01</span>
              <div>
                <h2 className="ds-title text-ink">Describe the request</h2>
                <p className="ds-body pt-[4px] text-[#9eabb3]">Required fields help us route the request to the right product team.</p>
              </div>
            </div>

            <div className="grid gap-[14px] sm:grid-cols-2">
              <Field label={text.component[0]} error={errors.component}>
                <input value={form.component} onChange={(e) => set('component')(e.target.value)} placeholder={text.component[1]} className={`${fieldCls} h-[40px] px-[12px]`} />
              </Field>
              <Field label="Request type">
                <Select value={form.type} onChange={set('type')} options={requestTypes} chevron={icons.selectChevron1} />
              </Field>
            </div>

            <Field label={text.missing[0]} error={errors.missing}>
              <input
                value={form.missing}
                onChange={(e) => set('missing')(e.target.value)}
                placeholder={text.missing[1]}
                className={`${fieldCls} h-[40px] px-[12px]`}
              />
            </Field>

            <Field label={text.need[0]} error={errors.need}>
              <textarea
                value={form.need}
                onChange={(e) => set('need')(e.target.value)}
                placeholder={text.need[1]}
                className={`${fieldCls} min-h-[104px] resize-y p-[12px]`}
              />
            </Field>

            <div className="grid gap-[14px] sm:grid-cols-2">
              {isReport ? (
                <fieldset className="grid gap-[8px]">
                  <legend className="ds-caption-strong pb-[8px] text-[#dce2e5]">Affected products</legend>
                  <div className="flex h-[40px] items-center gap-[18px]">
                    {['Saga', 'Mimir'].map((p) => (
                      <label key={p} className="ds-body flex cursor-pointer items-center gap-[8px] text-ink">
                        <input
                          type="checkbox"
                          checked={form.products.includes(p)}
                          onChange={() => setForm((f) => ({ ...f, products: f.products.includes(p) ? f.products.filter((x) => x !== p) : [...f.products, p] }))}
                          className="size-[16px] accent-[#39d7e7]"
                        />
                        {p}
                      </label>
                    ))}
                  </div>
                  {errors.products ? <span className="ds-caption text-[#ff8eab]">{errors.products}</span> : null}
                </fieldset>
              ) : (
                <Field label="Needed in">
                  <Select value={form.needed} onChange={set('needed')} options={neededIn} chevron={icons.selectChevron2} />
                </Field>
              )}
              <Field label="Priority">
                <Select value={form.priority} onChange={set('priority')} options={priorities} chevron={icons.selectChevron3} />
              </Field>
            </div>

            {isReport ? (
              <div className="grid gap-[8px]">
                <span className="ds-caption-strong text-[#dce2e5]">
                  Screenshots <span className="font-inter font-normal text-[#9eabb3]">· optional, up to {MAX_SHOTS}. One from each product helps most.</span>
                </span>
                <div
                  onDragOver={(e) => {
                    e.preventDefault()
                    setDragging(true)
                  }}
                  onDragLeave={() => setDragging(false)}
                  onDrop={(e) => {
                    e.preventDefault()
                    setDragging(false)
                    void addFiles(e.dataTransfer.files)
                  }}
                  className={`flex flex-wrap items-center gap-[10px] rounded-[10px] border border-dashed p-[12px] transition-colors ${dragging ? 'border-[#39d7e7] bg-[rgba(57,215,231,0.06)]' : 'border-[#63727c]'}`}
                >
                  {shots.map((src, i) => (
                    <span key={i} className="relative">
                      <img src={src} alt={`Screenshot ${i + 1}`} className="h-[72px] w-auto max-w-[140px] rounded-[6px] object-cover ring-1 ring-white/15" />
                      <button
                        type="button"
                        onClick={() => setShots((s) => s.filter((_, j) => j !== i))}
                        aria-label={`Remove screenshot ${i + 1}`}
                        className="absolute -top-[7px] -right-[7px] grid size-[20px] place-items-center rounded-full bg-[#0b1b25] text-ink ring-1 ring-white/20 hover:bg-[#1f2a34]"
                      >
                        <X size={12} />
                      </button>
                    </span>
                  ))}
                  {shots.length < MAX_SHOTS ? (
                    <button
                      type="button"
                      onClick={() => fileRef.current?.click()}
                      className="ds-caption flex h-[72px] items-center gap-[8px] rounded-[6px] px-[12px] text-ink-2 transition-colors hover:bg-white/[0.04] hover:text-ink"
                    >
                      <ImagePlus size={18} strokeWidth={1.7} />
                      Add or drop screenshots
                    </button>
                  ) : null}
                  <input
                    ref={fileRef}
                    type="file"
                    accept="image/*"
                    multiple
                    className="sr-only"
                    onChange={(e) => {
                      if (e.target.files) void addFiles(e.target.files)
                      e.target.value = ''
                    }}
                  />
                </div>
                {shotError ? <span className="ds-caption text-[#ff8eab]">{shotError}</span> : null}
              </div>
            ) : null}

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
              <PrimaryButton type="submit">{text.submit}</PrimaryButton>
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
          <div className="mt-[20px] flex gap-[10px] rounded-[10px] border border-[#2f5560] bg-[#18313a] p-[12px]">
            <Icon src={icons.info} width={14} height={19} />
            <p className="ds-caption text-[#9fb0b7]">
              {isReport
                ? 'Add one screenshot from each product and name the screen, so Core UI can compare them side by side.'
                : 'Include the user need, not only the visual solution you have in mind.'}
            </p>
          </div>
        </aside>
      </div>
    </Page>
  )
}
