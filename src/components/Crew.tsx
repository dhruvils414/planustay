import type { ArrivalState, CrewMember } from '../types'
import { Plane, Clock, Check, UserPlus, MapPin, Users } from './Icons'

interface Props {
  members: CrewMember[]
  onInvite: () => void
}

const stateMeta: Record<
  ArrivalState,
  { label: string; pill: string; dot: string; icon: React.ReactNode }
> = {
  arrived: {
    label: 'Arrived',
    pill: 'bg-emerald-50 text-emerald-700 ring-emerald-200',
    dot: 'bg-emerald-500',
    icon: <Check width={12} height={12} />,
  },
  'in-transit': {
    label: 'In transit',
    pill: 'bg-sky-50 text-sky-700 ring-sky-200',
    dot: 'bg-sky-500',
    icon: <Plane width={12} height={12} />,
  },
  delayed: {
    label: 'Delayed',
    pill: 'bg-rose-50 text-rose-700 ring-rose-200',
    dot: 'bg-rose-500',
    icon: <Clock width={12} height={12} />,
  },
  scheduled: {
    label: 'Scheduled',
    pill: 'bg-slate-100 text-slate-600 ring-slate-200',
    dot: 'bg-slate-400',
    icon: <Clock width={12} height={12} />,
  },
}

export default function Crew({ members, onInvite }: Props) {
  const count = (s: ArrivalState) => members.filter((m) => m.arrival?.state === s).length
  const arrived = count('arrived')

  return (
    <div className="scroll-thin h-full overflow-y-auto bg-slate-50">
      <div className="mx-auto max-w-4xl px-5 py-6 lg:px-8">
        {/* header */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="flex items-center gap-2 text-xl font-extrabold text-slate-900">
              <Users width={20} height={20} className="text-brand-600" /> Crew & Arrivals
            </h2>
            <p className="mt-0.5 text-sm text-slate-500">
              Everyone on this trip and when they land — coordinate the meetup in one place.
            </p>
          </div>
          <button
            onClick={onInvite}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
          >
            <UserPlus width={16} height={16} /> Invite people
          </button>
        </div>

        {/* status summary */}
        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <Summary label="Travelers" value={members.length} tint="bg-brand-50 text-brand-600" />
          <Summary label="Arrived" value={arrived} tint="bg-emerald-50 text-emerald-600" />
          <Summary label="In transit" value={count('in-transit')} tint="bg-sky-50 text-sky-600" />
          <Summary
            label="Delayed / waiting"
            value={count('delayed') + count('scheduled')}
            tint="bg-amber-50 text-amber-600"
          />
        </div>

        {/* arrival progress */}
        <div className="mt-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between text-sm">
            <span className="font-semibold text-slate-700">Arrival progress</span>
            <span className="text-slate-500">
              {arrived} of {members.length} landed in Frankfurt
            </span>
          </div>
          <div className="mt-2 h-2.5 overflow-hidden rounded-full bg-slate-100">
            <div
              className="h-full rounded-full bg-gradient-to-r from-emerald-500 to-emerald-400 transition-all"
              style={{ width: `${(arrived / members.length) * 100}%` }}
            />
          </div>
          <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
            <MapPin width={13} height={13} className="text-brand-600" /> Meetup point:{' '}
            <span className="font-semibold text-slate-700">
              Steigenberger Frankfurter Hof lobby · 13:00
            </span>
          </div>
        </div>

        {/* arrivals list */}
        <div className="mt-5 space-y-2.5">
          {members.map((m) => {
            const a = m.arrival
            const meta = a ? stateMeta[a.state] : null
            return (
              <div
                key={m.id}
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm transition hover:shadow-md"
              >
                <div className="relative">
                  <span
                    className={`grid h-11 w-11 place-items-center rounded-full text-sm font-bold text-white ${m.avatarColor}`}
                  >
                    {m.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  {meta && (
                    <span
                      className={`absolute -bottom-0.5 -right-0.5 h-3.5 w-3.5 rounded-full ring-2 ring-white ${meta.dot}`}
                    />
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <span className="truncate text-sm font-bold text-slate-900">{m.name}</span>
                    {m.status === 'organizer' && (
                      <span className="rounded-full bg-brand-50 px-1.5 py-0.5 text-[10px] font-semibold text-brand-700">
                        Organizer
                      </span>
                    )}
                    {m.status === 'invited' && (
                      <span className="rounded-full bg-amber-50 px-1.5 py-0.5 text-[10px] font-semibold text-amber-700">
                        Invited
                      </span>
                    )}
                  </div>
                  <div className="truncate text-xs text-slate-500">{m.role}</div>
                </div>

                {a ? (
                  <div className="hidden min-w-0 text-right sm:block">
                    <div className="flex items-center justify-end gap-1.5 text-sm font-semibold text-slate-800">
                      <Plane width={13} height={13} className="text-slate-400" /> {a.flight}
                    </div>
                    <div className="text-xs text-slate-400">
                      {a.from} · {a.eta}
                    </div>
                  </div>
                ) : (
                  <div className="hidden text-right text-xs italic text-slate-400 sm:block">
                    No flight yet
                  </div>
                )}

                {meta && (
                  <div className="w-28 shrink-0 text-right">
                    <span
                      className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${meta.pill}`}
                    >
                      {meta.icon} {meta.label}
                    </span>
                    <div className="mt-0.5 text-[11px] text-slate-400">{a?.note}</div>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

function Summary({ label, value, tint }: { label: string; value: number; tint: string }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3.5 shadow-sm">
      <span className={`grid h-8 w-8 place-items-center rounded-lg text-sm font-extrabold ${tint}`}>
        {value}
      </span>
      <div className="mt-2 text-xs font-medium text-slate-500">{label}</div>
    </div>
  )
}
