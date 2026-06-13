import type { BookingMode, Conversation } from '../types'
import { conversations } from '../data/mockData'
import { Plus, Plane, User, Users, Building, Sparkle, Chat, Dashboard } from './Icons'

export type Tab = 'chat' | 'dashboard' | 'crew'

interface Props {
  onNewChat: () => void
  activeId: string
  tab: Tab
  onSelectTrip: (id: string) => void
  onSelectTab: (tab: Tab) => void
  arrived: number
  memberCount: number
}

const modeIcon: Record<BookingMode, React.ReactNode> = {
  single: <User width={13} height={13} />,
  group: <Users width={13} height={13} />,
  corporate: <Building width={13} height={13} />,
}

export default function Sidebar({
  onNewChat,
  activeId,
  tab,
  onSelectTrip,
  onSelectTab,
  arrived,
  memberCount,
}: Props) {
  return (
    <aside className="flex h-full w-64 shrink-0 flex-col border-r border-slate-200 bg-white">
      {/* Brand */}
      <div className="flex items-center gap-2.5 px-4 py-4">
        <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-sm">
          <Plane width={18} height={18} />
        </div>
        <div>
          <div className="text-[15px] font-extrabold leading-none tracking-tight text-slate-900">
            PlanuStay
          </div>
          <div className="mt-0.5 text-[11px] font-medium text-slate-400">Corporate Travel AI</div>
        </div>
      </div>

      <div className="px-3">
        <button
          onClick={onNewChat}
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-brand-700"
        >
          <Plus width={16} height={16} /> New trip
        </button>
      </div>

      {/* Trips = logical groups */}
      <div className="mt-5 px-4 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
        Your trips
      </div>
      <div className="scroll-thin mt-2 flex-1 space-y-1 overflow-y-auto px-2">
        {conversations.map((c: Conversation) => {
          const active = c.id === activeId
          return (
            <div key={c.id}>
              <button
                onClick={() => onSelectTrip(c.id)}
                className={`group flex w-full items-start gap-2.5 rounded-xl px-2.5 py-2 text-left transition ${
                  active ? 'bg-brand-50' : 'hover:bg-slate-50'
                }`}
              >
                <span
                  className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-lg ${
                    active ? 'bg-brand-600 text-white' : 'bg-slate-100 text-slate-500'
                  }`}
                >
                  {modeIcon[c.mode]}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-[13px] font-semibold text-slate-800">
                    {c.title}
                  </span>
                  <span className="block truncate text-[11px] text-slate-400">{c.preview}</span>
                </span>
                <span className="shrink-0 text-[10px] text-slate-300">{c.updated}</span>
              </button>

              {/* Sub-nav for the active trip */}
              {active && (
                <div className="ml-3 mt-1 space-y-0.5 border-l border-slate-200 pl-3">
                  <SubItem
                    active={tab === 'chat'}
                    onClick={() => onSelectTab('chat')}
                    icon={<Chat width={14} height={14} />}
                    label="Chat with Aria"
                  />
                  <SubItem
                    active={tab === 'dashboard'}
                    onClick={() => onSelectTab('dashboard')}
                    icon={<Dashboard width={14} height={14} />}
                    label="Trip dashboard"
                  />
                  <SubItem
                    active={tab === 'crew'}
                    onClick={() => onSelectTab('crew')}
                    icon={<Users width={14} height={14} />}
                    label="Crew & arrivals"
                    badge={`${arrived}/${memberCount}`}
                  />
                </div>
              )}
            </div>
          )
        })}
      </div>

      {/* Policy footer */}
      <div className="m-3 rounded-2xl bg-gradient-to-br from-slate-900 to-slate-800 p-3.5 text-white">
        <div className="flex items-center gap-1.5 text-xs font-semibold">
          <Sparkle width={13} height={13} className="text-brand-300" /> Acme Travel Policy
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-slate-300">
          Business class on flights &gt; 6h · $300/night hotel cap · book 7+ days ahead.
        </p>
        <button className="mt-2 text-[11px] font-semibold text-brand-300 hover:text-brand-200">
          View full policy →
        </button>
      </div>

      {/* User */}
      <div className="flex items-center gap-2.5 border-t border-slate-100 px-4 py-3">
        <div className="grid h-8 w-8 place-items-center rounded-full bg-rose-500 text-xs font-bold text-white">
          AM
        </div>
        <div className="min-w-0 flex-1">
          <div className="truncate text-[13px] font-semibold text-slate-800">Aanya Mehta</div>
          <div className="truncate text-[11px] text-slate-400">VP, Sales · Acme Corp</div>
        </div>
      </div>
    </aside>
  )
}

function SubItem({
  active,
  onClick,
  icon,
  label,
  badge,
}: {
  active: boolean
  onClick: () => void
  icon: React.ReactNode
  label: string
  badge?: string
}) {
  return (
    <button
      onClick={onClick}
      className={`flex w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-[13px] font-medium transition ${
        active ? 'bg-brand-100 text-brand-800' : 'text-slate-600 hover:bg-slate-50'
      }`}
    >
      <span className={active ? 'text-brand-600' : 'text-slate-400'}>{icon}</span>
      <span className="flex-1 text-left">{label}</span>
      {badge && (
        <span
          className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
            active ? 'bg-white text-brand-700' : 'bg-slate-100 text-slate-500'
          }`}
        >
          {badge}
        </span>
      )}
    </button>
  )
}
