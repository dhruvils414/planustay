import type { Flight } from '../../types'
import { Plane, Shield, Alert, Leaf, ArrowRight } from '../Icons'

interface Props {
  items: Flight[]
  onSelect: (f: Flight) => void
}

export default function FlightCard({ items, onSelect }: Props) {
  return (
    <div className="mt-3 space-y-2.5">
      {items.map((f) => (
        <div
          key={f.id}
          className="group rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:border-brand-300 hover:shadow-md"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-slate-100 text-xs font-bold text-slate-700">
                {f.airlineCode}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-sm font-semibold text-slate-900">{f.airline}</span>
                  <span className="text-xs text-slate-400">{f.flightNo}</span>
                </div>
                <span className="text-xs text-slate-500">{f.cabin}</span>
              </div>
            </div>
            {f.policyOk ? (
              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-[11px] font-medium text-emerald-700">
                <Shield width={12} height={12} /> In policy
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 px-2 py-0.5 text-[11px] font-medium text-amber-700">
                <Alert width={12} height={12} /> Out of policy
              </span>
            )}
          </div>

          <div className="mt-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="text-center">
                <div className="text-lg font-bold leading-none text-slate-900">{f.depart}</div>
                <div className="mt-0.5 text-xs text-slate-500">{f.from}</div>
              </div>
              <div className="flex w-24 flex-col items-center">
                <span className="text-[11px] text-slate-400">{f.duration}</span>
                <div className="relative my-1 h-px w-full bg-slate-200">
                  <Plane
                    width={13}
                    height={13}
                    className="absolute -top-1.5 right-0 text-brand-500"
                  />
                </div>
                <span className="text-[11px] text-slate-400">
                  {f.stops === 0 ? 'Nonstop' : `${f.stops} stop`}
                </span>
              </div>
              <div className="text-center">
                <div className="text-lg font-bold leading-none text-slate-900">{f.arrive}</div>
                <div className="mt-0.5 text-xs text-slate-500">{f.to}</div>
              </div>
            </div>

            <div className="text-right">
              <div className="text-xl font-extrabold text-slate-900">
                ${f.price.toLocaleString()}
              </div>
              <div className="flex items-center justify-end gap-1 text-[11px] text-slate-400">
                <Leaf width={11} height={11} /> {f.co2kg} kg CO₂
              </div>
            </div>
          </div>

          <button
            onClick={() => onSelect(f)}
            className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-xl bg-brand-600 py-2 text-sm font-semibold text-white transition hover:bg-brand-700"
          >
            Select flight <ArrowRight width={15} height={15} />
          </button>
        </div>
      ))}
    </div>
  )
}
