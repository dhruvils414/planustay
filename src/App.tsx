'use client'

import { useState } from 'react'
import type { CrewMember } from './types'
import { tripsById, frankfurtTrip, frankfurtCrew } from './data/tripData'
import Sidebar, { type Tab } from './components/Sidebar'
import ChatView from './components/ChatView'
import TripDashboard from './components/dashboard/TripDashboard'
import Crew from './components/Crew'
import Landing from './components/Landing'
import InviteModal from './components/InviteModal'
import { inviteMember } from './lib/api'

export default function App() {
  const [entered, setEntered] = useState(false)
  const [activeTripId, setActiveTripId] = useState('c1')
  const [tab, setTab] = useState<Tab>('chat')
  const [inviteOpen, setInviteOpen] = useState(false)
  const [members, setMembers] = useState<CrewMember[]>(frankfurtCrew)

  const activeTrip = tripsById[activeTripId] ?? frankfurtTrip
  const arrived = members.filter((m) => m.arrival?.state === 'arrived').length

  const invite = async (email: string, role: string) => {
    const member = await inviteMember(activeTripId, email, role, members.length)
    setMembers((prev) => [...prev, member])
  }

  if (!entered) {
    return <Landing onLaunch={() => setEntered(true)} />
  }

  return (
    <div className="flex h-screen w-full overflow-hidden bg-slate-50">
      <Sidebar
        onNewChat={() => {
          setActiveTripId('c1')
          setTab('chat')
        }}
        activeId={activeTripId}
        tab={tab}
        onSelectTrip={(id) => {
          setActiveTripId(id)
          setTab('chat')
        }}
        onSelectTab={setTab}
        arrived={arrived}
        memberCount={members.length}
      />

      {/* Trip workspace — all tabs stay mounted so chat state persists */}
      <div className="relative min-w-0 flex-1">
        <div className={tab === 'chat' ? 'flex h-full' : 'hidden'}>
          <ChatView
            trip={activeTrip}
            members={members}
            onInvite={() => setInviteOpen(true)}
            onOpenDashboard={() => setTab('dashboard')}
          />
        </div>

        <div className={tab === 'dashboard' ? 'h-full' : 'hidden'}>
          <TripDashboard
            trip={activeTrip}
            onBack={() => setTab('chat')}
            onOpenChat={() => setTab('chat')}
          />
        </div>

        <div className={tab === 'crew' ? 'h-full' : 'hidden'}>
          <Crew members={members} onInvite={() => setInviteOpen(true)} />
        </div>
      </div>

      {inviteOpen && (
        <InviteModal
          tripName={activeTrip.title}
          members={members}
          onInvite={invite}
          onClose={() => setInviteOpen(false)}
        />
      )}
    </div>
  )
}
