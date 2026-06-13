import { useRef, useState } from 'react'
import { Send, Paperclip, Mic, Sparkle } from './Icons'

interface Props {
  onSend: (text: string) => void
  disabled?: boolean
}

export default function ChatInput({ onSend, disabled }: Props) {
  const [value, setValue] = useState('')
  const taRef = useRef<HTMLTextAreaElement>(null)

  const submit = () => {
    const text = value.trim()
    if (!text || disabled) return
    onSend(text)
    setValue('')
    if (taRef.current) taRef.current.style.height = 'auto'
  }

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      submit()
    }
  }

  const grow = () => {
    const el = taRef.current
    if (!el) return
    el.style.height = 'auto'
    el.style.height = Math.min(el.scrollHeight, 140) + 'px'
  }

  return (
    <div className="bg-transparent px-4 pb-4 pt-1">
      <div className="mx-auto flex max-w-3xl items-end gap-1.5 rounded-[1.4rem] border border-slate-200 bg-white p-2 shadow-lg shadow-slate-900/5 transition focus-within:border-brand-300 focus-within:shadow-brand-600/10 focus-within:ring-4 focus-within:ring-brand-50">
        <button className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
          <Paperclip width={17} height={17} />
        </button>
        <textarea
          ref={taRef}
          value={value}
          onChange={(e) => {
            setValue(e.target.value)
            grow()
          }}
          onKeyDown={onKeyDown}
          rows={1}
          placeholder="Message Aria — e.g. “Book business flights to Frankfurt for the team next week”"
          className="max-h-36 flex-1 resize-none border-0 bg-transparent py-2 text-sm text-slate-800 outline-none placeholder:text-slate-400"
        />
        <button className="grid h-9 w-9 shrink-0 place-items-center rounded-xl text-slate-400 transition hover:bg-slate-100 hover:text-slate-600">
          <Mic width={17} height={17} />
        </button>
        <button
          onClick={submit}
          disabled={disabled || !value.trim()}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-sm transition enabled:hover:opacity-90 disabled:cursor-not-allowed disabled:from-slate-200 disabled:to-slate-200 disabled:text-slate-400 disabled:shadow-none"
        >
          <Send width={17} height={17} />
        </button>
      </div>
      <p className="mt-2 text-center text-[11px] text-slate-400">
        <Sparkle width={11} height={11} className="-mt-0.5 mr-0.5 inline" />
        Aria can make mistakes — fares & availability are confirmed at booking.
      </p>
    </div>
  )
}
