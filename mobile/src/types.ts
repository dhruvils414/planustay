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
  to: string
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
  pricePerNight: number
  nights: number
  perks: string[]
  policyOk: boolean
  distanceToOffice: string
}

export interface ApprovalStep {
  label: string
  status: 'done' | 'active' | 'pending'
  who: string
}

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

export type Attachment =
  | { kind: 'flights'; items: Flight[] }
  | { kind: 'hotels'; items: Hotel[] }
  | { kind: 'travelers'; items: Traveler[] }
  | { kind: 'approval'; steps: ApprovalStep[]; policySummary: string }
  | { kind: 'summary'; trip: TripSummary }
  | { kind: 'quickReplies'; options: string[] }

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
