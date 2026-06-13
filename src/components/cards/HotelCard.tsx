import type { Hotel } from '../../types'
import { Star, Shield, Alert, MapPin, Check } from '../Icons'

interface Props {
  items: Hotel[]
  onSelect: (h: Hotel) => void
}

export default function HotelCard({ items, onSelect }: Props) {
  return (
    <div className="mt-3 grid gap-2.5 sm:grid-cols-2">
      {items.map((h) => (
        <div
          key={h.id}
          className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:border-brand-300 hover:shadow-md"
        >
          <div className="relative h-24" style={{ background: h.image }}>
            <span className="absolute left-2 top-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-slate-800 backdrop-blur">
              <Star width={11} height={11} className="text-amber-500" /> {h.rating}
            </span>
            {h.policyOk ? (
              <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-emerald-500/90 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">
                <Shield width={11} height={11} /> In policy
              </span>
            ) : (
              <span className="absolute right-2 top-2 inline-flex items-center gap-1 rounded-full bg-amber-500/90 px-2 py-0.5 text-[11px] font-medium text-white backdrop-blur">
                <Alert width={11} height={11} /> Over cap
              </span>
            )}
          </div>

          <div className="p-3">
            <h4 className="truncate text-sm font-semibold text-slate-900">{h.name}</h4>
            <div className="mt-0.5 flex items-center gap-1 text-xs text-slate-500">
              <MapPin width={12} height={12} /> {h.area} · {h.distanceToOffice}
            </div>

            <div className="mt-2 flex flex-wrap gap-1">
              {h.perks.slice(0, 3).map((p) => (
                <span
                  key={p}
                  className="inline-flex items-center gap-1 rounded-md bg-slate-100 px-1.5 py-0.5 text-[10px] font-medium text-slate-600"
                >
                  <Check width={10} height={10} /> {p}
                </span>
              ))}
            </div>

            <div className="mt-3 flex items-end justify-between">
              <div>
                <span className="text-lg font-extrabold text-slate-900">${h.pricePerNight}</span>
                <span className="text-xs text-slate-400"> /night</span>
              </div>
              <button
                onClick={() => onSelect(h)}
                className="rounded-lg bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-700"
              >
                Select
              </button>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
