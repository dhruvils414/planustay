import type { ItineraryKind } from '../types'
import { Plane, Hotel, Car, Briefcase, Coffee } from './Icons'

export interface MapPin {
  id: string
  label: string
  sub?: string
  kind: ItineraryKind
  x: number // 0-100 (%)
  y: number // 0-100 (%)
}

const pinIcon: Record<ItineraryKind, React.ReactNode> = {
  flight: <Plane width={13} height={13} />,
  hotel: <Hotel width={13} height={13} />,
  transfer: <Car width={13} height={13} />,
  meeting: <Briefcase width={13} height={13} />,
  meal: <Coffee width={13} height={13} />,
}

/**
 * A stylized, dependency-free "map" canvas (à la Mindtrip) — abstract streets,
 * river, parks, and animated route connecting the trip's pins. Swap the SVG for
 * a real map (Mapbox/Google) later without changing the pin API.
 */
export default function MapCanvas({
  pins,
  title = 'Frankfurt',
  height = 240,
  showRoute = true,
}: {
  pins: MapPin[]
  title?: string
  height?: number
  showRoute?: boolean
}) {
  const route = pins.map((p) => `${p.x},${p.y}`).join(' ')

  return (
    <div
      className="relative overflow-hidden rounded-2xl ring-1 ring-slate-200"
      style={{ height }}
    >
      {/* base */}
      <div className="absolute inset-0 bg-[linear-gradient(135deg,#eef2ff,#f5f3ff_45%,#fdf2f8)]" />

      {/* abstract map svg */}
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 100 100" preserveAspectRatio="none">
        {/* parks */}
        <ellipse cx="22" cy="28" rx="14" ry="10" fill="#bbf7d0" opacity="0.6" />
        <ellipse cx="80" cy="74" rx="16" ry="11" fill="#bbf7d0" opacity="0.55" />
        {/* river */}
        <path d="M-5 62 C20 52, 35 78, 60 66 S95 58, 110 70" fill="none" stroke="#93c5fd" strokeWidth="6" strokeLinecap="round" opacity="0.7" />
        {/* streets */}
        <g stroke="#cbd5e1" strokeWidth="0.8" opacity="0.8">
          <path d="M0 18 H100 M0 40 H100 M0 82 H100" />
          <path d="M16 0 V100 M44 0 V100 M70 0 V100 M88 0 V100" />
        </g>
        <g stroke="#e2e8f0" strokeWidth="0.5" opacity="0.9">
          <path d="M0 30 H100 M0 55 H100 M0 70 H100" />
          <path d="M30 0 V100 M58 0 V100" />
        </g>
        {/* route */}
        {showRoute && pins.length > 1 && (
          <polyline
            points={route}
            fill="none"
            stroke="#4f46e5"
            strokeWidth="1.1"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="3 2.5"
          />
        )}
      </svg>

      {/* pins */}
      {pins.map((p, i) => (
        <div
          key={p.id}
          className="group absolute -translate-x-1/2 -translate-y-full"
          style={{ left: `${p.x}%`, top: `${p.y}%` }}
        >
          <div className="relative flex flex-col items-center">
            <div className="grid h-7 w-7 place-items-center rounded-full bg-brand-600 text-white shadow-md ring-2 ring-white">
              {pinIcon[p.kind]}
            </div>
            <span className="h-2 w-2 -translate-y-1 rotate-45 bg-brand-600 ring-2 ring-white" />
            {/* index badge */}
            <span className="absolute -right-1.5 -top-1.5 grid h-4 w-4 place-items-center rounded-full bg-white text-[9px] font-bold text-brand-700 ring-1 ring-brand-200">
              {i + 1}
            </span>
            {/* hover label */}
            <div className="pointer-events-none absolute bottom-full mb-1 hidden whitespace-nowrap rounded-lg bg-slate-900 px-2 py-1 text-[11px] font-semibold text-white shadow-lg group-hover:block">
              {p.label}
              {p.sub && <span className="block font-normal text-slate-300">{p.sub}</span>}
            </div>
          </div>
        </div>
      ))}

      {/* overlay chrome */}
      <div className="absolute left-3 top-3 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800 shadow-sm backdrop-blur">
        📍 {title}
      </div>
      <div className="absolute bottom-3 right-3 flex flex-col gap-1">
        <button className="grid h-7 w-7 place-items-center rounded-lg bg-white/90 text-base font-bold text-slate-600 shadow-sm backdrop-blur transition hover:bg-white">
          +
        </button>
        <button className="grid h-7 w-7 place-items-center rounded-lg bg-white/90 text-base font-bold text-slate-600 shadow-sm backdrop-blur transition hover:bg-white">
          −
        </button>
      </div>
    </div>
  )
}
