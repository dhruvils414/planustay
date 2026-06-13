import type { ApprovalStep } from '../../types'
import { Check, Shield } from '../Icons'

interface Props {
  steps: ApprovalStep[]
  policySummary: string
}

export default function ApprovalCard({ steps, policySummary }: Props) {
  return (
    <div className="mt-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
        <Shield width={16} height={16} className="text-brand-600" /> Approval workflow
      </div>

      <ol className="mt-3.5 space-y-0">
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex gap-3 pb-4 last:pb-0">
            {i < steps.length - 1 && (
              <span
                className={`absolute left-[11px] top-6 h-full w-0.5 ${
                  s.status === 'done' ? 'bg-emerald-400' : 'bg-slate-200'
                }`}
              />
            )}
            <div
              className={`relative z-10 grid h-6 w-6 shrink-0 place-items-center rounded-full text-white ${
                s.status === 'done'
                  ? 'bg-emerald-500'
                  : s.status === 'active'
                    ? 'bg-brand-600 ring-4 ring-brand-100'
                    : 'bg-slate-300'
              }`}
            >
              {s.status === 'done' ? (
                <Check width={13} height={13} />
              ) : (
                <span className="text-[11px] font-bold">{i + 1}</span>
              )}
            </div>
            <div className="flex-1 pt-0.5">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-slate-900">{s.label}</span>
                {s.status === 'active' && (
                  <span className="rounded-full bg-brand-50 px-2 py-0.5 text-[10px] font-semibold text-brand-700">
                    In review
                  </span>
                )}
              </div>
              <span className="text-xs text-slate-500">{s.who}</span>
            </div>
          </li>
        ))}
      </ol>

      <div className="mt-1 rounded-xl bg-slate-50 p-2.5 text-xs leading-relaxed text-slate-600">
        <span className="font-semibold text-slate-700">Policy check:</span> {policySummary}
      </div>

      <button className="mt-3 w-full rounded-xl bg-brand-600 py-2 text-sm font-semibold text-white transition hover:bg-brand-700">
        Send to Liam for approval
      </button>
    </div>
  )
}
