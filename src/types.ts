export type BookingMode = 'single' | 'group' | 'corporate'

export interface Traveler {
  id: string
  name: string
  role: string
  email: string
  department?: string
  avatarColor: string
  loyalty?: string
}

export interface Flight {
  id: string
  airline: string
  airlineCode: string
  flightNo: string
  from: string
  fromCity: string
  to: string
  toCity: string
  depart: string
  arrive: string
  duration: string
  stops: number
  price: number
  cabin: string
  policyOk: boolean
  co2kg: number
}

export interface Hotel {
  id: string
  name: string
  area: string
  rating: number
  reviews: number
  pricePerNight: number
  nights: number
  image: string
  perks: string[]
  policyOk: boolean
  distanceToOffice: string
}

export interface ApprovalStep {
  label: string
  status: 'done' | 'active' | 'pending'
  who: string
}

/** A leg (outbound/return) of a real flight offer from the AI/Travellez API. */
export interface AiFlightLeg {
  label: string
  from: string
  to: string
  airline: string
  airline_code: string
  flight_nos: string
  depart: string
  depart_date: string
  depart_time: string
  arrive_time: string
  duration: string
  stops: number
  stop_codes: string[]
}

/** A real flight offer (round-trip = two legs) returned by the AI. */
export interface AiFlight {
  id: string
  price: number
  price_display: string
  currency: string
  refundable: boolean
  baggage: string
  legs: AiFlightLeg[]
}

/** Discriminated union of the rich content an assistant message can carry. */
export type Attachment =
  | { kind: 'flights'; items: Flight[] }
  | { kind: 'flightResults'; items: AiFlight[]; total?: number }
  | { kind: 'hotels'; items: Hotel[] }
  | { kind: 'travelers'; items: Traveler[] }
  | { kind: 'approval'; steps: ApprovalStep[]; policySummary: string }
  | { kind: 'summary'; trip: TripSummary }
  | { kind: 'quickReplies'; options: string[] }

export interface TripSummary {
  destination: string
  dates: string
  travelers: number
  flightTotal: number
  hotelTotal: number
  fees: number
  currency: string
  mode: BookingMode
  policyStatus: 'compliant' | 'needs-approval' | 'out-of-policy'
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  text: string
  attachment?: Attachment
  ts: number
}

export interface Conversation {
  id: string
  title: string
  mode: BookingMode
  preview: string
  updated: string
}

/* ------------------------------------------------------------------ */
/* Trip dashboard + expense management                                 */
/* ------------------------------------------------------------------ */

export type ItineraryKind = 'flight' | 'hotel' | 'transfer' | 'meeting' | 'meal'

export interface ItineraryItem {
  id: string
  kind: ItineraryKind
  title: string
  subtitle: string
  day: string
  time: string
  detail?: string
  confirmation?: string
}

export type ExpenseCategory =
  | 'Flights'
  | 'Lodging'
  | 'Meals'
  | 'Ground'
  | 'Misc'

export type ExpenseStatus = 'approved' | 'pending' | 'reimbursed' | 'flagged'

export interface Expense {
  id: string
  category: ExpenseCategory
  merchant: string
  travelerId: string
  date: string
  amount: number
  status: ExpenseStatus
  hasReceipt: boolean
  policyOk: boolean
  note?: string
}

export type ArrivalState = 'arrived' | 'in-transit' | 'scheduled' | 'delayed'
export type MemberStatus = 'organizer' | 'joined' | 'invited'

export interface Arrival {
  flight: string
  from: string
  eta: string
  state: ArrivalState
  note: string
}

export interface CrewMember {
  id: string
  name: string
  email: string
  role: string
  avatarColor: string
  status: MemberStatus
  arrival: Arrival | null
}

export interface TripDetail {
  id: string
  title: string
  destination: string
  country: string
  flag: string
  dates: string
  daysAway: number
  mode: BookingMode
  status: 'upcoming' | 'in-progress' | 'completed' | 'awaiting-approval'
  cover: string
  budget: number
  currency: string
  travelerIds: string[]
  itinerary: ItineraryItem[]
  expenses: Expense[]
}
