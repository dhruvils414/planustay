'use client'

import { useEffect, useState } from 'react'
import { cell, priceNumber, type ResultType } from '../lib/flightTable'
import { Plane, Hotel, Car, Check } from './Icons'

export type CanvasStatus = 'idle' | 'scanning' | 'awaiting' | 'processed'

export interface SelectedItem {
  kind: 'flight' | 'hotel' | 'car'
  title: string
  meta: string
  priceDisplay: string
}

interface Props {
  status: CanvasStatus
  resultType: ResultType | null
  cards: Record<string, string>[]
  selected: SelectedItem[]
  showApproval: boolean
  onSelectCard: (row: Record<string, string>, index: number) => void
}

const TYPE_ICON: Record<string, typeof Plane> = { flight: Plane, hotel: Hotel, car: Car }

const STEPS: Record<string, string[]> = {
  flight: ['query airlines', 'evaluate policy v3.1', 'rank in-policy fares'],
  hotel: ['search properties', 'check nightly caps', 'rank by location & price'],
  car: ['query vendors', 'check class policy', 'rank rates'],
}

const STATUS_META: Record<CanvasStatus, { label: string; dot: string; pulse: boolean }> = {
  idle: { label: 'idle', dot: 'bg-slate-500', pulse: false },
  scanning: { label: 'scanning', dot: 'bg-amber-400', pulse: true },
  awaiting: { label: 'awaiting input', dot: 'bg-sky-400', pulse: true },
  processed: { label: 'processed', dot: 'bg-emerald-400', pulse: false },
}

function fields(type: ResultType, row: Record<string, string>) {
  if (type === 'hotel')
    return { title: cell(row, 'hotel', 'name', 'property') || 'Hotel', meta: cell(row, 'area', 'check', 'dates', 'night') }
  if (type === 'car')
    return { title: cell(row, 'vehicle', 'car', 'vendor') || 'Car', meta: cell(row, 'type', 'pickup', 'dates') }
  return { title: cell(row, 'airline') || 'Flight', meta: cell(row, 'outbound', 'depart', 'stops') }
}

/** Heuristic policy light until real policy data is wired in. */
function policyOf(price: number, median: number) {
  if (!median || price <= median) return { light: 'green', code: 'IN_POLICY', reason: 'Within fare policy' }
  if (price <= median * 1.5) return { light: 'amber', code: 'OVER_TARGET', reason: 'Above target fare — needs note' }
  return { light: 'red', code: 'OUT_OF_POLICY', reason: 'Exceeds policy cap' }
}

const LIGHT: Record<string, string> = {
  green: 'bg-emerald-400 shadow-[0_0_8px_2px_rgba(52,211,153,0.6)]',
  amber: 'bg-amber-400 shadow-[0_0_8px_2px_rgba(251,191,36,0.55)]',
  red: 'bg-rose-500 shadow-[0_0_8px_2px_rgba(244,63,94,0.5)]',
}
const LIGHT_TEXT: Record<string, string> = { green: 'text-emerald-300', amber: 'text-amber-300', red: 'text-rose-300' }

