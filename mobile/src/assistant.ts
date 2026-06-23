import type { Attachment, BookingMode, Message } from './types'
import { flights, hotels, travelers } from './data'

let counter = 0
export const uid = (p = 'm') => `${p}_${Date.now().toString(36)}_${counter++}`

const reply = (text: string, attachment?: Attachment): Message => ({
  id: uid(),
  role: 'assistant',
  text,
  attachment,
  ts: Date.now(),
})

const noun: Record<BookingMode, string> = {
  single: 'trip',
  group: 'group trip',
  corporate: 'corporate trip',
}

/** Mobile intent engine — same brain as the web app, runs on-device. */
export function respond(input: string, mode: BookingMode): Message[] {
  const q = input.toLowerCase()
  const has = (...w: string[]) => w.some((x) => q.includes(x))

  if (has('hi', 'hello', 'hey', 'help') && q.length < 22) {
    return [
      reply(`Hi! I'm Aria. Tell me where and when — I'll handle flights, hotels, and policy.`, {
        kind: 'quickReplies',
        options: ['Fly to Frankfurt next week', 'Find a hotel', 'Cheapest in-policy flight'],
      }),
    ]
  }

  if (has('traveler', 'team', 'people', 'who', 'colleagues')) {
    const count = mode === 'single' ? 1 : mode === 'group' ? travelers.length : 6
    return [reply(`Here's your travel party for this ${noun[mode]}.`, { kind: 'travelers', items: travelers.slice(0, count) })]
  }

  if (has('hotel', 'stay', 'room', 'lodging')) {
    return [
      reply(`3 hotels near your destination. Top two are within the $300/night cap.`, {
        kind: 'hotels',
        items: hotels,
      }),
    ]
  }

  if (has('approval', 'policy', 'compliance', 'pending')) {
    return [
      reply(`The fare is in policy, but the total exceeds the $5,000 auto-approve threshold, so it routes to the budget owner.`, {
        kind: 'approval',
        policySummary: 'Business cabin allowed (>6h) · hotel within cap · 9 days ahead',
        steps: [
          { label: 'Policy check', status: 'done', who: 'Automated' },
          { label: 'Manager approval', status: 'active', who: 'Liam Chen' },
          { label: 'Finance', status: 'pending', who: 'RVN-204' },
        ],
      }),
    ]
  }

  if (has('summary', 'total', 'review', 'confirm', 'book it', 'cost')) {
    const t = mode === 'single' ? 1 : mode === 'group' ? 12 : 6
    return [
      reply(`Here's the breakdown for your ${noun[mode]}.`, {
        kind: 'summary',
        trip: {
          destination: 'Frankfurt, Germany',
          dates: 'Jun 23 – 26, 2026',
          travelers: t,
          flightTotal: 1240 * t,
          hotelTotal: 245 * 3 * t,
          fees: 38 * t,
          currency: 'USD',
          mode,
          policyStatus: mode === 'corporate' ? 'needs-approval' : 'compliant',
        },
      }),
    ]
  }

  if (has('flight', 'fly', 'frankfurt', 'trip', 'travel', 'book', 'cheapest', 'week')) {
    const intro =
      mode === 'group'
        ? `Nonstop options to Frankfurt for your group — group fares save 9%.`
        : mode === 'corporate'
          ? `Flights to Frankfurt within Acme policy. Out-of-policy fares are flagged.`
          : `Best flights to Frankfurt, blended by price, time, and loyalty.`
    return [
      reply(intro, { kind: 'flights', items: flights }),
      reply(`Pair one with a hotel near the office?`, {
        kind: 'quickReplies',
        options: ['Find hotels near office', 'Review trip summary'],
      }),
    ]
  }

  return [
    reply(`I can search flights, find hotels, manage travelers, and run policy checks. Try:`, {
      kind: 'quickReplies',
      options: ['Search flights to Frankfurt', 'Find a hotel', 'Review trip summary'],
    }),
  ]
}

export const greeting = (mode: BookingMode): Message =>
  reply(`👋 I'm Aria, your ${noun[mode]} assistant. Where would you like to go?`, {
    kind: 'quickReplies',
    options: ['Fly to Frankfurt', 'Find a hotel near the office', 'Cheapest in-policy flight'],
  })
