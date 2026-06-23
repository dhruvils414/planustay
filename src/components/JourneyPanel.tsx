'use client'

import { useState } from 'react'
import type { BookingMode } from '../types'
import { cell, type ResultType } from '../lib/flightTable'
import { Plane, Hotel, Car, Calendar, Compass, Check, X, ArrowRight } from './Icons'

export interface JourneyItem {
  kind: 'flight' | 'hotel' | 'car'
  title: string
  sub: string
  price: number
  priceDisplay: string
}

interface Props {
  traveler?: string
  mode?: BookingMode
  options: { type: ResultType; rows: Record<string, string>[] } | null
  journey: JourneyItem[]
  onSelectOption: (row: Record<string, string>, num: string) => void
  onRemoveItem?: (index: number) => void
  onClearJourney: () => void
  onConfirmTrip?: (ref: string) => void
}

const TOP = 3
const TYPE_ICON: Record<string, typeof Plane> = { flight: Plane, hotel: Hotel, car: Car }
const TYPE_LABEL: Record<string, string> = { flight: 'Flight', hotel: 'Stay', car: 'Car' }
// Soft warm tints per type (Navan-style: calm color accents, not loud)
const TINT: Record<string, string> = {
  flight: 'bg-indigo-50 text-indigo-500',
  hotel: 'bg-amber-50 text-amber-600',
  car: 'bg-emerald-50 text-emerald-600',
}

function optionFields(type: ResultType, row: Record<string, string>) {
  if (type === 'hotel')
    return { title: cell(row, 'hotel', 'name', 'property') || 'Hotel', sub: cell(row, 'check', 'dates', 'night', 'area') }
  if (type === 'car')
    return { title: cell(row, 'vehicle', 'car', 'vendor') || 'Car', sub: cell(row, 'pickup', 'dates', 'type') }
  return { title: cell(row, 'airline') || 'Flight', sub: cell(row, 'outbound', 'depart') }
}

