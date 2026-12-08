import { AnimatePresence, motion } from 'framer-motion'
import { useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from 'react'
import { eventTypes, services } from '../../data/services'
import { whatsappHref } from '../../data/studio'
import { easeCine } from '../../lib/motion'
import {
  MESSAGE_LIMIT,
  emptyEnquiry,
  todayIso,
  validateEnquiry,
  validateField,
  type EnquiryErrors,
  type EnquiryValues,
} from '../../lib/validation'
import { Button, ButtonLink } from '../ui/Button'
import { Check } from '../ui/Icons'

type Status = 'idle' | 'submitting' | 'success'

const fieldOrder: (keyof EnquiryValues)[] = [
  'name',
  'phone',
  'email',
  'weddingDate',
  'location',
  'eventType',
  'services',
  'message',
]

/**
 * Enquiry form — FRONTEND DEMO.
 * Validation runs in the browser and submission is simulated locally;
 * no data leaves the page. Wire `submitEnquiry` to a real endpoint later.
 */
async function submitEnquiry(_values: EnquiryValues): Promise<void> {
  await new Promise((r) => setTimeout(r, 1400))
}

export function EnquiryForm() {
  const [values, setValues] = useState<EnquiryValues>(emptyEnquiry)
  const [errors, setErrors] = useState<EnquiryErrors>({})
  const [touched, setTouched] = useState<Partial<Record<keyof EnquiryValues, boolean>>>({})
  const [status, setStatus] = useState<Status>('idle')
  const formRef = useRef<HTMLFormElement>(null)
  const uid = useId()
  const id = (k: string) => `${uid}-${k}`

  const update = <K extends keyof EnquiryValues>(key: K, value: EnquiryValues[K]) => {
    const next = { ...values, [key]: value }
    setValues(next)
    if (touched[key]) setErrors((e) => ({ ...e, [key]: validateField(key, next) }))
  }

  const onText =
    (key: Exclude<keyof EnquiryValues, 'services'>) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      update(key, e.target.value)

  const onBlur = (key: keyof EnquiryValues) => () => {
    setTouched((t) => ({ ...t, [key]: true }))
    setErrors((e) => ({ ...e, [key]: validateField(key, values) }))
  }

  const toggleService = (title: string) => {
    const next = values.services.includes(title)
      ? values.services.filter((s) => s !== title)
      : [...values.services, title]
    setTouched((t) => ({ ...t, services: true }))
    const nextValues = { ...values, services: next }
    setValues(nextValues)
    setErrors((e) => ({ ...e, services: validateField('services', nextValues) }))
  }

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault()
    const all = validateEnquiry(values)
    setErrors(all)
    setTouched(Object.fromEntries(fieldOrder.map((k) => [k, true])))
    const firstError = fieldOrder.find((k) => all[k])
    if (firstError) {
      const el = formRef.current?.querySelector<HTMLElement>(`[data-field="${firstError}"]`)
      el?.focus()
      el?.scrollIntoView({ behavior: 'smooth', block: 'center' })
      return
    }
    setStatus('submitting')
    await submitEnquiry(values)
    setStatus('success')
  }

  const reset = () => {
    setValues(emptyEnquiry)
    setErrors({})
    setTouched({})
    setStatus('idle')
  }

  const errorCount = Object.values(errors).filter(Boolean).length

  return (
    <div className="relative">
      <AnimatePresence mode="wait" initial={false}>
        {status === 'success' ? (
          <SuccessPanel key="success" values={values} onReset={reset} />
        ) : (
          <motion.form
            key="form"
            ref={formRef}
            noValidate
            onSubmit={onSubmit}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.5, ease: easeCine }}
            aria-describedby={id('demo-note')}
            className="grid gap-x-8 gap-y-7 sm:grid-cols-2"
          >
            <Field label="Your names" htmlFor={id('name')} error={touched.name ? errors.name : undefined} errorId={id('name-err')}>
              <input
                id={id('name')}
                data-field="name"
                type="text"
                autoComplete="name"
                placeholder="e.g. Ananya & Kabir"
                value={values.name}
                onChange={onText('name')}
                onBlur={onBlur('name')}
                aria-invalid={!!(touched.name && errors.name)}
                aria-describedby={touched.name && errors.name ? id('name-err') : undefined}
                required
                className={inputCls(touched.name && errors.name)}
              />
            </Field>

            <Field label="Phone number" htmlFor={id('phone')} error={touched.phone ? errors.phone : undefined} errorId={id('phone-err')}>
              <input
                id={id('phone')}
                data-field="phone"
                type="tel"
                inputMode="tel"
                autoComplete="tel"
                placeholder="+91 98765 43210"
                value={values.phone}
                onChange={onText('phone')}
                onBlur={onBlur('phone')}
                aria-invalid={!!(touched.phone && errors.phone)}
                aria-describedby={touched.phone && errors.phone ? id('phone-err') : undefined}
                required
                className={inputCls(touched.phone && errors.phone)}
              />
            </Field>

            <Field label="Email" htmlFor={id('email')} error={touched.email ? errors.email : undefined} errorId={id('email-err')}>
              <input
                id={id('email')}
                data-field="email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={values.email}
                onChange={onText('email')}
                onBlur={onBlur('email')}
                aria-invalid={!!(touched.email && errors.email)}
                aria-describedby={touched.email && errors.email ? id('email-err') : undefined}
                required
                className={inputCls(touched.email && errors.email)}
              />
            </Field>

            <Field label="Wedding date" htmlFor={id('date')} error={touched.weddingDate ? errors.weddingDate : undefined} errorId={id('date-err')}>
              <input
                id={id('date')}
                data-field="weddingDate"
                type="date"
                min={todayIso()}
                value={values.weddingDate}
                onChange={onText('weddingDate')}
                onBlur={onBlur('weddingDate')}
                aria-invalid={!!(touched.weddingDate && errors.weddingDate)}
                aria-describedby={touched.weddingDate && errors.weddingDate ? id('date-err') : undefined}
                required
                className={`${inputCls(touched.weddingDate && errors.weddingDate)} ${values.weddingDate ? '' : 'text-stone/60'}`}
              />
            </Field>

            <Field label="Location / venue" htmlFor={id('location')} error={touched.location ? errors.location : undefined} errorId={id('location-err')}>
              <input
                id={id('location')}
                data-field="location"
                type="text"
                autoComplete="address-level2"
                placeholder="City, venue or ‘still deciding’"
                value={values.location}
                onChange={onText('location')}
                onBlur={onBlur('location')}
                aria-invalid={!!(touched.location && errors.location)}
                aria-describedby={touched.location && errors.location ? id('location-err') : undefined}
                required
                className={inputCls(touched.location && errors.location)}
              />
            </Field>

            <Field label="Event type" htmlFor={id('event')} error={touched.eventType ? errors.eventType : undefined} errorId={id('event-err')}>
              <div className="relative">
                <select
                  id={id('event')}
                  data-field="eventType"
                  value={values.eventType}
                  onChange={onText('eventType')}
                  onBlur={onBlur('eventType')}
                  aria-invalid={!!(touched.eventType && errors.eventType)}
                  aria-describedby={touched.eventType && errors.eventType ? id('event-err') : undefined}
                  required
                  className={`${inputCls(touched.eventType && errors.eventType)} appearance-none pr-8 ${
                    values.eventType ? '' : 'text-stone/60'
                  }`}
                >
                  <option value="" disabled>
                    Select an event
                  </option>
                  {eventTypes.map((t) => (
                    <option key={t} value={t} className="text-ink">
                      {t}
                    </option>
                  ))}
                </select>
                <span aria-hidden className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-stone">
                  ⌄
                </span>
              </div>
            </Field>

            <fieldset
              className="sm:col-span-2"
              aria-describedby={touched.services && errors.services ? id('services-err') : undefined}
            >
              <legend className="label mb-4 text-charcoal">Interested services</legend>
              <div className="flex flex-wrap gap-2.5">
                {services.map((s, i) => {
                  const checked = values.services.includes(s.title)
                  return (
                    <label
                      key={s.id}
                      className={`group relative inline-flex cursor-pointer select-none items-center gap-2 border px-4 py-2.5 text-sm transition-colors duration-300 has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-clay ${
                        checked
                          ? 'border-ink bg-ink text-ivory'
                          : 'border-charcoal/20 text-charcoal hover:border-charcoal/60'
                      }`}
                    >
                      <input
                        type="checkbox"
                        className="sr-only"
                        data-field={i === 0 ? 'services' : undefined}
                        checked={checked}
                        onChange={() => toggleService(s.title)}
                      />
                      {checked && (
                        <span aria-hidden className="grid h-3.5 w-3.5 place-items-center">
                          <Check size={14} />
                        </span>
                      )}
                      {s.title}
                    </label>
                  )
                })}
              </div>
              <ErrorText id={id('services-err')} message={touched.services ? errors.services : undefined} />
            </fieldset>

            <Field
              label="Tell us about your celebration"
              optional
              htmlFor={id('message')}
              error={touched.message ? errors.message : undefined}
              errorId={id('message-err')}
              className="sm:col-span-2"
            >
              <textarea
                id={id('message')}
                data-field="message"
                rows={4}
                maxLength={MESSAGE_LIMIT + 50}
                placeholder="Your story, the events planned, the feeling you’d love your photographs to have…"
                value={values.message}
                onChange={onText('message')}
                onBlur={onBlur('message')}
                aria-invalid={!!(touched.message && errors.message)}
                aria-describedby={`${id('message-count')}${touched.message && errors.message ? ` ${id('message-err')}` : ''}`}
                className={`${inputCls(touched.message && errors.message)} resize-y`}
              />
              <p id={id('message-count')} className={`mt-2 text-right text-xs ${values.message.length > MESSAGE_LIMIT ? 'text-red-800' : 'text-stone/70'}`}>
                {values.message.length} / {MESSAGE_LIMIT}
              </p>
            </Field>

            <div className="flex flex-col gap-5 sm:col-span-2 sm:flex-row sm:items-center sm:justify-between">
              <p id={id('demo-note')} className="max-w-sm text-xs leading-relaxed text-stone">
                <strong className="font-medium text-charcoal">Demo form:</strong> this is a frontend preview. Your details stay in
                your browser and are not sent to the studio.
              </p>
              <Button type="submit" arrow={status !== 'submitting'} disabled={status === 'submitting'} className="w-full sm:w-auto">
                {status === 'submitting' ? (
                  <span className="flex items-center gap-3">
                    <span aria-hidden className="h-3.5 w-3.5 animate-spin rounded-full border border-ivory/30 border-t-ivory" />
                    Sending…
                  </span>
                ) : (
                  'Send Enquiry'
                )}
              </Button>
            </div>

            <p className="sr-only" role="status" aria-live="polite">
              {status === 'submitting'
                ? 'Sending your enquiry'
                : errorCount > 0 && Object.keys(touched).length === fieldOrder.length
                  ? `There ${errorCount === 1 ? 'is 1 field' : `are ${errorCount} fields`} to check.`
                  : ''}
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}

const inputCls = (error?: string | false) =>
  `w-full border-0 border-b bg-transparent px-0 py-3 text-base text-ink placeholder:text-stone/50 transition-colors duration-300 focus:outline-none focus:ring-0 ${
    error ? 'border-red-800/70 focus:border-red-800' : 'border-charcoal/20 hover:border-charcoal/40 focus:border-ink'
  }`

function Field({
  label,
  htmlFor,
  error,
  errorId,
  optional,
  className = '',
  children,
}: {
  label: string
  htmlFor: string
  error?: string
  errorId: string
  optional?: boolean
  className?: string
  children: ReactNode
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="label flex items-baseline justify-between text-charcoal">
        {label}
        {optional && <span className="text-[0.58rem] normal-case tracking-normal text-stone/70">Optional</span>}
      </label>
      {children}
      <ErrorText id={errorId} message={error} />
    </div>
  )
}

function ErrorText({ id, message }: { id: string; message?: string }) {
  return (
    <AnimatePresence initial={false}>
      {message && (
        <motion.p
          id={id}
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          transition={{ duration: 0.3 }}
          className="mt-2 text-sm text-red-800"
        >
          {message}
        </motion.p>
      )}
    </AnimatePresence>
  )
}

function SuccessPanel({ values, onReset }: { values: EnquiryValues; onReset: () => void }) {
  const firstName = values.name.split(/[\s&]/)[0]
  const date = new Date(`${values.weddingDate}T00:00:00`).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
  const waText = `Hello Aurelle Studio, this is ${values.name}. We're planning a ${values.eventType.toLowerCase()} on ${date} in ${values.location} and are interested in ${values.services.join(', ')}.`

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: easeCine }}
      role="status"
      aria-live="polite"
      className="border border-charcoal/10 bg-ivory p-8 md:p-12"
    >
      <motion.span
        initial={{ scale: 0.6, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.25, duration: 0.6, ease: easeCine }}
        className="grid h-14 w-14 place-items-center rounded-full bg-ink text-ivory"
      >
        <Check size={24} />
      </motion.span>
      <h3 className="mt-8 text-4xl leading-tight text-ink md:text-5xl">
        Thank you, <em className="text-clay">{firstName}</em>.
      </h3>
      <p className="mt-4 max-w-lg leading-relaxed text-stone">
        Your enquiry passed every check and the demo submission completed successfully. Here is what you shared:
      </p>
      <dl className="mt-8 grid gap-x-8 gap-y-4 border-t border-charcoal/10 pt-6 text-sm sm:grid-cols-2">
        {[
          ['Date', date],
          ['Location', values.location],
          ['Event', values.eventType],
          ['Services', values.services.join(', ')],
        ].map(([k, v]) => (
          <div key={k}>
            <dt className="label text-[0.6rem] text-stone">{k}</dt>
            <dd className="mt-1 text-ink">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-8 border-l-2 border-sand bg-cream/70 px-4 py-3 text-sm leading-relaxed text-charcoal">
        <strong className="font-medium">Please note:</strong> this website is a frontend demo, so this enquiry has not been
        sent to the studio. To reach out today, continue on WhatsApp.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <ButtonLink to={whatsappHref(waText)} arrow>
          Continue on WhatsApp
        </ButtonLink>
        <Button variant="outline" onClick={onReset}>
          Start a new enquiry
        </Button>
      </div>
    </motion.div>
  )
}
