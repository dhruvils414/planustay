import { useMemo, useState } from 'react'
import type {
  ExpenseCategory,
  ExpenseStatus,
  ItineraryKind,
  TripDetail,
} from '../../types'
import { travelers as allTravelers } from '../../data/mockData'
import { frankfurtPins } from '../../data/tripData'
import MapCanvas from '../MapCanvas'
import { BudgetRing, Donut } from './Charts'
import {
  Plane,
  Hotel,
  Car,
  Coffee,
  Briefcase,
  Wallet,
  TrendUp,
  Receipt,
  Camera,
  Share,
  Download,
  ChevronLeft,
  Shield,
  Alert,
  Check,
  Clock,
  Calendar,
  Users,
  CreditCard,
  MapPin,
  Dots,
} from '../Icons'

interface Props {
  trip: TripDetail
  onBack: () => void
  onOpenChat: () => void
}

const catColor: Record<ExpenseCategory, string> = {
  Flights: '#6366f1',
  Lodging: '#8b5cf6',
  Meals: '#ec4899',
  Ground: '#f59e0b',
  Misc: '#14b8a6',
}

const catIcon: Record<ExpenseCategory, React.ReactNode> = {
  Flights: <Plane width={14} height={14} />,
  Lodging: <Hotel width={14} height={14} />,
  Meals: <Coffee width={14} height={14} />,
  Ground: <Car width={14} height={14} />,
  Misc: <CreditCard width={14} height={14} />,
}

const itineraryIcon: Record<ItineraryKind, React.ReactNode> = {
  flight: <Plane width={15} height={15} />,
  hotel: <Hotel width={15} height={15} />,
  transfer: <Car width={15} height={15} />,
  meeting: <Briefcase width={15} height={15} />,
  meal: <Coffee width={15} height={15} />,
}

const statusPill: Record<ExpenseStatus, string> = {
  approved: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
  pending: 'bg-amber-50 text-amber-700 ring-amber-200',
  reimbursed: 'bg-sky-50 text-sky-700 ring-sky-200',
  flagged: 'bg-rose-50 text-rose-700 ring-rose-200',
}

const money = (n: number) => '$' + n.toLocaleString()