export default function JourneyPanel({
  traveler,
  mode = 'single',
  options,
  journey,
  onSelectOption,
  onRemoveItem,
  onClearJourney,
  onConfirmTrip,
}: Props) {
  const [expanded, setExpanded] = useState(false)
  const [confirmed, setConfirmed] = useState<string | null>(null)

  const rows = options?.rows ?? []
  const shown = expanded ? rows : rows.slice(0, TOP)
  const more = rows.length - TOP
  const total = journey.reduce((s, j) => s + j.price, 0)
  const currency = journey[0]?.priceDisplay.replace(/[\d.,\s]/g, '') || '$'
  const typeLabel = options?.type === 'hotel' ? 'Hotels' : options?.type === 'car' ? 'Cars' : 'Flights'
  const optType = options?.type ?? 'flight'
  const OptIcon = TYPE_ICON[optType] ?? Plane
  const empty = journey.length === 0 && !options
  const ctaLabel = mode === 'corporate' ? 'Submit for approval' : 'Confirm trip'

  return (
    <aside
      className="scroll-thin flex h-full w-80 shrink-0 flex-col overflow-y-auto border-l border-black/[0.06] md:w-[28rem]"
      style={{ backgroundColor: '#F5F2ED' }}
    >
      {/* Header */}
      <div className="px-6 pb-3 pt-6">
        <h2 className="text-xl font-bold tracking-tight text-slate-900">Your trip</h2>
        <p className="mt-1 text-sm text-slate-500">
          {traveler ? `For ${traveler}` : 'Plan your business trip with Aria'}
        </p>
      </div>

      {/* Empty state */}
      {empty && (
        <div className="flex flex-1 flex-col items-center justify-center px-10 text-center">
          <div className="grid h-14 w-14 place-items-center rounded-2xl bg-white text-slate-400 shadow-sm ring-1 ring-black/[0.04]">
            <Compass width={24} height={24} />
          </div>
          <p className="mt-5 text-base font-semibold text-slate-900">Nothing planned yet</p>
          <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
            Tell Aria where you&apos;re headed. Flights, stays, and cars will show up here to build
            your itinerary.
          </p>
        </div>
      )}

      {/* Itinerary */}
      {journey.length > 0 && (
        <div className="px-6 pb-2">
          <div className="mb-2 flex items-center justify-between">
            <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Itinerary</span>
            <button onClick={onClearJourney} className="text-xs font-medium text-slate-400 transition hover:text-rose-500">
              Clear
            </button>
          </div>

          <div className="space-y-3">
            {journey.map((j, i) => {
              const Icon = TYPE_ICON[j.kind]
              return (
                <div key={i} className="group flex items-center gap-3.5 rounded-2xl bg-white p-3.5 shadow-sm ring-1 ring-black/[0.04]">
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${TINT[j.kind]}`}>
                    <Icon width={18} height={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="text-[11px] font-medium uppercase tracking-wide text-slate-400">{TYPE_LABEL[j.kind]}</div>
                    <div className="truncate text-sm font-semibold text-slate-900">{j.title}</div>
                    {j.sub && <div className="truncate text-xs text-slate-400">{j.sub}</div>}
                  </div>
                  <div className="shrink-0 text-sm font-bold tabular-nums text-slate-900">{j.priceDisplay}</div>
                  {onRemoveItem && (
                    <button
                      onClick={() => onRemoveItem(i)}
                      className="shrink-0 text-slate-300 opacity-0 transition group-hover:opacity-100 hover:text-rose-500"
                      aria-label="Remove"
                    >
                      <X width={15} height={15} />
                    </button>
                  )}
                </div>
              )
            })}

            {/* Activities placeholder */}
            <div className="flex items-center gap-3.5 rounded-2xl border border-dashed border-black/[0.08] bg-white/40 p-3.5">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-400">
                <Calendar width={18} height={18} />
              </span>
              <div className="flex-1">
                <div className="text-sm font-semibold text-slate-500">Activities &amp; meetings</div>
                <div className="text-xs text-slate-400">Find events &amp; meeting spaces</div>
              </div>
              <span className="rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-slate-400">Soon</span>
            </div>
          </div>
        </div>
      )}

      {/* Options to add */}
      {options && (
        <div className="px-6 pb-2 pt-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-400">
            <OptIcon width={13} height={13} /> {typeLabel} to add
          </div>
          <div className="space-y-3">
            {shown.map((row, idx) => {
              const num = cell(row, '#') || String(idx + 1)
              const price = cell(row, 'price')
              const { title, sub } = optionFields(options.type, row)
              return (
                <button
                  key={idx}
                  onClick={() => onSelectOption(row, num)}
                  className="flex w-full items-center gap-3.5 rounded-2xl bg-white p-3.5 text-left shadow-sm ring-1 ring-black/[0.04] transition hover:shadow-md hover:ring-black/[0.08]"
                >
                  <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl ${TINT[optType]}`}>
                    <OptIcon width={18} height={18} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-slate-900">{title}</div>
                    {sub && <div className="truncate text-xs text-slate-400">{sub}</div>}
                  </div>
                  {price && <div className="shrink-0 text-sm font-bold tabular-nums text-slate-900">{price}</div>}
                  <ArrowRight width={16} height={16} className="shrink-0 text-slate-300" />
                </button>
              )
            })}
            {!expanded && more > 0 && (
              <button onClick={() => setExpanded(true)} className="w-full py-1.5 text-xs font-semibold text-slate-500 transition hover:text-slate-700">
                Show {more} more
              </button>
            )}
            {expanded && rows.length > TOP && (
              <button onClick={() => setExpanded(false)} className="w-full py-1.5 text-xs font-semibold text-slate-400 transition hover:text-slate-600">
                Show less
              </button>
            )}
          </div>
        </div>
      )}

      {/* Sticky footer: total + confirm */}
      {journey.length > 0 && (
        <div className="sticky bottom-0 mt-auto border-t border-black/[0.06] bg-[#F5F2ED]/90 px-6 py-4 backdrop-blur">
          <div className="mb-3 flex items-end justify-between">
            <span className="text-sm font-medium text-slate-500">Estimated total</span>
            <span className="text-2xl font-bold tracking-tight text-slate-900">
              {currency}
              {total.toFixed(2)}
            </span>
          </div>
          {confirmed ? (
            <div className="flex items-center gap-3 rounded-xl bg-emerald-50 px-3 py-2.5 ring-1 ring-emerald-100">
              <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-emerald-500 text-white">
                <Check width={14} height={14} />
              </span>
              <div className="min-w-0 flex-1">
                <div className="text-sm font-semibold text-emerald-700">
                  {mode === 'corporate' ? 'Submitted for approval' : 'Trip confirmed'}
                </div>
                <div className="truncate text-[11px] text-emerald-600">Ref {confirmed} · demo</div>
              </div>
              <button onClick={() => { setConfirmed(null); onClearJourney() }} className="shrink-0 text-[11px] font-semibold text-emerald-700 underline">
                New
              </button>
            </div>
          ) : (
            <button
              onClick={() => {
                const ref = 'PU-' + Math.random().toString(36).slice(2, 8).toUpperCase()
                setConfirmed(ref)
                onConfirmTrip?.(ref)
              }}
              className="w-full rounded-full bg-slate-900 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
            >
              {ctaLabel}
            </button>
          )}
        </div>
      )}
    </aside>
  )
}