export default function BookingCanvas({ status, resultType, cards, selected, showApproval, onSelectCard }: Props) {
  const [step, setStep] = useState(0)
  const steps = STEPS[resultType ?? 'flight'] ?? STEPS.flight

  // Tick progress steps while scanning.
  useEffect(() => {
    if (status !== 'scanning') {
      setStep(0)
      return
    }
    setStep(0)
    const t1 = setTimeout(() => setStep(1), 700)
    const t2 = setTimeout(() => setStep(2), 1500)
    return () => {
      clearTimeout(t1)
      clearTimeout(t2)
    }
  }, [status, resultType])

  const prices = cards.map((r) => priceNumber(cell(r, 'price'))).filter(Boolean).sort((a, b) => a - b)
  const median = prices.length ? prices[Math.floor(prices.length / 2)] : 0
  const sm = STATUS_META[status]
  const TypeIcon = TYPE_ICON[resultType ?? 'flight'] ?? Plane

  return (
    <aside
      className="scroll-thin hidden h-full w-[30rem] shrink-0 flex-col overflow-y-auto border-l border-white/10 text-slate-200 lg:flex"
      style={{ background: 'linear-gradient(180deg,#0a0e1a 0%,#070a12 100%)' }}
    >
      {/* Header status */}
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/10 bg-[#0a0e1a]/85 px-5 py-3.5 backdrop-blur">
        <span className="font-mono text-xs uppercase tracking-[0.2em] text-slate-400">booking canvas</span>
        <span className="flex items-center gap-2 rounded-full bg-white/5 px-2.5 py-1">
          <span className={`h-2 w-2 rounded-full ${sm.dot} ${sm.pulse ? 'animate-pulse' : ''}`} />
          <span className="font-mono text-[11px] uppercase tracking-wider text-slate-300">{sm.label}</span>
        </span>
      </div>

      {/* Scanning: progress steps */}
      {status === 'scanning' && (
        <div className="px-6 py-6">
          <div className="space-y-3">
            {steps.map((s, i) => {
              const done = i < step
              const active = i === step
              return (
                <div key={s} className="flex items-center gap-3">
                  <span
                    className={`grid h-5 w-5 place-items-center rounded-full border ${
                      done
                        ? 'border-emerald-400/40 bg-emerald-400/20 text-emerald-300'
                        : active
                          ? 'border-sky-400/50 bg-sky-400/10 text-sky-300'
                          : 'border-white/10 text-slate-600'
                    }`}
                  >
                    {done ? <Check width={11} height={11} /> : <span className={`h-1.5 w-1.5 rounded-full ${active ? 'animate-pulse bg-sky-400' : 'bg-slate-600'}`} />}
                  </span>
                  <span className={`font-mono text-xs ${done ? 'text-slate-400 line-through' : active ? 'text-slate-100' : 'text-slate-600'}`}>
                    {s}
                  </span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Idle empty */}
      {status === 'idle' && selected.length === 0 && (
        <div className="flex flex-1 flex-col items-center justify-center px-10 text-center">
          <div className="grid h-12 w-12 place-items-center rounded-xl bg-white/[0.04] text-slate-500 ring-1 ring-white/10">
            <TypeIcon width={22} height={22} />
          </div>
          <p className="mt-4 font-mono text-xs uppercase tracking-wider text-slate-500">awaiting request</p>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-500">
            Ask Aria to find flights or hotels. Options stream in here with live policy checks.
          </p>
        </div>
      )}

      {/* Results: option cards */}
      {(status === 'awaiting' || (status === 'processed' && cards.length > 0)) && cards.length > 0 && (
        <div className="px-5 pb-2 pt-4">
          <div className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">
            <TypeIcon width={13} height={13} /> {resultType ?? 'flight'} options · {cards.length}
          </div>
          <div className="space-y-2.5">
            {cards.map((row, idx) => {
              const price = priceNumber(cell(row, 'price'))
              const priceStr = cell(row, 'price')
              const { title, meta } = fields(resultType ?? 'flight', row)
              const pol = policyOf(price, median)
              const bad = pol.light === 'red'
              const isHotel = resultType === 'hotel'
              // Real photo when the data carries one; tasteful placeholder until then.
              const photoUrl = cell(row, 'image', 'photo', 'thumbnail')
              return (
                <button
                  key={idx}
                  disabled={bad}
                  onClick={() => !bad && onSelectCard(row, idx)}
                  style={{ animationDelay: `${idx * 70}ms` }}
                  className={`animate-rise w-full rounded-xl border p-3 text-left transition ${
                    bad
                      ? 'cursor-not-allowed border-white/5 bg-white/[0.02] opacity-40'
                      : 'border-white/10 bg-white/[0.04] hover:border-violet-400/50 hover:bg-white/[0.07]'
                  }`}
                >
                  <div className="flex gap-3">
                    {isHotel && (
                      <div className="h-14 w-16 shrink-0 overflow-hidden rounded-lg ring-1 ring-white/10">
                        {photoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={photoUrl} alt={title} className="h-full w-full object-cover" />
                        ) : (
                          <div
                            className="flex h-full w-full items-center justify-center"
                            style={{
                              background: `linear-gradient(135deg, hsl(${(idx * 53) % 360} 38% 32%), hsl(${(idx * 53 + 50) % 360} 44% 20%))`,
                            }}
                          >
                            <Hotel width={18} height={18} className="text-white/70" />
                          </div>
                        )}
                      </div>
                    )}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <div className="truncate text-sm font-semibold text-white">{title}</div>
                          {meta && <div className="mt-0.5 truncate font-mono text-[11px] text-slate-400">{meta}</div>}
                        </div>
                        <div className="shrink-0 font-mono text-sm font-bold text-white">{priceStr}</div>
                      </div>
                      <div className="mt-2 flex items-center gap-2">
                        <span className={`h-2 w-2 rounded-full ${LIGHT[pol.light]}`} />
                        <span className={`font-mono text-[10px] uppercase tracking-wider ${LIGHT_TEXT[pol.light]}`}>{pol.code}</span>
                        <span className="truncate text-[11px] text-slate-500">· {pol.reason}</span>
                      </div>
                    </div>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      )}

      {/* Trip summary + approval */}
      {selected.length > 0 && (
        <div className="mt-auto border-t border-white/10 px-5 py-4">
          <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">trip summary</div>
          <div className="space-y-1.5">
            {selected.map((s, i) => {
              const Icon = TYPE_ICON[s.kind]
              return (
                <div key={i} className="flex items-center gap-2.5 rounded-lg bg-white/[0.03] px-3 py-2">
                  <Icon width={14} height={14} className="text-violet-300" />
                  <span className="min-w-0 flex-1 truncate text-sm text-white">{s.title}</span>
                  <span className="font-mono text-xs font-semibold text-white">{s.priceDisplay}</span>
                </div>
              )
            })}
          </div>

          {showApproval && (
            <div className="mt-4">
              <div className="mb-2 font-mono text-[11px] uppercase tracking-wider text-slate-400">approval workflow</div>
              <div className="relative space-y-3 pl-5">
                <div className="absolute left-[5px] top-1 bottom-2 w-px bg-white/10" />
                {[
                  { label: 'Submitted', state: 'done' },
                  { label: 'Manager review', state: 'active' },
                  { label: 'Travel desk', state: 'pending' },
                  { label: 'Confirmed', state: 'pending' },
                ].map((a) => (
                  <div key={a.label} className="relative flex items-center gap-2">
                    <span
                      className={`absolute -left-5 h-[11px] w-[11px] rounded-full ring-4 ring-[#0a0e1a] ${
                        a.state === 'done' ? 'bg-emerald-400' : a.state === 'active' ? 'animate-pulse bg-sky-400' : 'bg-slate-600'
                      }`}
                    />
                    <span className={`text-xs ${a.state === 'pending' ? 'text-slate-500' : 'text-slate-200'}`}>{a.label}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </aside>
  )
}
