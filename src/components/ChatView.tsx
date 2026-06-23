import { useEffect, useRef, useState } from 'react'
import type { BookingMode, CrewMember, Flight, Hotel, Message, TripDetail } from '../types'
import { greeting, uid } from '../lib/assistant'
import { streamChat } from '../lib/connector'
import MessageBubble from './MessageBubble'
import ChatInput from './ChatInput'
import ModeSelector from './ModeSelector'
import BookingCanvas, { type CanvasStatus, type SelectedItem } from './BookingCanvas'
import { parseResultTable, cell, type ResultType } from '../lib/flightTable'
import {
  Sparkle,
  UserPlus,
  Dashboard,
  Plane,
  Hotel as HotelIcon,
  Shield,
  Receipt,
  Users,
  Compass,
} from './Icons'

interface Props {
  trip: TripDetail
  members: CrewMember[]
  onInvite: () => void
  onOpenDashboard: () => void
}

const travelerCountFor = (m: BookingMode) => (m === 'single' ? 1 : m === 'group' ? 12 : 6)

const suggestions: Record<BookingMode, { icon: React.ReactNode; text: string }[]> = {
  single: [
    { icon: <Plane width={16} height={16} />, text: 'Fly me to Frankfurt next Tuesday' },
    { icon: <HotelIcon width={16} height={16} />, text: 'Find a hotel near the office' },
    { icon: <Compass width={16} height={16} />, text: 'Cheapest in-policy flight' },
    { icon: <Receipt width={16} height={16} />, text: 'Review my trip summary' },
  ],
  group: [
    { icon: <Plane width={16} height={16} />, text: 'Plan a team offsite to Lisbon' },
    { icon: <Users width={16} height={16} />, text: 'Add travelers to this trip' },
    { icon: <HotelIcon width={16} height={16} />, text: 'Find a hotel for 12 people' },
    { icon: <Compass width={16} height={16} />, text: 'Find group flight rates' },
  ],
  corporate: [
    { icon: <Plane width={16} height={16} />, text: 'Book the sales team to Frankfurt' },
    { icon: <Shield width={16} height={16} />, text: "Check what's within travel policy" },
    { icon: <Users width={16} height={16} />, text: 'Who is arriving and when?' },
    { icon: <Receipt width={16} height={16} />, text: "Summarize this trip's expenses" },
  ],
}

