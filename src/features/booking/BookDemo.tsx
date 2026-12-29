'use client'

import { createContext, useContext, useId, useRef, useState, type FormEvent, type ReactNode, type Ref } from 'react'
import { mockBookingService, type BookingService } from './bookingService'
import { validateBooking, type BookingErrors, type BookingField } from './validateBooking'

type FormState =
  | { status: 'editing'; errors: BookingErrors }
  | { status: 'sending' }
  | { status: 'failed' }
  | { status: 'sent' }

const EDITING: FormState = { status: 'editing', errors: {} }
const FIELD_ORDER: BookingField[] = ['name', 'business', 'phone']

const OpenContext = createContext<() => void>(() => {})

type ProviderProps = { cta: string; businessLabel: string; service?: BookingService; children: ReactNode }

/** Provides the demo form once, so every "Book a demo" button opens the same dialog. */
export function BookDemoProvider({ cta, businessLabel, service = mockBookingService, children }: ProviderProps) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [state, setState] = useState<FormState>(EDITING)

  const open = () => {
    setState((s) => (s.status === 'sending' ? s : EDITING))
    dialog.current?.showModal()
  }
  const close = () => dialog.current?.close()

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (state.status === 'sending') return
    const form = e.currentTarget
    const data = new FormData(form)
    const text = (field: BookingField) => String(data.get(field) ?? '')
    const result = validateBooking({ name: text('name'), business: text('business'), phone: text('phone') })

    if (!result.ok) {
      setState({ status: 'editing', errors: result.errors })
      const first = FIELD_ORDER.find((f) => result.errors[f])
      if (first) form.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus()
      return
    }
    setState({ status: 'sending' })
    try {
      await service.requestDemo(result.request)
      setState({ status: 'sent' })
    } catch {
      setState({ status: 'failed' })
    }
  }

  const errors = state.status === 'editing' ? state.errors : {}

  return (
    <OpenContext value={open}>
      {children}
      <dialog
        ref={dialog}
        aria-labelledby="demo-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        className="w-[min(100%-2rem,28rem)] bg-white text-[#17232B]"
        style={{ borderRadius: 'min(var(--button-radius), 20px)' }}
      >
        <div className="p-6 sm:p-8">
          {state.status === 'sent' ? (
            <Sent onClose={close} />
          ) : (
            <>
              <h2 id="demo-title" className="text-3xl">{cta}</h2>
              <form onSubmit={submit} noValidate className="mt-4 grid gap-4">
                <p>Concept form. Nothing you type is sent or saved.</p>
                <Field label="Your name" name="name" autoComplete="name" error={errors.name} />
                <Field label={businessLabel} name="business" autoComplete="organization" error={errors.business} />
                <Field label="Phone" name="phone" type="tel" autoComplete="tel" error={errors.phone} />
                {state.status === 'failed' && (
                  <p role="alert" className="font-semibold text-[#A3180F]">That didn’t go through. Check your connection and try again. Your answers are still here.</p>
                )}
                <button className="button mt-2" aria-disabled={state.status === 'sending'}>{state.status === 'sending' ? 'Booking…' : cta}</button>
                <button type="button" className="min-h-11 font-semibold underline underline-offset-4" onClick={close}>Close</button>
              </form>
            </>
          )}
        </div>
      </dialog>
    </OpenContext>
  )
}

// Outside the component, so React calls it once and not on every render.
const focusOnMount: Ref<HTMLHeadingElement> = (el) => el?.focus()

/** The form is gone by now, so focus moves here and screen readers hear the result. */
function Sent({ onClose }: { onClose: () => void }) {
  return (
    <>
      <h2 id="demo-title" ref={focusOnMount} tabIndex={-1} className="text-3xl outline-none">That’s the end of the demo form</h2>
      <p className="mt-4">This is a concept project, so nothing was sent or saved. On a live site, this is where you’d pick a time.</p>
      <button type="button" className="button mt-6 w-full" onClick={onClose}>Back to the page</button>
    </>
  )
}

type FieldProps = { label: string; name: BookingField; type?: string; autoComplete: string; error: string | undefined }

function Field({ label, error, ...input }: FieldProps) {
  const id = useId()
  return (
    <div className="grid gap-1">
      <label htmlFor={id} className="font-semibold">{label}</label>
      <input
        id={id} required {...input}
        aria-invalid={error !== undefined} aria-describedby={error ? `${id}-error` : undefined}
        className="min-h-12 rounded-md border-2 border-[#5B6870] px-3 aria-invalid:border-[#A3180F]"
      />
      {error && <p id={`${id}-error`} className="text-[0.95rem] text-[#A3180F]">{error}</p>}
    </div>
  )
}

export function BookDemoButton({ children }: { children: ReactNode }) {
  const open = useContext(OpenContext)
  return <button type="button" className="button" onClick={open}>{children}</button>
}
