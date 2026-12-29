'use client'

import { useId, useState } from 'react'
import { lostRevenue, type LostRevenueInput } from './lostRevenue'
import type { RangeField, SiteConfig } from '../microsite/types'

const dollars = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 })
const whole = new Intl.NumberFormat('en-US')

const FORMAT: Record<keyof LostRevenueInput, (n: number) => string> = {
  missedPerWeek: String,
  averageValue: (n) => dollars.format(n),
  buyRate: (n) => `${n}%`,
  locations: String,
}

export function Calculator({ heading, intro, fields, unit }: SiteConfig['calculator']) {
  const [values, setValues] = useState<LostRevenueInput>({
    missedPerWeek: fields.missedPerWeek.value,
    averageValue: fields.averageValue.value,
    buyRate: fields.buyRate.value,
    locations: fields.locations.value,
  })
  const result = lostRevenue(values)
  const keys = Object.keys(fields) as (keyof LostRevenueInput)[]

  return (
    <section id="cost" className="tone-calculator py-16 sm:py-24">
      <div className="wrap grid gap-x-16 gap-y-10 lg:grid-cols-2">
        <div className="flex flex-col">
          <h2 className="text-4xl sm:text-5xl">{heading}</h2>
          <p className="mt-4 max-w-md">{intro}</p>
          <output className="mt-auto block pt-10" aria-live="polite">
            <span className="display block text-[clamp(3.5rem,10vw,7.5rem)] tabular-nums">{dollars.format(result.perYear)}</span>
            <span className="mt-3 block text-xl">
              a year, from {whole.format(result.salesPerYear)} {unit} that never happened.
            </span>
          </output>
        </div>
        <div className="grid content-center gap-5">
          {keys.map((k) => (
            <Slider key={k} field={fields[k]} value={values[k]} text={FORMAT[k](values[k])} onChange={(v) => setValues((prev) => ({ ...prev, [k]: v }))} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Slider({ field, value, text, onChange }: { field: RangeField; value: number; text: string; onChange: (v: number) => void }) {
  const id = useId()
  return (
    <div>
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="font-semibold">{field.label}</label>
        <span className="text-2xl font-bold tabular-nums" aria-hidden="true">{text}</span>
      </div>
      <input
        id={id} type="range" className="range" min={field.min} max={field.max} step={field.step}
        value={value} aria-valuetext={text} onChange={(e) => onChange(Number(e.target.value))}
      />
    </div>
  )
}
