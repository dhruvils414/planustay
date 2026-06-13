import type { BookingMode } from '../types'
import { User, Users, Building } from './Icons'

interface Props {
  mode: BookingMode
  onChange: (m: BookingMode) => void
}

const modes: { id: BookingMode; label: string; sub: string; icon: React.ReactNode }[] = [
  { id: 'single', label: 'Single', sub: 'Just me', icon: <User width={15} height={15} /> },
  { id: 'group', label: 'Group', sub: 'A team', icon: <Users width={15} height={15} /> },
  {
    id: 'corporate',
    label: 'Corporate',
    sub: 'With policy',
    icon: <Building width={15} height={15} />,
  },
]

export default function ModeSelector({ mode, onChange }: Props) {
  return (
    <div className="flex gap-1 rounded-xl bg-slate-100 p-1">
      {modes.map((m) => {
        const active = m.id === mode
        return (
          <button
            key={m.id}
            onClick={() => onChange(m.id)}
            className={`flex items-center gap-2 rounded-lg px-3 py-1.5 text-left transition ${
              active
                ? 'bg-white shadow-sm ring-1 ring-slate-200'
                : 'text-slate-500 hover:text-slate-700'
            }`}
          >
            <span className={active ? 'text-brand-600' : 'text-slate-400'}>{m.icon}</span>
            <span className="leading-tight">
              <span
                className={`block text-[13px] font-semibold ${
                  active ? 'text-slate-900' : 'text-slate-600'
                }`}
              >
                {m.label}
              </span>
              <span className="block text-[10px] text-slate-400">{m.sub}</span>
            </span>
          </button>
        )
      })}
    </div>
  )
}
