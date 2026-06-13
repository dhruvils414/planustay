interface Segment {
  label: string
  value: number
  color: string
}

/** Donut chart built from stacked SVG circle dash-arrays. */
export function Donut({
  segments,
  size = 150,
  thickness = 18,
  centerLabel,
  centerSub,
}: {
  segments: Segment[]
  size?: number
  thickness?: number
  centerLabel: string
  centerSub: string
}) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  let offset = 0

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={thickness} />
        {segments.map((s) => {
          const len = (s.value / total) * c
          const dash = `${len} ${c - len}`
          const el = (
            <circle
              key={s.label}
              cx={size / 2}
              cy={size / 2}
              r={r}
              fill="none"
              stroke={s.color}
              strokeWidth={thickness}
              strokeDasharray={dash}
              strokeDashoffset={-offset}
              strokeLinecap="round"
            />
          )
          offset += len
          return el
        })}
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-xl font-extrabold text-slate-900">{centerLabel}</span>
        <span className="text-[11px] font-medium text-slate-400">{centerSub}</span>
      </div>
    </div>
  )
}

/** Budget consumption ring — green→amber→rose as it fills. */
export function BudgetRing({
  spent,
  budget,
  size = 132,
  thickness = 14,
}: {
  spent: number
  budget: number
  size?: number
  thickness?: number
}) {
  const pct = Math.min(spent / budget, 1)
  const r = (size - thickness) / 2
  const c = 2 * Math.PI * r
  const color = pct < 0.7 ? '#10b981' : pct < 0.9 ? '#f59e0b' : '#ef4444'

  return (
    <div className="relative" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#f1f5f9" strokeWidth={thickness} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={thickness}
          strokeDasharray={`${pct * c} ${c}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-extrabold text-slate-900">{Math.round(pct * 100)}%</span>
        <span className="text-[11px] font-medium text-slate-400">of budget</span>
      </div>
    </div>
  )
}
