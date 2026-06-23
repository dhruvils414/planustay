'use client'

import { useState } from 'react'
import { cell } from '../../lib/flightTable'
import { Plane, ArrowRight } from '../Icons'

interface Props {
  rows: Record<string, string>[]
  total?: number
  onChoose?: (text: string) => void
}

const TOP = 3

export default function FlightTableCards({ rows, total, onChoose }: Props) {
  const [expanded, setExpanded] = useState(false)
  const shown = expanded ? rows : rows.slice(0, TOP)
  const more = rows.length - TOP

  return (
    <div className="mt-3 space-y-2.5">
      <div className="text-xs font-medium text-slate-400">
        {total ? `${total} options · ` : ''}showing {shown.length}
      </div>

      {shown.map((row, idx) => {
        const num = cell(row, '#') || String(idx + 1)
        const airline = cell(row, 'airline') || 'Flight'
        const price = cell(row, 'price') || ''
        const outbound = cell(row, 'outbound', 'depart', 'out')
        const ret = cell(row, 'return', 'inbound')
        const stops = cell(row, 'stops', 'stop')
        const baggage = cell(row, 'baggage', 'bag')

        return (
          <div
            key={idx}
            className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-brand-300 hover:shadow-md"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <div className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-600">
                  <Plane width={16} height={16} />
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-900">{airline}</div>
                  {baggage && <div className="text-[11px] text-slate-400">Baggage: {baggage}</div>}
                </div>
              </div>
              {price && <div className="text-base font-bold text-slate-900">{price}</div>}
            </div>

            <div className="mt-2.5 space-y-1 border-t border-slate-100 pt-2.5 text-xs text-slate-600">
              {outbound && (
                <div className="flex items-center gap-2">
                  <span className="w-16 shrink-0 font-semibold text-slate-400">Outbound</span>
                  <span>{outbound}</span>
                </div>
              )}
              {ret && (
                <div className="flex items-center gap-2">
                  <span className="w-16 shrink-0 font-semibold text-slate-400">Return</span>
                  <span>{ret}</span>
                </div>
              )}
              {stops && (
                <div className="flex items-center gap-2">
                  <span className="w-16 shrink-0 font-semibold text-slate-400">Stops</span>
                  <span className="inline-flex items-center gap-1">
                    {stops}
                    {/stop|direct/i.test(stops) && <ArrowRight width={12} height={12} className="text-slate-300" />}
                  </span>
                </div>
              )}
            </div>

            {onChoose && (
              <div className="mt-3 flex justify-end">
                <button
                  onClick={() => onChoose(`I'll go with option ${num} (${airline}${price ? ` ${price}` : ''}). Please continue.`)}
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
      {expanded && rows.length > TOP && (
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