export default function ChatView({ trip, members, onInvite, onOpenDashboard }: Props) {
  const [mode, setMode] = useState<BookingMode>(trip.mode)
  const [messages, setMessages] = useState<Message[]>([greeting(trip.mode)])
  const [typing, setTyping] = useState(false)
  const [flight, setFlight] = useState<Flight | null>(null)
  const [hotel, setHotel] = useState<Hotel | null>(null)
  // Booking canvas (right pane) state machine
  const [canvasStatus, setCanvasStatus] = useState<CanvasStatus>('idle')
  const [resultType, setResultType] = useState<ResultType | null>(null)
  const [cards, setCards] = useState<Record<string, string>[]>([])
  const [selected, setSelected] = useState<SelectedItem[]>([])
  const [showApproval, setShowApproval] = useState(false)

  const scrollRef = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: 'smooth' })
  }, [messages, typing])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const send = async (text: string) => {
    setMessages((prev) => [...prev, { id: uid('u'), role: 'user', text, ts: Date.now() }])
    setTyping(true)
    const aid = uid('a')
    let acc = ''
    let started = false
    try {
      // Stream the reply in live so it feels like a real conversation.
      await streamChat(text, (ev) => {
        // A search tool starting → put the canvas into "scanning".
        if (ev.type === 'tool_start' && ev.tool_name) {
          const n = ev.tool_name
          if (n.includes('search_flights')) { setResultType('flight'); setCards([]); setCanvasStatus('scanning') }
          else if (n.includes('search_hotels') || n.includes('hotel_rates')) { setResultType('hotel'); setCards([]); setCanvasStatus('scanning') }
          else if (n.includes('search_cars')) { setResultType('car'); setCards([]); setCanvasStatus('scanning') }
        }
        if (ev.type === 'text' && ev.data) {
          acc += ev.data
          setTyping(false)
          setMessages((prev) => {
            if (!started) {
              started = true
              return [...prev, { id: aid, role: 'assistant', text: acc, ts: Date.now() }]
            }
            return prev.map((m) => (m.id === aid ? { ...m, text: acc } : m))
          })
        }
      })
    } catch (err) {
      const reason = err instanceof Error ? err.message : 'Something went wrong.'
      setMessages((prev) =>
        started
          ? prev.map((m) => (m.id === aid ? { ...m, text: `${m.text}\n\n⚠️ ${reason}` } : m))
          : [...prev, { id: aid, role: 'assistant', text: `⚠️ ${reason}`, ts: Date.now() }],
      )
    } finally {
      setTyping(false)
    }
    // Results found → stream them into the canvas as option cards.
    const parsed = parseResultTable(acc)
    if (parsed && parsed.rows.length) {
      setResultType(parsed.type)
      setCards(parsed.rows)
      setCanvasStatus('awaiting')
    } else {
      setCanvasStatus((prev) => (prev === 'scanning' ? 'idle' : prev))
    }
  }

  // Pick a card from the booking canvas → add it, then drive the next step.
  const selectCard = (row: Record<string, string>, _idx: number) => {
    const type: ResultType = resultType ?? 'flight'
    const priceStr = cell(row, 'price')
    let title: string
    let meta: string
    if (type === 'hotel') {
      title = cell(row, 'hotel', 'name', 'property') || 'Hotel'
      meta = cell(row, 'area', 'check', 'dates')
    } else if (type === 'car') {
      title = cell(row, 'vehicle', 'car', 'vendor') || 'Car'
      meta = cell(row, 'type', 'pickup')
    } else {
      title = cell(row, 'airline') || 'Flight'
      meta = cell(row, 'outbound', 'depart')
    }
    const kind: SelectedItem['kind'] = type === 'hotel' ? 'hotel' : type === 'car' ? 'car' : 'flight'
    setSelected((prev) => [...prev, { kind, title, meta, priceDisplay: priceStr }])
    setCards([])

    if (kind === 'flight') {
      send(`Add the ${title} flight to my trip — now find me hotels for the stay.`)
    } else if (kind === 'hotel') {
      setShowApproval(true)
      setCanvasStatus('processed')
      send(`Add ${title} to my trip. That's everything — give me a quick trip summary.`)
    } else {
      setCanvasStatus('processed')
    }
  }

  const handleQuickReply = (text: string) => {
    if (text === 'Open trip dashboard') return onOpenDashboard()
    send(text)
  }

  const selectFlight = (f: Flight) => {
    setFlight(f)
    setMessages((prev) => [
      ...prev,
      {
        id: uid(),
        role: 'assistant',
        text: `✈️ Added **${f.airline} ${f.flightNo}** (${f.cabin}) to your trip. ${
          f.policyOk ? "It's within policy." : 'Heads up — this fare is out of policy and will need approval.'
        } Want me to find a hotel next?`,
        attachment: { kind: 'quickReplies', options: ['Find a hotel near the office', 'Review trip summary'] },
        ts: Date.now(),
      },
    ])
  }

  const selectHotel = (h: Hotel) => {
    setHotel(h)
    setMessages((prev) => [
      ...prev,
      {
        id: uid(),
        role: 'assistant',
        text: `🏨 Locked in **${h.name}** for ${h.nights} nights. ${
          mode === 'corporate' ? 'Your trip is ready to submit for approval.' : 'Your trip is ready to confirm.'
        }`,
        attachment: {
          kind: 'quickReplies',
          options: ['Open trip dashboard', 'Review trip summary', mode === 'corporate' ? 'Show approval workflow' : 'Confirm booking'],
        },
        ts: Date.now(),
      },
    ])
  }

  const isWelcome = messages.length <= 1 && !typing

  return (
    <div className="flex h-full min-w-0 flex-1 flex-col">
      {/* ---- Chat header ---- */}
      <header className="flex items-center justify-between gap-3 border-b border-slate-200 bg-white/80 px-5 py-2.5 backdrop-blur">
        <div className="flex min-w-0 items-center gap-3">
          <div className="relative grid h-9 w-9 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-sm">
            <Sparkle width={17} height={17} />
            <span className="absolute -bottom-0.5 -right-0.5 h-3 w-3 rounded-full bg-emerald-400 ring-2 ring-white" />
          </div>
          <div className="min-w-0">
            <h1 className="truncate text-sm font-bold text-slate-900">Aria</h1>
            <p className="truncate text-xs text-slate-400">
              Online · planning {trip.destination} {trip.flag}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* member avatars */}
          <button
            onClick={onInvite}
            className="hidden items-center sm:flex"
            title="Trip members"
          >
            <div className="flex -space-x-2">
              {members.slice(0, 4).map((m) => (
                <span
                  key={m.id}
                  className={`grid h-7 w-7 place-items-center rounded-full text-[10px] font-bold text-white ring-2 ring-white ${m.avatarColor}`}
                >
                  {m.name.split(' ').map((n) => n[0]).join('')}
                </span>
              ))}
              {members.length > 4 && (
                <span className="grid h-7 w-7 place-items-center rounded-full bg-slate-200 text-[10px] font-bold text-slate-600 ring-2 ring-white">
                  +{members.length - 4}
                </span>
              )}
            </div>
          </button>
          <button
            onClick={onInvite}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-brand-300 hover:text-brand-700"
          >
            <UserPlus width={14} height={14} /> Invite
          </button>
          <ModeSelector mode={mode} onChange={setMode} />
          <button
            onClick={onOpenDashboard}
            className="inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-slate-800"
          >
            <Dashboard width={14} height={14} /> Dashboard
          </button>
        </div>
      </header>

      {/* ---- Body: messages + trip panel ---- */}
      <div className="flex min-h-0 flex-1">
        <main className="flex min-w-0 flex-1 flex-col">
          <div
            ref={scrollRef}
            className="scroll-thin flex-1 overflow-y-auto px-4 py-5"
            style={{
              backgroundImage:
                'radial-gradient(55rem 28rem at 110% -10%, #eef2ff 0%, transparent 50%), radial-gradient(40rem 24rem at -10% 110%, #faf5ff 0%, transparent 45%)',
            }}
          >
            {isWelcome ? (
              <WelcomeHero mode={mode} onPick={send} />
            ) : (
              <div className="mx-auto flex max-w-3xl flex-col gap-4">
                {messages.map((m) => (
                  <MessageBubble
                    key={m.id}
                    message={m}
                    onQuickReply={handleQuickReply}
                    onSelectFlight={selectFlight}
                    onSelectHotel={selectHotel}
                  />
                ))}
                {typing && (
                  <div className="flex animate-rise gap-3">
                    <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-sm">
                      <Sparkle width={16} height={16} />
                    </div>
                    <div className="flex items-center gap-1 rounded-2xl rounded-tl-md bg-white px-4 py-3 shadow-sm ring-1 ring-slate-100">
                      <span className="dot h-2 w-2 rounded-full bg-slate-400" />
                      <span className="dot h-2 w-2 rounded-full bg-slate-400" />
                      <span className="dot h-2 w-2 rounded-full bg-slate-400" />
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>

          <ChatInput onSend={send} disabled={typing} />
        </main>

        <BookingCanvas
          status={canvasStatus}
          resultType={resultType}
          cards={cards}
          selected={selected}
          showApproval={showApproval}
          onSelectCard={selectCard}
        />
      </div>
    </div>
  )
}

function WelcomeHero({ mode, onPick }: { mode: BookingMode; onPick: (t: string) => void }) {
  return (
    <div className="mx-auto flex h-full max-w-2xl flex-col items-center justify-center text-center">
      <div className="relative">
        <div className="grid h-16 w-16 animate-float place-items-center rounded-3xl bg-gradient-to-br from-brand-500 to-violet-600 text-white shadow-xl shadow-brand-600/30">
          <Sparkle width={30} height={30} />
        </div>
      </div>
      <h2 className="mt-6 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
        Hi Aanya — where to?
      </h2>
      <p className="mt-2 max-w-md text-slate-500">
        I'm Aria. Describe your trip and I'll handle flights, hotels, policy
        {mode === 'corporate' ? ', approvals' : ''} and expenses — all in this chat.
      </p>

      <div className="mt-8 grid w-full gap-2.5 sm:grid-cols-2">
        {suggestions[mode].map((s) => (
          <button
            key={s.text}
            onClick={() => onPick(s.text)}
            className="group flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/80 p-3.5 text-left shadow-sm backdrop-blur transition hover:-translate-y-0.5 hover:border-brand-300 hover:shadow-md"
          >
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600 transition group-hover:bg-brand-600 group-hover:text-white">
              {s.icon}
            </span>
            <span className="text-sm font-semibold text-slate-700">{s.text}</span>
          </button>
        ))}
      </div>
    </div>
  )
}
