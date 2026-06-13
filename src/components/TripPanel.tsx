import type { BookingMode, Flight, Hotel } from '../types'
import { Plane, Hotel as HotelIcon, Users, Shield, Alert, MapPin, Leaf, Clock } from './Icons'
import MapCanvas from './MapCanvas'
import { frankfurtPins } from '../data/tripData'

interface Props {
  mode: BookingMode
  flight: Flight | null
  hotel: Hotel | null
  travelerCount: number
}

export default function TripPanel({ mode, flight, hotel, travelerCount }: Props) {
  const flightTotal = flight ? flight.price * travelerCount : 0
  const hotelTotal = hotel ? hotel.pricePerNight * hotel.nights * travelerCount : 0
  const fees = (flight || hotel) ? 38 * travelerCount : 0
  const total = flightTotal + hotelTotal + fees

  const outOfPolicy = (flight && !flight.policyOk) || (hotel && !hotel.policyOk)
  const co2 = flight ? flight.co2kg * travelerCount : 0

  return (
    <aside className="scroll-thin hidden h-full w-80 shrink-0 flex-col overflow-y-auto border-l border-slate-200 bg-white xl:flex">
      <div className="border-b border-slate-100 px-5 py-4">
        <h2 className="text-sm font-bold text-slate-900">Trip builder</h2>
        <p className="mt-0.5 text-xs text-slate-400">
          {mode === 'single'
            ? 'Single traveler'
            : `${travelerCount} travelers · ${mode === 'group' ? 'group rate' : 'corporate'}`}
        </p>
      </div>

      <div className="flex-1 space-y-3 p-4">
        {/* Live map canvas — links the chat to a visual trip */}
        <MapCanvas pins={frankfurtPins} title="Frankfurt" height={170} />

        {/* Destination */}
        <div className="rounded-2xl border border-slate-200 p-3">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
            <MapPin width={13} height={13} /> Destination
          </div>
          <div className="mt-1 text-sm font-bold text-slate-900">Frankfurt, Germany 🇩🇪</div>
          <div className="text-xs text-slate-400">Jun 23 – Jun 26, 2026 · 3 nights</div>
        </div>

        {/* Flight slot */}
        <Slot
          icon={<Plane width={14} height={14} />}
          title="Flight"
          empty="No flight selected yet"
        >
          {flight && (
            <div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-semibold text-slate-900">
                  {flight.airline} · {flight.cabin}
                </span>
                <span className="text-sm font-bold text-slate-900">
                  ${flight.price.toLocaleString()}
                </span>
              </div>
              <div className="mt-0.5 flex items-center gap-2 text-xs text-slate-500">
                <span>
                  {flight.from} → {flight.to}
                </span>
                <span className="flex items-center gap-1">
                  <Clock width={11} height={11} /> {flight.duration}
                </span>
              </div>
            </div>
          )}
        </Slot>

        {/* Hotel slot */}
        <Slot
          icon={<HotelIcon width={14} height={14} />}
          title="Hotel"
          empty="No hotel selected yet"
        >
          {hotel && (
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="truncate text-sm font-semibold text-slate-900">{hotel.name}</span>
                <span className="shrink-0 text-sm font-bold text-slate-900">
                  ${(hotel.pricePerNight * hotel.nights).toLocaleString()}
                </span>
              </div>
              <div className="mt-0.5 text-xs text-slate-500">
                {hotel.nights} nights · ${hotel.pricePerNight}/night
              </div>
            </div>
          )}
        </Slot>

        {/* Policy banner */}
        {(flight || hotel) && (
          <div
            className={`flex items-start gap-2 rounded-xl p-2.5 text-xs ${
              outOfPolicy
                ? 'bg-amber-50 text-amber-800'
                : 'bg-emerald-50 text-emerald-800'
            }`}
          >
            {outOfPolicy ? (
              <Alert width={14} height={14} className="mt-0.5 shrink-0" />
            ) : (
              <Shield width={14} height={14} className="mt-0.5 shrink-0" />
            )}
            <span>
              {outOfPolicy
                ? 'One or more items are out of policy. Manager approval will be required before ticketing.'
                : 'Everything is within Acme travel policy. Eligible for instant booking.'}
            </span>
          </div>
        )}
      </div>

      {/* Totals */}
      <div className="border-t border-slate-100 p-4">
        {co2 > 0 && (
          <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Leaf width={12} height={12} className="text-emerald-500" /> Est. emissions
            </span>
            <span className="font-medium text-slate-600">{co2.toLocaleString()} kg CO₂</span>
          </div>
        )}
        {travelerCount > 1 && total > 0 && (
          <div className="mb-2 flex items-center justify-between text-xs text-slate-500">
            <span className="flex items-center gap-1">
              <Users width={12} height={12} /> Per traveler
            </span>
            <span className="font-medium text-slate-600">
              ${Math.round(total / travelerCount).toLocaleString()}
            </span>
          </div>
        )}
        <div className="flex items-end justify-between">
          <span className="text-sm font-semibold text-slate-600">Estimated total</span>
          <span className="text-2xl font-extrabold text-slate-900">
            ${total.toLocaleString()}
          </span>
        </div>
        <button
          disabled={!flight && !hotel}
          className="mt-3 w-full rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white transition enabled:hover:bg-brand-700 disabled:cursor-not-allowed disabled:bg-slate-200 disabled:text-slate-400"
        >
          {outOfPolicy ? 'Submit for approval' : mode === 'single' ? 'Confirm & book' : 'Reserve for group'}
        </button>
      </div>
    </aside>
  )
}

function Slot({
  icon,
  title,
  empty,
  children,
}: {
  icon: React.ReactNode
  title: string
  empty: string
  children?: React.ReactNode
}) {
  return (
    <div className="rounded-2xl border border-slate-200 p-3">
      <div className="flex items-center gap-1.5 text-xs font-semibold text-slate-500">
        <span className="grid h-6 w-6 place-items-center rounded-lg bg-brand-50 text-brand-600">
          {icon}
        </span>
        {title}
      </div>
      <div className="mt-2">
        {children || <p className="text-xs italic text-slate-400">{empty}</p>}
      </div>
    </div>
  )
}