export default function TripDashboard({ trip, onBack, onOpenChat }: Props) {
  const [filter, setFilter] = useState<ExpenseCategory | 'All'>('All')

  const people = allTravelers.filter((t) => trip.travelerIds.includes(t.id))

  const stats = useMemo(() => {
    const spent = trip.expenses
      .filter((e) => e.status === 'approved' || e.status === 'reimbursed')
      .reduce((s, e) => s + e.amount, 0)
    const pending = trip.expenses
      .filter((e) => e.status === 'pending' || e.status === 'flagged')
      .reduce((s, e) => s + e.amount, 0)
    const flagged = trip.expenses.filter((e) => !e.policyOk).length
    const committed = spent + pending
    const remaining = trip.budget - committed
    return { spent, pending, committed, remaining, flagged }
  }, [trip])

  const byCategory = useMemo(() => {
    const map = new Map<ExpenseCategory, number>()
    trip.expenses.forEach((e) => map.set(e.category, (map.get(e.category) ?? 0) + e.amount))
    return [...map.entries()].map(([label, value]) => ({
      label,
      value,
      color: catColor[label],
    }))
  }, [trip])

  const visibleExpenses =
    filter === 'All' ? trip.expenses : trip.expenses.filter((e) => e.category === filter)

  const statusLabel: Record<TripDetail['status'], { text: string; cls: string }> = {
    upcoming: { text: 'Upcoming', cls: 'bg-white/20 text-white' },
    'in-progress': { text: 'In progress', cls: 'bg-emerald-400/90 text-emerald-950' },
    completed: { text: 'Completed', cls: 'bg-white/20 text-white' },
    'awaiting-approval': { text: 'Awaiting approval', cls: 'bg-amber-300/95 text-amber-950' },
  }
  const st = statusLabel[trip.status]

  return (
    <div className="scroll-thin h-full overflow-y-auto bg-slate-50">
      {/* ---- Hero header ---- */}
      <div className="relative overflow-hidden text-white" style={{ background: trip.cover }}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,.18),transparent_55%)]" />
        <div className="relative px-6 pb-6 pt-5 lg:px-8">
          <div className="flex items-center justify-between">
            <button
              onClick={onBack}
              className="inline-flex items-center gap-1 rounded-lg bg-white/15 px-2.5 py-1.5 text-xs font-medium text-white backdrop-blur transition hover:bg-white/25"
            >
              <ChevronLeft width={14} height={14} /> All trips
            </button>
            <div className="flex items-center gap-2">
              <button className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25">
                <Share width={14} height={14} /> Share
              </button>
              <button className="inline-flex items-center gap-1.5 rounded-lg bg-white/15 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur transition hover:bg-white/25">
                <Download width={14} height={14} /> Export
              </button>
              <button
                onClick={onOpenChat}
                className="inline-flex items-center gap-1.5 rounded-lg bg-white px-3 py-1.5 text-xs font-bold text-brand-700 shadow-sm transition hover:bg-brand-50"
              >
                Ask Aria
              </button>
            </div>
          </div>

          <div className="mt-5 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span
                className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-bold ${st.cls}`}
              >
                {trip.status === 'awaiting-approval' ? (
                  <Clock width={11} height={11} />
                ) : (
                  <Shield width={11} height={11} />
                )}
                {st.text}
              </span>
              <h1 className="mt-2 text-2xl font-extrabold tracking-tight lg:text-3xl">
                {trip.destination}, {trip.country} {trip.flag}
              </h1>
              <div className="mt-1.5 flex flex-wrap items-center gap-x-5 gap-y-1 text-sm text-white/85">
                <span className="flex items-center gap-1.5">
                  <Calendar width={14} height={14} /> {trip.dates}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock width={14} height={14} /> {trip.daysAway} days
                </span>
                <span className="flex items-center gap-1.5">
                  <Users width={14} height={14} /> {people.length} travelers
                </span>
              </div>
            </div>

            {/* Avatar stack */}
            <div className="flex -space-x-2">
              {people.slice(0, 6).map((p) => (
                <div
                  key={p.id}
                  title={p.name}
                  className={`grid h-9 w-9 place-items-center rounded-full text-xs font-bold text-white ring-2 ring-white/70 ${p.avatarColor}`}
                >
                  {p.name
                    .split(' ')
                    .map((n) => n[0])
                    .join('')}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* ---- Stat cards ---- */}
      <div className="grid grid-cols-2 gap-3 px-6 py-5 lg:grid-cols-4 lg:px-8">
        <Stat
          icon={<Wallet width={16} height={16} />}
          tint="bg-brand-50 text-brand-600"
          label="Total budget"
          value={money(trip.budget)}
          foot={`${trip.currency} · ${trip.mode}`}
        />
        <Stat
          icon={<TrendUp width={16} height={16} />}
          tint="bg-emerald-50 text-emerald-600"
          label="Spent / approved"
          value={money(stats.spent)}
          foot={`${Math.round((stats.spent / trip.budget) * 100)}% of budget`}
        />
        <Stat
          icon={<Clock width={16} height={16} />}
          tint="bg-amber-50 text-amber-600"
          label="Pending"
          value={money(stats.pending)}
          foot={`${trip.expenses.filter((e) => e.status === 'pending' || e.status === 'flagged').length} items in review`}
        />
        <Stat
          icon={<Shield width={16} height={16} />}
          tint={stats.remaining >= 0 ? 'bg-sky-50 text-sky-600' : 'bg-rose-50 text-rose-600'}
          label="Remaining"
          value={money(stats.remaining)}
          foot={stats.flagged > 0 ? `${stats.flagged} policy flags` : 'No policy flags'}
        />
      </div>

      {/* ---- Main grid ---- */}
      <div className="grid grid-cols-1 gap-5 px-6 pb-8 lg:grid-cols-3 lg:px-8">
        {/* LEFT: map + itinerary + expenses */}
        <div className="space-y-5 lg:col-span-2">
          {/* Trip map */}
          <Card>
            <div className="mb-3 flex items-center justify-between">
              <CardHead title="Trip map" sub={`${frankfurtPins.length} stops`} icon={<MapPin width={15} height={15} />} bare />
              <button className="text-xs font-semibold text-brand-600 hover:text-brand-700">
                Open full map →
              </button>
            </div>
            <MapCanvas pins={frankfurtPins} title={trip.destination} height={260} />
          </Card>

          {/* Itinerary */}
          <Card>
            <CardHead title="Itinerary" sub={`${trip.itinerary.length} stops`} icon={<Calendar width={15} height={15} />} />
            <ol className="mt-1">
              {trip.itinerary.map((it, i) => (
                <li key={it.id} className="relative flex gap-3.5 pb-5 last:pb-0">
                  {i < trip.itinerary.length - 1 && (
                    <span className="absolute left-[18px] top-9 h-full w-0.5 bg-slate-100" />
                  )}
                  <div
                    className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white shadow-sm"
                    style={{ background: trip.cover }}
                  >
                    {itineraryIcon[it.kind]}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-sm font-semibold text-slate-900">{it.title}</span>
                      <span className="shrink-0 text-xs font-medium text-slate-400">
                        {it.day} · {it.time}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500">{it.subtitle}</p>
                    {it.detail && (
                      <p className="mt-0.5 text-xs text-slate-400">
                        {it.detail}
                        {it.confirmation && (
                          <span className="ml-1 rounded bg-slate-100 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-slate-600">
                            {it.confirmation}
                          </span>
                        )}
                      </p>
                    )}
                  </div>
                </li>
              ))}
            </ol>
          </Card>

          {/* Expenses */}
          <Card>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <CardHead title="Expense management" sub={`${trip.expenses.length} expenses`} icon={<Receipt width={15} height={15} />} bare />
              <button className="inline-flex items-center gap-1.5 rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-700">
                <Camera width={14} height={14} /> Add expense
              </button>
            </div>

            {/* Category filter chips */}
            <div className="mt-3 flex flex-wrap gap-1.5">
              {(['All', 'Flights', 'Lodging', 'Meals', 'Ground', 'Misc'] as const).map((c) => (
                <button
                  key={c}
                  onClick={() => setFilter(c)}
                  className={`rounded-full px-3 py-1 text-xs font-medium transition ${
                    filter === c
                      ? 'bg-slate-900 text-white'
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  {c}
                </button>
              ))}
            </div>

            {/* Expense rows */}
            <div className="mt-3 divide-y divide-slate-100">
              {visibleExpenses.map((e) => {
                const who = allTravelers.find((t) => t.id === e.travelerId)
                return (
                  <div key={e.id} className="flex items-center gap-3 py-2.5">
                    <div
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-white"
                      style={{ background: catColor[e.category] }}
                    >
                      {catIcon[e.category]}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span className="truncate text-sm font-semibold text-slate-900">
                          {e.merchant}
                        </span>
                        {!e.policyOk && (
                          <Alert width={13} height={13} className="shrink-0 text-rose-500" />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span>{e.category}</span>
                        <span>·</span>
                        <span>{who?.name.split(' ')[0]}</span>
                        <span>·</span>
                        <span>{e.date}</span>
                        {e.hasReceipt ? (
                          <span className="inline-flex items-center gap-0.5 text-emerald-600">
                            <Check width={11} height={11} /> receipt
                          </span>
                        ) : (
                          <span className="text-rose-500">no receipt</span>
                        )}
                      </div>
                    </div>
                    <span
                      className={`hidden rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ring-1 sm:inline ${statusPill[e.status]}`}
                    >
                      {e.status}
                    </span>
                    <span className="w-20 text-right text-sm font-bold text-slate-900">
                      {money(e.amount)}
                    </span>
                    <button className="grid h-7 w-7 place-items-center rounded-lg text-slate-300 transition hover:bg-slate-100 hover:text-slate-500">
                      <Dots width={16} height={16} />
                    </button>
                  </div>
                )
              })}
            </div>

            <div className="mt-3 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span className="text-sm font-medium text-slate-500">Total committed</span>
              <span className="text-base font-extrabold text-slate-900">{money(stats.committed)}</span>
            </div>
          </Card>
        </div>

        {/* RIGHT: budget, breakdown, policy, roster */}
        <div className="space-y-5">
          {/* Budget ring */}
          <Card>
            <CardHead title="Budget" sub="Live" icon={<Wallet width={15} height={15} />} />
            <div className="mt-2 flex items-center gap-5">
              <BudgetRing spent={stats.committed} budget={trip.budget} />
              <div className="space-y-2.5 text-sm">
                <Legend dot="#10b981" label="Spent" value={money(stats.spent)} />
                <Legend dot="#f59e0b" label="Pending" value={money(stats.pending)} />
                <Legend dot="#e2e8f0" label="Remaining" value={money(Math.max(stats.remaining, 0))} />
              </div>
            </div>
          </Card>

          {/* Spend by category */}
          <Card>
            <CardHead title="Spend by category" sub={trip.currency} icon={<TrendUp width={15} height={15} />} />
            <div className="mt-2 flex items-center gap-5">
              <Donut
                segments={byCategory}
                centerLabel={money(stats.committed).replace(/,\d{3}$/, 'k')}
                centerSub="total"
              />
              <div className="flex-1 space-y-2">
                {byCategory.map((s) => (
                  <Legend key={s.label} dot={s.color} label={s.label} value={money(s.value)} />
                ))}
              </div>
            </div>
          </Card>

          {/* Policy & approval */}
          <Card>
            <CardHead title="Policy & approval" sub="Corporate" icon={<Shield width={15} height={15} />} />
            <div className="mt-2 space-y-2">
              <ApprovalRow done label="Policy auto-check" who="Passed · 5 of 7 in policy" />
              <ApprovalRow active label="Manager approval" who="Liam Chen — reviewing" />
              <ApprovalRow label="Finance / budget" who="Cost center RVN-204" />
            </div>
            {stats.flagged > 0 && (
              <div className="mt-3 flex items-start gap-2 rounded-xl bg-rose-50 p-2.5 text-xs text-rose-800">
                <Alert width={14} height={14} className="mt-0.5 shrink-0" />
                <span>
                  {stats.flagged} expense{stats.flagged > 1 ? 's are' : ' is'} out of policy (missing
                  receipt / over cap). Resolve before reimbursement.
                </span>
              </div>
            )}
          </Card>

          {/* Travelers */}
          <Card>
            <CardHead title="Travelers" sub={`${people.length}`} icon={<Users width={15} height={15} />} />
            <div className="mt-2 space-y-1">
              {people.map((p) => (
                <div key={p.id} className="flex items-center gap-2.5 rounded-lg px-1 py-1.5">
                  <div
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white ${p.avatarColor}`}
                  >
                    {p.name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-slate-800">{p.name}</div>
                    <div className="truncate text-xs text-slate-400">{p.role}</div>
                  </div>
                  {p.loyalty && (
                    <span className="hidden shrink-0 rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700 sm:inline">
                      {p.loyalty.split(' ')[0]}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

/* ---- small presentational helpers ---- */

function Stat({
  icon,
  tint,
  label,
  value,
  foot,
}: {
  icon: React.ReactNode
  tint: string
  label: string
  value: string
  foot: string
}) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <span className={`grid h-9 w-9 place-items-center rounded-xl ${tint}`}>{icon}</span>
      </div>
      <div className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900">{value}</div>
      <div className="text-xs font-medium text-slate-500">{label}</div>
      <div className="mt-0.5 text-[11px] text-slate-400">{foot}</div>
    </div>
  )
}

function Card({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:p-5">
      {children}
    </div>
  )
}

function CardHead({
  title,
  sub,
  icon,
  bare,
}: {
  title: string
  sub?: string
  icon: React.ReactNode
  bare?: boolean
}) {
  return (
    <div className={`flex items-center gap-2 ${bare ? '' : 'mb-1'}`}>
      <span className="grid h-7 w-7 place-items-center rounded-lg bg-slate-100 text-slate-600">
        {icon}
      </span>
      <h3 className="text-sm font-bold text-slate-900">{title}</h3>
      {sub && <span className="text-xs font-medium text-slate-400">· {sub}</span>}
    </div>
  )
}

function Legend({ dot, label, value }: { dot: string; label: string; value: string }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <span className="flex items-center gap-2 text-xs text-slate-500">
        <span className="h-2.5 w-2.5 rounded-full" style={{ background: dot }} />
        {label}
      </span>
      <span className="text-xs font-bold text-slate-800">{value}</span>
    </div>
  )
}

function ApprovalRow({
  label,
  who,
  done,
  active,
}: {
  label: string
  who: string
  done?: boolean
  active?: boolean
}) {
  return (
    <div className="flex items-center gap-2.5">
      <span
        className={`grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${
          done ? 'bg-emerald-500' : active ? 'bg-brand-600 ring-4 ring-brand-100' : 'bg-slate-300'
        }`}
      >
        {done ? <Check width={12} height={12} /> : <Clock width={12} height={12} />}
      </span>
      <div className="flex-1">
        <div className="text-sm font-medium text-slate-800">{label}</div>
        <div className="text-xs text-slate-400">{who}</div>
      </div>
    </div>
  )
}
