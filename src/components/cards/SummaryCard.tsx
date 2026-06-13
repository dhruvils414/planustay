import type { TripSummary } from '../../types'
import { Plane, Hotel, MapPin, Calendar, Users, Shield, Alert } from '../Icons'

interface Props {
  trip: TripSummary
}

const statusStyle: Record<TripSummary['policyStatus'], { label: string; cls: string }> = {
  compliant: { label: 'Policy compliant', cls: 'bg-emerald-50 text-emerald-700' },
  'needs-approval': { label: 'Needs approval', cls: 'bg-amber-50 text-amber-700' },
  'out-of-policy': { label: 'Out of policy', cls: 'bg-rose-50 text-rose-700' },
}

export default function SummaryCard({ trip }: Props) {
  const total = trip.flightTotal + trip.hotelTotal + trip.fees
  const s = statusStyle[trip.policyStatus]

  return (
    <div className="mt-3 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="bg-gradient-to-br from-brand-600 to-violet-600 p-4 text-white">
        <div className="flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wide text-white/70">
            Trip summary
          </span>
          <span
            className={`inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-semibold ${
              trip.policyStatus === 'compliant'
                ? 'bg-white/20 text-white'
                : 'bg-amber-300/90 text-amber-900'
            }`}
          >
            {trip.policyStatus === 'compliant' ? (
              <Shield width={11} height={11} />
            ) : (
              <Alert width={11} height={11} />
            )}
            {s.label}
          </span>
        </div>
        <div className="mt-2 flex items-center gap-1.5 text-lg font-bold">
          <MapPin width={17} height={17} /> {trip.destination}
        </div>
        <div className="mt-1 flex flex-wrap gap-x-4 gap-y-1 text-sm text-white/85">
          <span className="flex items-center gap-1">
            <Calendar width={13} height={13} /> {trip.dates}
          </span>
          <span className="flex items-center gap-1">
            <Users width={13} height={13} /> {trip.travelers} traveler
            {trip.travelers > 1 ? 's' : ''}
          </span>
        </div>
      </div>

      <div className="space-y-2.5 p-4">
        <Row icon={<Plane width={15} height={15} />} label="Flights" value={trip.flightTotal} />
        <Row icon={<Hotel width={15} height={15} />} label="Hotels (3 nights)" value={trip.hotelTotal} />
        <Row icon={<span className="text-xs">＋</span>} label="Taxes & service" value={trip.fees} />

        <div className="flex items-center justify-between border-t border-dashed border-slate-200 pt-2.5">
          <span className="text-sm font-bold text-slate-900">Total</span>
          <span className="text-xl font-extrabold text-slate-900">
            ${total.toLocaleString()}{' '}
            <span className="text-xs font-medium text-slate-400">{trip.currency}</span>
          </span>
        </div>

        <button className="mt-1 w-full rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white transition hover:bg-brand-700">
          {trip.policyStatus === 'needs-approval' ? 'Submit for approval' : 'Confirm & book'}
        </button>
      </div>
    </div>
  )
}

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value: number }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="flex items-center gap-2 text-slate-500">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-slate-100 text-slate-500">
          {icon}
        </span>
        {label}
      </span>
      <span className="font-semibold text-slate-900">${value.toLocaleString()}</span>
    </div>
  )
}
