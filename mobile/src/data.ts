import type { Conversation, CrewMember, Flight, Hotel, Traveler } from './types'

export const travelers: Traveler[] = [
  { id: 't1', name: 'Aanya Mehta', role: 'VP, Sales', email: 'aanya@acmecorp.com', avatarColor: 'bg-rose-500', loyalty: 'Star Alliance Gold' },
  { id: 't2', name: 'Daniel Okafor', role: 'Account Executive', email: 'daniel@acmecorp.com', avatarColor: 'bg-amber-500', loyalty: 'Marriott Titanium' },
  { id: 't3', name: 'Sofia Rossi', role: 'Solutions Engineer', email: 'sofia@acmecorp.com', avatarColor: 'bg-emerald-500' },
  { id: 't4', name: 'Liam Chen', role: 'Sales Director', email: 'liam@acmecorp.com', avatarColor: 'bg-sky-500', loyalty: 'OneWorld Emerald' },
  { id: 't5', name: 'Priya Nair', role: 'Marketing Lead', email: 'priya@acmecorp.com', avatarColor: 'bg-violet-500' },
  { id: 't6', name: 'Marcus Bauer', role: 'Customer Success', email: 'marcus@acmecorp.com', avatarColor: 'bg-teal-500' },
]

export const flights: Flight[] = [
  { id: 'f1', airline: 'Lufthansa', airlineCode: 'LH', flightNo: 'LH 401', from: 'JFK', to: 'FRA', depart: '18:25', arrive: '08:05⁺¹', duration: '7h 40m', stops: 0, price: 1240, cabin: 'Business', policyOk: true, co2kg: 612 },
  { id: 'f2', airline: 'United', airlineCode: 'UA', flightNo: 'UA 960', from: 'JFK', to: 'FRA', depart: '21:10', arrive: '11:00⁺¹', duration: '7h 50m', stops: 0, price: 980, cabin: 'Premium Eco', policyOk: true, co2kg: 540 },
  { id: 'f3', airline: 'Emirates', airlineCode: 'EK', flightNo: 'EK 204', from: 'JFK', to: 'FRA', depart: '11:00', arrive: '09:30⁺¹', duration: '14h 30m', stops: 1, price: 2150, cabin: 'Business', policyOk: false, co2kg: 880 },
]

export const hotels: Hotel[] = [
  { id: 'h1', name: 'Steigenberger Frankfurter Hof', area: 'City Centre', rating: 4.7, pricePerNight: 245, nights: 3, perks: ['Wi-Fi', 'Breakfast', 'Free cancel'], policyOk: true, distanceToOffice: '1.2 km to office' },
  { id: 'h2', name: 'Moxy Frankfurt East', area: 'Ostend', rating: 4.4, pricePerNight: 139, nights: 3, perks: ['Wi-Fi', 'Gym', 'Free cancel'], policyOk: true, distanceToOffice: '2.8 km to office' },
  { id: 'h3', name: 'Sofitel Frankfurt Opera', area: 'Opernplatz', rating: 4.9, pricePerNight: 410, nights: 3, perks: ['Spa', 'Michelin'], policyOk: false, distanceToOffice: '0.6 km to office' },
]

export interface TripCard {
  id: string
  title: string
  city: string
  country: string
  flag: string
  dates: string
  mode: Conversation['mode']
  status: 'live' | 'upcoming' | 'booked'
  statusLabel: string
  gradient: [string, string]
  crewCount: number
  arrived: number
}

export const trips: TripCard[] = [
  { id: 'c1', title: 'Sales QBR', city: 'Frankfurt', country: 'Germany', flag: '🇩🇪', dates: 'Jun 23 – 26', mode: 'corporate', status: 'live', statusLabel: 'In progress · 2 of 6 landed', gradient: ['#4f46e5', '#db2777'], crewCount: 6, arrived: 2 },
  { id: 'c2', title: 'Team Offsite', city: 'Singapore', country: 'Singapore', flag: '🇸🇬', dates: 'Jul 8 – 12', mode: 'group', status: 'upcoming', statusLabel: 'Flights held · 12 travelers', gradient: ['#0ea5e9', '#22d3ee'], crewCount: 12, arrived: 0 },
  { id: 'c3', title: 'Client Visit', city: 'San Francisco', country: 'USA', flag: '🇺🇸', dates: 'Jun 30', mode: 'single', status: 'booked', statusLabel: 'Booked · confirmed', gradient: ['#f59e0b', '#ef4444'], crewCount: 1, arrived: 0 },
]

export const frankfurtCrew: CrewMember[] = [
  { id: 't1', name: 'Aanya Mehta', email: 'aanya@acmecorp.com', role: 'VP, Sales · You', avatarColor: 'bg-rose-500', status: 'organizer', arrival: { flight: 'LH 401', from: 'New York', eta: '08:05', state: 'arrived', note: 'Arrived · 22m ago' } },
  { id: 't4', name: 'Liam Chen', email: 'liam@acmecorp.com', role: 'Sales Director', avatarColor: 'bg-sky-500', status: 'joined', arrival: { flight: 'BA 902', from: 'London', eta: '07:10', state: 'arrived', note: 'Arrived · 1h 20m ago' } },
  { id: 't2', name: 'Daniel Okafor', email: 'daniel@acmecorp.com', role: 'Account Exec', avatarColor: 'bg-amber-500', status: 'joined', arrival: { flight: 'LH 441', from: 'San Francisco', eta: '11:40', state: 'in-transit', note: 'In the air · lands 2h 40m' } },
  { id: 't3', name: 'Sofia Rossi', email: 'sofia@acmecorp.com', role: 'Solutions Eng', avatarColor: 'bg-emerald-500', status: 'joined', arrival: { flight: 'LH 235', from: 'Milan', eta: '10:15', state: 'in-transit', note: 'Boarding now' } },
  { id: 't6', name: 'Marcus Bauer', email: 'marcus@acmecorp.com', role: 'Customer Success', avatarColor: 'bg-teal-500', status: 'joined', arrival: { flight: 'LH 102', from: 'Munich', eta: '09:30', state: 'delayed', note: 'Delayed · now 10:15' } },
  { id: 't5', name: 'Priya Nair', email: 'priya@acmecorp.com', role: 'Marketing Lead', avatarColor: 'bg-violet-500', status: 'joined', arrival: { flight: 'UA 960', from: 'New York', eta: '14:00', state: 'scheduled', note: 'Departs tomorrow' } },
]

export interface Pin {
  id: string
  x: number // 0..100
  y: number // 0..100
  kind: 'flight' | 'hotel' | 'meeting' | 'person'
  label: string
  color?: string
}

export const frankfurtPins: Pin[] = [
  { id: 'p1', x: 18, y: 78, kind: 'flight', label: 'FRA Airport' },
  { id: 'p2', x: 50, y: 50, kind: 'hotel', label: 'Hotel' },
  { id: 'p3', x: 70, y: 32, kind: 'meeting', label: 'Acme Office' },
]
