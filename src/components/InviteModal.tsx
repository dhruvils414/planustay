import { useState } from 'react'
import type { CrewMember } from '../types'
import { X, Mail, Link, Copy, Check, UserPlus } from './Icons'

interface Props {
  tripName: string
  members: CrewMember[]
  onClose: () => void
  onInvite: (email: string, role: string) => void
}

const ROLES = ['Traveler', 'Approver', 'Viewer']
const avatarColors = ['bg-indigo-500', 'bg-pink-500', 'bg-orange-500', 'bg-cyan-500', 'bg-lime-500']

export default function InviteModal({ tripName, members, onClose, onInvite }: Props) {
  const [email, setEmail] = useState('')
  const [role, setRole] = useState('Traveler')
  const [copied, setCopied] = useState(false)
  const link = `planustay.app/t/frankfurt-qbr?invite=acme`

  const valid = /\S+@\S+\.\S+/.test(email)

  const submit = () => {
    if (!valid) return
    onInvite(email.trim(), role)
    setEmail('')
  }

  const copy = () => {
    navigator.clipboard?.writeText(link).catch(() => {})
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-900/40 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md animate-rise overflow-hidden rounded-3xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* header */}
        <div className="flex items-start justify-between bg-gradient-to-br from-brand-600 to-violet-600 px-5 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-white/15">
              <UserPlus width={18} height={18} />
            </span>
            <div>
              <h3 className="text-base font-bold leading-tight">Invite to trip</h3>
              <p className="text-xs text-white/80">{tripName}</p>
            </div>
          </div>
          <button onClick={onClose} className="rounded-lg p-1 text-white/80 transition hover:bg-white/15 hover:text-white">
            <X width={18} height={18} />
          </button>
        </div>

        <div className="p-5">
          {/* email + role */}
          <label className="text-xs font-semibold text-slate-500">Invite by email</label>
          <div className="mt-1.5 flex gap-2">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 focus-within:border-brand-300 focus-within:ring-2 focus-within:ring-brand-100">
              <Mail width={16} height={16} className="text-slate-400" />
              <input
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && submit()}
                placeholder="colleague@acmecorp.com"
                className="w-full bg-transparent py-2.5 text-sm outline-none placeholder:text-slate-400"
              />
            </div>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-2.5 text-sm font-medium text-slate-600 outline-none focus:border-brand-300"
            >
              {ROLES.map((r) => (
                <option key={r}>{r}</option>
              ))}
            </select>
          </div>
          <button
            onClick={submit}
            disabled={!valid}
            className="mt-2.5 w-full rounded-xl bg-brand-600 py-2.5 text-sm font-semibold text-white transition enabled:hover:bg-brand-700 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Send invite
          </button>

          {/* share link */}
          <div className="mt-4 flex items-center gap-2 rounded-xl bg-slate-50 p-2.5">
            <Link width={15} height={15} className="text-slate-400" />
            <span className="flex-1 truncate text-xs text-slate-500">{link}</span>
            <button
              onClick={copy}
              className="inline-flex items-center gap-1 rounded-lg bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 ring-1 ring-slate-200 transition hover:bg-slate-50"
            >
              {copied ? <Check width={13} height={13} className="text-emerald-600" /> : <Copy width={13} height={13} />}
              {copied ? 'Copied' : 'Copy link'}
            </button>
          </div>

          {/* current members */}
          <div className="mt-4">
            <div className="mb-1.5 text-xs font-semibold text-slate-500">
              {members.length} people on this trip
            </div>
            <div className="scroll-thin max-h-40 space-y-1 overflow-y-auto">
              {members.map((m) => (
                <div key={m.id} className="flex items-center gap-2.5 rounded-lg px-1 py-1.5">
                  <span
                    className={`grid h-8 w-8 shrink-0 place-items-center rounded-full text-[11px] font-bold text-white ${m.avatarColor}`}
                  >
                    {m.name.split(' ').map((n) => n[0]).join('')}
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-semibold text-slate-800">{m.name}</div>
                    <div className="truncate text-xs text-slate-400">{m.email}</div>
                  </div>
                  <span
                    className={`shrink-0 rounded-full px-2 py-0.5 text-[10px] font-semibold capitalize ${
                      m.status === 'organizer'
                        ? 'bg-brand-50 text-brand-700'
                        : m.status === 'invited'
                          ? 'bg-amber-50 text-amber-700'
                          : 'bg-emerald-50 text-emerald-700'
                    }`}
                  >
                    {m.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export { avatarColors }
