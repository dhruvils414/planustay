import { useState } from 'react'
import type { Traveler } from '../../types'
import { Check, Star } from '../Icons'

interface Props {
  items: Traveler[]
}

export default function TravelerCard({ items }: Props) {
  const [selected, setSelected] = useState<Set<string>>(new Set(items.map((t) => t.id)))

  const toggle = (id: string) =>
    setSelected((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  return (
    <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <div className="mb-2 flex items-center justify-between px-1">
        <span className="text-xs font-semibold uppercase tracking-wide text-slate-400">
          Travel party
        </span>
        <span className="text-xs font-semibold text-brand-600">{selected.size} selected</span>
      </div>
      <div className="space-y-1">
        {items.map((t) => {
          const on = selected.has(t.id)
          return (
            <button
              key={t.id}
              onClick={() => toggle(t.id)}
              className={`flex w-full items-center gap-3 rounded-xl border p-2 text-left transition ${
                on
                  ? 'border-brand-200 bg-brand-50/60'
                  : 'border-transparent bg-white hover:bg-slate-50'
              }`}
            >
              <div
                className={`grid h-9 w-9 shrink-0 place-items-center rounded-full text-xs font-bold text-white ${t.avatarColor}`}
              >
                {t.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5">
                  <span className="truncate text-sm font-semibold text-slate-900">{t.name}</span>
                  {t.loyalty && (
                    <span className="inline-flex shrink-0 items-center gap-0.5 rounded bg-amber-50 px-1 py-0.5 text-[9px] font-semibold text-amber-700">
                      <Star width={8} height={8} /> {t.loyalty.split(' ')[0]}
                    </span>
                  )}
                </div>
                <span className="truncate text-xs text-slate-500">
                  {t.role}
                  {t.department ? ` · ${t.department}` : ''}
                </span>
              </div>
              <div
                className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 transition ${
                  on ? 'border-brand-600 bg-brand-600 text-white' : 'border-slate-300'
                }`}
              >
                {on && <Check width={12} height={12} />}
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
