import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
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

/**
 * Render the assistant's Markdown (the AI replies in Markdown: tables, lists,
 * bold, headings, links). Styled to sit nicely inside the chat bubble.
 */
function MarkdownText({ text }: { text: string }) {
  return (
    <ReactMarkdown
      remarkPlugins={[remarkGfm]}
      components={{
        p: ({ children }) => <p className="mb-2 last:mb-0">{children}</p>,
        strong: ({ children }) => (
          <strong className="font-semibold text-slate-900">{children}</strong>
        ),
        ul: ({ children }) => <ul className="mb-2 list-disc space-y-0.5 pl-5">{children}</ul>,
        ol: ({ children }) => <ol className="mb-2 list-decimal space-y-0.5 pl-5">{children}</ol>,
        li: ({ children }) => <li>{children}</li>,
        h1: ({ children }) => <h1 className="mb-2 mt-1 text-base font-bold text-slate-900">{children}</h1>,
        h2: ({ children }) => <h2 className="mb-2 mt-1 text-sm font-bold text-slate-900">{children}</h2>,
        h3: ({ children }) => <h3 className="mb-1 mt-1 text-sm font-semibold text-slate-900">{children}</h3>,
        a: ({ href, children }) => (
          <a href={href} target="_blank" rel="noreferrer" className="text-brand-600 underline">
            {children}
          </a>
        ),
        code: ({ children }) => (
          <code className="rounded bg-slate-100 px-1 py-0.5 text-[0.8em] text-slate-800">{children}</code>
        ),
        table: ({ children }) => (
          <div className="my-2 overflow-x-auto">
            <table className="w-full border-collapse text-xs">{children}</table>
          </div>
        ),
        th: ({ children }) => (
          <th className="border border-slate-200 bg-slate-50 px-2 py-1 text-left font-semibold text-slate-700">
            {children}
          </th>
        ),
        td: ({ children }) => (
          <td className="border border-slate-200 px-2 py-1 align-top">{children}</td>
        ),
      }}
    >
      {text}
    </ReactMarkdown>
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
        <div className="inline-block max-w-full rounded-2xl rounded-tl-md bg-white px-4 py-2.5 text-sm leading-relaxed text-slate-700 shadow-sm ring-1 ring-slate-100">
          <MarkdownText text={message.text} />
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
