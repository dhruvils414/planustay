'use client'

import { useEffect, useState } from 'react'
import type { CrewMember } from './types'
import { tripsById, frankfurtTrip, frankfurtCrew } from './data/tripData'
import Sidebar, { type Tab } from './components/Sidebar'
import ChatView from './components/ChatView'
import TripDashboard from './components/dashboard/TripDashboard'
import Crew from './components/Crew'
import Landing from './components/Landing'
import Login from './components/Login'
import InviteModal from './components/InviteModal'
import { inviteMember } from './lib/api'
import { getUser, type SessionUser } from './lib/connector'

export default function App() {
  const [entered, setEntered] = useState(false)
  const [user, setUser] = useState<SessionUser | null>(null)
  const [authReady, setAuthReady] = useState(false)
  const [activeTripId, setActiveTripId] = useState('c1')
  const [tab, setTab] = useState<Tab>('chat')
  const [inviteOpen, setInviteOpen] = useState(false)
  const [members, setMembers] = useState<CrewMember[]>(frankfurtCrew)

  const activeTrip = tripsById[activeTripId] ?? frankfurtTrip
  const arrived = members.filter((m) => m.arrival?.state === 'arrived').length

  // Restore any existing login session (runs once, client-side), and listen for
  // a dead/expired session so we can drop back to the login screen.
  useEffect(() => {
    setUser(getUser())
    setAuthReady(true)
    const onUnauthorized = () => setUser(null)
    window.addEventListener('pus:unauthorized', onUnauthorized)
    return () => window.removeEventListener('pus:unauthorized', onUnauthorized)
  }, [])

  const invite = async (email: string, role: string) => {
    const member = await inviteMember(activeTripId, email, role, members.length)
    setMembers((prev) => [...prev, member])
  }

  // Gate: landing page -> login -> the app.
  if (!entered) {
    return <Landing onLaunch={() => setEntered(true)} />
  }
  if (!authReady) {
    return null // brief, avoids a flash of the login screen before the check
  }
  if (!user) {
    return <Login onLoggedIn={setUser} />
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
