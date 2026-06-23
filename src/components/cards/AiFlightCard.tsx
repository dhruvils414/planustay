'use client'

import { useState } from 'react'
import type { AiFlight, AiFlightLeg } from '../../types'
import { Plane, ArrowRight } from '../Icons'

interface Props {
  items: AiFlight[]
  total?: number
  /** Send a natural-language choice back to the assistant (wired to quick-reply). */
  onChoose?: (text: string) => void
}

const TOP = 3

function Leg({ leg }: { leg: AiFlightLeg }) {
  return (
    <div className="flex items-center gap-2 text-xs text-slate-600">
      <span className="w-14 shrink-0 font-semibold text-slate-400">{leg.label}</span>
      <span className="font-semibold text-slate-800">{leg.from}</span>
      <ArrowRight width={12} height={12} className="text-slate-300" />
      <span className="font-semibold text-slate-800">{leg.to}</span>
      <span className="text-slate-400">·</span>
      <span>{leg.depart_date} {leg.depart_time}→{leg.arrive_time}</span>
      <span className="text-slate-400">·</span>
      <span>{leg.duration}</span>
      <span
        className={
          leg.stops === 0
            ? 'ml-auto rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700'
            : 'ml-auto rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700'
        }
      >
        {leg.stops === 0 ? 'Direct' : `${leg.stops} stop${leg.stops > 1 ? 's' : ''}`}
      </span>
    </div>
  )
}

export default function AiFlightCard({ items, total, onChoose }: Props) {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? items : items.slice(0, TOP)
  const more = items.length - TOP

  return (
    <div className="mt-3 space-y-2.5">
      <div className="text-xs font-medium text-slate-400">
        {total ? `${total} options found · ` : ''}showing {shown.length}
      </div>

      {shown.map((f, idx) => {
        const airline = f.legs[0]?.airline || 'Flight'
        const code = f.legs[0]?.airline_code || ''
        return (
          <div
            key={f.id || idx}
            className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-brand-300 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-[11px] font-bold text-slate-700">
                  {code || <Plane width={16} height={16} />}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{airline}</div>
                  <div className="text-[11px] text-slate-400">
                    {f.refundable ? 'Refundable' : 'Non-refundable'} · {f.baggage}
                  </div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-base font-bold text-slate-900">{f.price_display}</div>
              </div>
            </div>

            <div className="mt-2.5 space-y-1.5 border-t border-slate-100 pt-2.5">
              {f.legs.map((leg, i) => (
                <Leg key={i} leg={leg} />
              ))}
            </div>

            {onChoose && (
              <div className="mt-3 flex justify-end">
                <button
                  onClick={() =>
                    onChoose(
                      `I'll take this flight: ${airline} ${f.price_display} (${f.legs
                        .map((l) => `${l.from}→${l.to} ${l.depart_date}`)
                        .join(', ')}). Please continue.`,
                    )
                  }
                  className="rounded-xl bg-slate-900 px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
                >
                  Select this flight
                </button>
              </div>
            )}
          </div>
        )
      })}

      {!expanded && more > 0 && (
        <button
          onClick={() => setExpanded(true)}
          className="w-full rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-brand-700 transition hover:border-brand-300 hover:bg-brand-50"
        >
          Show {more} more option{more > 1 ? 's' : ''}
        </button>
      )}
      {expanded && items.length > TOP && (
        <button
          onClick={() => setExpanded(false)}
          className="w-full rounded-xl border border-slate-200 bg-white py-2 text-xs font-semibold text-slate-500 transition hover:bg-slate-50"
        >
          Show less
        </button>
      )}
    </div>
  )
}
