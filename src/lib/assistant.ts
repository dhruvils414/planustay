import type { Attachment, BookingMode, Message, TripSummary } from '../types'
import { flights, hotels, travelers } from '../data/mockData'

let counter = 0
export const uid = (prefix = 'm') => `${prefix}_${Date.now().toString(36)}_${counter++}`

const reply = (text: string, attachment?: Attachment): Message => ({
  id: uid(),
  role: 'assistant',
  text,
  attachment,
  ts: Date.now(),
})

const modeNoun: Record<BookingMode, string> = {
  single: 'trip',
  group: 'group trip',
  corporate: 'corporate trip',
}

/**
 * A lightweight intent engine. Given the user's latest message and the active
 * booking mode, returns one or more assistant messages. This stands in for a
 * real LLM + tools backend — swap `respond()` for a streaming API call later.
 */
export function respond(input: string, mode: BookingMode): Message[] {
  const q = input.toLowerCase()
  const has = (...words: string[]) => words.some((w) => q.includes(w))

  // --- Greeting / start ----------------------------------------------------
  if (has('hi', 'hello', 'hey', 'start', 'help') && q.length < 24) {
    return [
      reply(
        `Hi! I'm Aria, your ${modeNoun[mode]} assistant. Tell me where and when you're headed — for example, "Book a business trip to Frankfurt next week." I'll handle flights, hotels, policy checks${
          mode === 'corporate' ? ', and approvals' : ''
        }.`,
        {
          kind: 'quickReplies',
          options:
            mode === 'group'
              ? ['Plan a team offsite to Lisbon', 'Add travelers', 'Find group flight rates']
              : mode === 'corporate'
                ? ['Book Frankfurt QBR for the sales team', 'Check my travel policy', 'Show pending approvals']
                : ['Fly me to Frankfurt next Tuesday', 'Find a hotel near the office', 'Cheapest in-policy flight'],
        },
      ),
    ]
  }

  // --- Travelers (group / corporate) --------------------------------------
  if (has('traveler', 'team', 'people', 'add', 'who', 'group of', 'colleagues')) {
    const count = mode === 'single' ? 1 : mode === 'group' ? travelers.length : 6
    return [
      reply(
        mode === 'single'
          ? `This is a single-traveler booking, so it's just you. Want to switch to Group mode to add colleagues?`
          : `Here's your travel party. Toggle anyone off to exclude them, and I'll re-price the ${modeNoun[mode]} for ${count} traveler${count > 1 ? 's' : ''}.`,
        { kind: 'travelers', items: travelers.slice(0, count) },
      ),
    ]
  }

  // --- Hotels --------------------------------------------------------------
  if (has('hotel', 'stay', 'accommodation', 'room', 'where to sleep', 'lodging')) {
    return [
      reply(
        `I found 3 hotels near your destination. The top two are within your ${
          mode === 'corporate' ? 'company nightly cap of $300' : 'budget'
        } — the Sofitel is flagged as out-of-policy.`,
        { kind: 'hotels', items: hotels },
      ),
    ]
  }

  // --- Approvals / policy (corporate) -------------------------------------
  if (has('approval', 'approve', 'policy', 'compliance', 'manager', 'sign off', 'pending')) {
    return [
      reply(
        `Here's the approval status for this ${modeNoun[mode]}. The fare is within policy, but the total exceeds the $5,000 auto-approve threshold, so it routes to the budget owner.`,
        {
          kind: 'approval',
          policySummary:
            'Cabin: Business (allowed for flights > 6h) · Hotel: within $300/night cap · Advance booking: 9 days (✓ > 7-day rule)',
          steps: [
            { label: 'Policy check', status: 'done', who: 'Automated' },
            { label: 'Manager approval', status: 'active', who: 'Liam Chen' },
            { label: 'Finance / budget', status: 'pending', who: 'Cost center RVN-204' },
            { label: 'Ticketing', status: 'pending', who: 'PlanuStay' },
          ],
        },
      ),
    ]
  }

  // --- Summary / book ------------------------------------------------------
  if (has('summary', 'total', 'review', 'confirm', 'book it', 'checkout', 'cost')) {
    const travelerCount = mode === 'single' ? 1 : mode === 'group' ? 12 : 6
    const trip: TripSummary = {
      destination: 'Frankfurt, Germany',
      dates: 'Jun 23 – Jun 26, 2026',
      travelers: travelerCount,
      flightTotal: 1240 * travelerCount,
      hotelTotal: 245 * 3 * travelerCount,
      fees: 38 * travelerCount,
      currency: 'USD',
      mode,
      policyStatus: mode === 'corporate' ? 'needs-approval' : 'compliant',
    }
    return [
      reply(
        `Here's the full breakdown for your ${modeNoun[mode]}. ${
          mode === 'corporate'
            ? 'It needs one approval before ticketing — shall I send it to Liam?'
            : 'Ready to confirm whenever you are.'
        }`,
        { kind: 'summary', trip },
      ),
    ]
  }

  // --- Flights (default travel intent) ------------------------------------
  if (has('flight', 'fly', 'frankfurt', 'trip', 'travel', 'book', 'tuesday', 'next week', 'cheapest')) {
    const intro =
      mode === 'group'
        ? `Found nonstop options to Frankfurt for your group of 12. Group fares lock in a 9% discount and let everyone change flights independently.`
        : mode === 'corporate'
          ? `Here are flights to Frankfurt that match Acme's travel policy. Business class is allowed on this route (>6h). I've flagged anything out-of-policy.`
          : `Here are the best flights to Frankfurt. Sorted by a blend of price, duration, and your loyalty status.`
    return [
      reply(intro, { kind: 'flights', items: flights }),
      reply('Want me to pair one of these with a hotel near the office?', {
        kind: 'quickReplies',
        options: ['Find hotels near the office', 'Show the cheapest in-policy option', 'Review trip summary'],
      }),
    ]
  }

  // --- Fallback ------------------------------------------------------------
  return [
    reply(
      `Got it. I can search flights, find hotels, manage travelers${
        mode === 'corporate' ? ', and run policy & approval checks' : ''
      } for your ${modeNoun[mode]}. Try one of these:`,
      {
        kind: 'quickReplies',
        options: ['Search flights to Frankfurt', 'Find a hotel', 'Review trip summary'],
      },
    ),
  ]
}

export const greeting = (mode: BookingMode): Message =>
  reply(
    mode === 'single'
      ? `👋 Hi, I'm Aria. Where would you like to travel? Just describe your trip in plain language and I'll take care of the rest.`
      : mode === 'group'
        ? `👋 Hi, I'm Aria. Planning a group trip? Tell me the destination and dates — I'll find flights and hotels that fit everyone and unlock group rates.`
        : `👋 Hi, I'm Aria — your corporate travel assistant. I'll book within Acme's travel policy, flag exceptions, and route approvals automatically. Where to?`,
    {
      kind: 'quickReplies',
      options:
        mode === 'single'
          ? ['Fly me to Frankfurt next Tuesday', 'Find a hotel near the office']
          : mode === 'group'
            ? ['Plan a team offsite', 'Add travelers', 'Find group flight rates']
            : ['Book Frankfurt QBR for sales', 'Check travel policy', 'Show pending approvals'],
    },
  )
