import type { Flight, Hotel, Message } from '../types'
import { Sparkle } from './Icons'
import FlightCard from './cards/FlightCard'
import HotelCard from './cards/HotelCard'
import TravelerCard from './cards/TravelerCard'
import ApprovalCard from './cards/ApprovalCard'
import SummaryCard from './cards/SummaryCard'

interface Props {
  message: Message
  onQuickReply: (text: string) => void
  onSelectFlight: (f: Flight) => void
  onSelectHotel: (h: Hotel) => void
}

/** Render plain text with **bold** segments — enough for our assistant copy. */
function richText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-slate-900">
        {part.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{part}</span>
    ),
  )
}

export default function MessageBubble({
  message,
  onQuickReply,
  onSelectFlight,
  onSelectHotel,
}: Props) {
  const isUser = message.role === 'user'

  if (isUser) {
    return (
      <div className="flex animate-rise justify-end">
        <div className="max-w-[78%] rounded-2xl rounded-br-md bg-brand-600 px-4 py-2.5 text-sm leading-relaxed text-white shadow-sm">
          {message.text}
        </div>
      </div>
    )
  }

  return (
    <div className="flex animate-rise gap-3">
      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-white shadow-sm">
        <Sparkle width={16} height={16} />
      </div>
      <div className="min-w-0 max-w-[88%] flex-1">
        <div className="inline-block rounded-2xl rounded-tl-md bg-white px-4 py-2.5 text-sm leading-relaxed text-slate-700 shadow-sm ring-1 ring-slate-100">
          {richText(message.text)}
        </div>

        {message.attachment?.kind === 'flights' && (
          <FlightCard items={message.attachment.items} onSelect={onSelectFlight} />
        )}
        {message.attachment?.kind === 'hotels' && (
          <HotelCard items={message.attachment.items} onSelect={onSelectHotel} />
        )}
        {message.attachment?.kind === 'travelers' && (
          <TravelerCard items={message.attachment.items} />
        )}
        {message.attachment?.kind === 'approval' && (
          <ApprovalCard
            steps={message.attachment.steps}
            policySummary={message.attachment.policySummary}
          />
        )}
        {message.attachment?.kind === 'summary' && (
          <SummaryCard trip={message.attachment.trip} />
        )}
        {message.attachment?.kind === 'quickReplies' && (
          <div className="mt-2.5 flex flex-wrap gap-2">
            {message.attachment.options.map((opt) => (
              <button
                key={opt}
                onClick={() => onQuickReply(opt)}
                className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-700 transition hover:border-brand-300 hover:bg-brand-100"
              >
                {opt}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
