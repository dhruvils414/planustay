import { useState } from 'react'
import {
  Plane,
  Sparkle,
  ArrowRight,
  Shield,
  Globe,
  Users,
  User,
  Building,
  Receipt,
  Check,
  Quote,
  Menu,
  Star,
  Compass,
  TrendUp,
} from './Icons'

interface Props {
  onLaunch: () => void
}

export default function Landing({ onLaunch }: Props) {
  const [open, setOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* ---------- Nav ---------- */}
      <header className="sticky top-0 z-50 border-b border-slate-100/80 bg-white/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 lg:px-8">
          <div className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-brand-600 to-violet-600 text-white shadow-sm shadow-brand-600/30">
              <Plane width={18} height={18} />
            </div>
            <span className="text-lg font-extrabold tracking-tight">PlanuStay</span>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#features" className="transition hover:text-slate-900">Product</a>
            <a href="#how" className="transition hover:text-slate-900">How it works</a>
            <a href="#modes" className="transition hover:text-slate-900">Solutions</a>
            <a href="#" className="transition hover:text-slate-900">Pricing</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={onLaunch}
              className="hidden rounded-xl px-3.5 py-2 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 sm:block"
            >
              Sign in
            </button>
            <button
              onClick={onLaunch}
              className="group inline-flex items-center gap-1.5 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800"
            >
              Get started
              <ArrowRight width={15} height={15} className="transition group-hover:translate-x-0.5" />
            </button>
            <button onClick={() => setOpen((v) => !v)} className="md:hidden">
              <Menu />
            </button>
          </div>
        </div>
        {open && (
          <div className="border-t border-slate-100 px-5 py-3 text-sm font-medium text-slate-600 md:hidden">
            <a href="#features" className="block py-1.5">Product</a>
            <a href="#how" className="block py-1.5">How it works</a>
            <a href="#modes" className="block py-1.5">Solutions</a>
          </div>
        )}
      </header>

      {/* ---------- Hero ---------- */}
      <section className="relative overflow-hidden">
        {/* gradient mesh */}
        <div className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute -left-24 -top-24 h-96 w-96 rounded-full bg-brand-300/40 blur-3xl" />
          <div className="absolute right-0 top-10 h-96 w-96 rounded-full bg-violet-300/40 blur-3xl" />
          <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-fuchsia-200/40 blur-3xl" />
        </div>

        <div className="mx-auto grid max-w-7xl items-center gap-12 px-5 pb-16 pt-14 lg:grid-cols-2 lg:px-8 lg:pb-24 lg:pt-20">
          <div className="fade-up">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700">
              <Sparkle width={13} height={13} /> Now with agentic group & corporate booking
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-5xl lg:text-6xl">
              Book the whole trip by{' '}
              <span className="bg-gradient-to-r from-brand-600 via-violet-600 to-fuchsia-600 bg-clip-text text-transparent">
                just talking to it.
              </span>
            </h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-slate-600">
              PlanuStay is the AI travel agent for modern teams. Plan, book, and manage flights,
              hotels, and expenses for one traveler or a hundred — all in one chat, fully inside
              your travel policy.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                onClick={onLaunch}
                className="group inline-flex items-center gap-2 rounded-2xl bg-brand-600 px-6 py-3.5 text-base font-bold text-white shadow-lg shadow-brand-600/30 transition hover:bg-brand-700"
              >
                Start planning free
                <ArrowRight width={18} height={18} className="transition group-hover:translate-x-1" />
              </button>
              <button
                onClick={onLaunch}
                className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-6 py-3.5 text-base font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
              >
                <Compass width={18} height={18} className="text-brand-600" /> See a live trip
              </button>
            </div>

            <div className="mt-7 flex items-center gap-5 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {['bg-rose-500', 'bg-amber-500', 'bg-emerald-500', 'bg-sky-500'].map((c) => (
                  <span key={c} className={`h-7 w-7 rounded-full ring-2 ring-white ${c}`} />
                ))}
              </div>
              <span className="flex items-center gap-1">
                <span className="flex">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} width={14} height={14} className="text-amber-400" />
                  ))}
                </span>
                <strong className="font-bold text-slate-700">4.9</strong> from 2,000+ travelers
              </span>
            </div>
          </div>

          {/* Hero product preview */}
          <div className="fade-up relative" style={{ animationDelay: '0.12s' }}>
            <HeroPreview />
          </div>
        </div>

        {/* Logo marquee */}
        <div className="border-y border-slate-100 bg-slate-50/60 py-6">
          <p className="mb-4 text-center text-xs font-semibold uppercase tracking-widest text-slate-400">
            Trusted by travel teams at
          </p>
          <div className="relative overflow-hidden">
            <div className="flex w-max animate-marquee items-center gap-14 px-7 text-xl font-extrabold tracking-tight text-slate-300">
              {[...LOGOS, ...LOGOS].map((l, i) => (
                <span key={i} className="whitespace-nowrap">{l}</span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ---------- Stats ---------- */}
      <section className="mx-auto max-w-7xl px-5 py-16 lg:px-8">
        <div className="grid grid-cols-2 gap-6 rounded-3xl border border-slate-100 bg-gradient-to-br from-slate-900 to-slate-800 px-6 py-10 text-white lg:grid-cols-4">
          {STATS.map((s) => (
            <div key={s.label} className="text-center">
              <div className="bg-gradient-to-r from-brand-300 to-violet-300 bg-clip-text text-3xl font-extrabold text-transparent lg:text-4xl">
                {s.value}
              </div>
              <div className="mt-1 text-sm text-slate-300">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Bento features ---------- */}
      <section id="features" className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-20">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">
            One agent, the whole journey
          </span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            Everything a travel manager does — automated
          </h2>
          <p className="mt-3 text-lg text-slate-600">
            From the first “where to?” to the final reimbursed receipt.
          </p>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-3">
          {/* big card */}
          <Bento className="lg:col-span-2 lg:row-span-2 bg-gradient-to-br from-brand-600 to-violet-700 text-white">
            <div className="flex h-full flex-col">
              <div className="grid h-11 w-11 place-items-center rounded-2xl bg-white/15">
                <Sparkle width={20} height={20} />
              </div>
              <h3 className="mt-5 text-2xl font-extrabold">Chat that books, not just suggests</h3>
              <p className="mt-2 max-w-md text-white/85">
                Describe the trip in plain language. Aria searches live fares, applies your policy,
                holds inventory, and confirms — with you in control at every step.
              </p>
              <div className="mt-auto pt-6">
                <MiniMap />
              </div>
            </div>
          </Bento>

          <Bento>
            <FeatureIcon tint="bg-emerald-50 text-emerald-600"><Shield width={20} height={20} /></FeatureIcon>
            <h3 className="mt-4 text-lg font-bold">Policy on autopilot</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Cabin rules, nightly caps, advance-booking windows — enforced and flagged in real time.
            </p>
          </Bento>

          <Bento>
            <FeatureIcon tint="bg-amber-50 text-amber-600"><Receipt width={20} height={20} /></FeatureIcon>
            <h3 className="mt-4 text-lg font-bold">Expenses, closed out</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Receipts captured, categorized, and routed for reimbursement automatically.
            </p>
          </Bento>

          <Bento>
            <FeatureIcon tint="bg-sky-50 text-sky-600"><Users width={20} height={20} /></FeatureIcon>
            <h3 className="mt-4 text-lg font-bold">Group rates, zero spreadsheets</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Book 2 or 200 travelers together, unlock group fares, let everyone manage their own leg.
            </p>
          </Bento>

          <Bento>
            <FeatureIcon tint="bg-violet-50 text-violet-600"><Globe width={20} height={20} /></FeatureIcon>
            <h3 className="mt-4 text-lg font-bold">A live trip canvas</h3>
            <p className="mt-1.5 text-sm text-slate-600">
              Every chat builds a map + itinerary + budget you can see, share, and edit together.
            </p>
          </Bento>
        </div>
      </section>

      {/* ---------- How it works ---------- */}
      <section id="how" className="bg-slate-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-widest text-brand-600">How it works</span>
            <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
              A booked, compliant trip in three messages
            </h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <div key={s.title} className="relative rounded-3xl border border-slate-100 bg-white p-6 shadow-sm">
                <div className="grid h-10 w-10 place-items-center rounded-xl bg-brand-600 text-base font-extrabold text-white">
                  {i + 1}
                </div>
                <h3 className="mt-4 text-lg font-bold">{s.title}</h3>
                <p className="mt-1.5 text-sm text-slate-600">{s.body}</p>
                <span className="mt-4 block rounded-xl bg-slate-50 px-3 py-2 text-sm italic text-slate-500">
                  “{s.quote}”
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ---------- Modes ---------- */}
      <section id="modes" className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-widest text-brand-600">For every trip</span>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight sm:text-4xl">
            One platform. Solo, squad, or company-wide.
          </h2>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {MODES.map((m) => (
            <div
              key={m.title}
              className="group rounded-3xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:border-brand-300 hover:shadow-xl hover:shadow-brand-600/10"
            >
              <div className={`grid h-12 w-12 place-items-center rounded-2xl ${m.tint}`}>{m.icon}</div>
              <h3 className="mt-5 text-xl font-extrabold">{m.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600">{m.body}</p>
              <ul className="mt-4 space-y-2">
                {m.points.map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm text-slate-700">
                    <span className="grid h-4 w-4 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                      <Check width={11} height={11} />
                    </span>
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ---------- Testimonial ---------- */}
      <section className="mx-auto max-w-5xl px-5 pb-16 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 to-slate-800 px-8 py-12 text-white lg:px-14">
          <Quote width={48} height={48} className="text-brand-400/40" />
          <p className="mt-4 text-2xl font-bold leading-snug lg:text-3xl">
            “We cut travel booking time by 80% and finally have spend under control. It's like having
            a travel manager for every team — that never sleeps.”
          </p>
          <div className="mt-6 flex items-center gap-3">
            <div className="grid h-11 w-11 place-items-center rounded-full bg-rose-500 font-bold">AM</div>
            <div>
              <div className="font-bold">Aanya Mehta</div>
              <div className="text-sm text-slate-300">VP Sales, Acme Corp</div>
            </div>
          </div>
        </div>
      </section>

      {/* ---------- CTA ---------- */}
      <section className="mx-auto max-w-7xl px-5 pb-20 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-brand-600 via-violet-600 to-fuchsia-600 px-8 py-16 text-center text-white lg:py-20">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,.25),transparent_55%)]" />
          <h2 className="relative text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Your next trip is one message away.
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-lg text-white/85">
            Join the teams booking smarter with PlanuStay. No credit card required.
          </p>
          <button
            onClick={onLaunch}
            className="group relative mt-8 inline-flex items-center gap-2 rounded-2xl bg-white px-7 py-4 text-base font-bold text-brand-700 shadow-xl transition hover:bg-brand-50"
          >
            Start planning free
            <ArrowRight width={18} height={18} className="transition group-hover:translate-x-1" />
          </button>
        </div>
      </section>

      {/* ---------- Footer ---------- */}
      <footer className="border-t border-slate-100 bg-white">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 py-12 sm:grid-cols-2 lg:grid-cols-5 lg:px-8">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5">
              <div className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-brand-600 to-violet-600 text-white">
                <Plane width={16} height={16} />
              </div>
              <span className="text-base font-extrabold">PlanuStay</span>
            </div>
            <p className="mt-3 max-w-xs text-sm text-slate-500">
              The AI travel agent for modern teams. Plan, book, and manage every trip in one chat.
            </p>
          </div>
          {FOOTER.map((col) => (
            <div key={col.title}>
              <div className="text-sm font-bold text-slate-900">{col.title}</div>
              <ul className="mt-3 space-y-2 text-sm text-slate-500">
                {col.links.map((l) => (
                  <li key={l}><a href="#" className="transition hover:text-slate-900">{l}</a></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-slate-100 py-5 text-center text-xs text-slate-400">
          © 2026 PlanuStay, Inc. · Built for travel teams that move fast.
        </div>
      </footer>
    </div>
  )
}

/* ---------------- sub-components ---------------- */

function HeroPreview() {
  return (
    <div className="relative">
      <div className="absolute -right-4 -top-4 hidden animate-float rounded-2xl border border-slate-100 bg-white p-3 shadow-xl lg:block">
        <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-emerald-50"><Shield width={13} height={13} /></span>
          In policy · saved $420
        </div>
      </div>
      <div
        className="absolute -bottom-5 -left-5 hidden animate-float rounded-2xl border border-slate-100 bg-white p-3 shadow-xl lg:block"
        style={{ animationDelay: '1.2s' }}
      >
        <div className="flex items-center gap-2 text-xs font-semibold text-brand-700">
          <span className="grid h-6 w-6 place-items-center rounded-lg bg-brand-50"><TrendUp width={13} height={13} /></span>
          Budget 68% · 6 travelers
        </div>
      </div>

      <div className="rounded-[1.75rem] border border-slate-200 bg-white p-3 shadow-2xl shadow-brand-600/10">
        <div className="rounded-2xl bg-slate-50 p-4">
          {/* assistant msg */}
          <div className="flex gap-2.5">
            <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-violet-500 text-white">
              <Sparkle width={15} height={15} />
            </div>
            <div className="rounded-2xl rounded-tl-md bg-white px-3.5 py-2.5 text-sm text-slate-700 shadow-sm ring-1 ring-slate-100">
              Found 3 in-policy flights to Frankfurt for your team of 6 ✈️
            </div>
          </div>
          {/* flight chip */}
          <div className="ml-10 mt-2.5 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-slate-100 text-[11px] font-bold">LH</span>
                <div>
                  <div className="text-sm font-semibold">Lufthansa · Business</div>
                  <div className="text-xs text-slate-400">JFK → FRA · Nonstop</div>
                </div>
              </div>
              <div className="text-right">
                <div className="text-base font-extrabold">$1,240</div>
                <span className="inline-flex items-center gap-0.5 rounded-full bg-emerald-50 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                  <Shield width={9} height={9} /> In policy
                </span>
              </div>
            </div>
          </div>
          {/* user msg */}
          <div className="mt-2.5 flex justify-end">
            <div className="rounded-2xl rounded-br-md bg-brand-600 px-3.5 py-2 text-sm text-white shadow-sm">
              Book it for everyone and add a hotel near the office
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

function MiniMap() {
  return (
    <div className="relative h-40 overflow-hidden rounded-2xl bg-white/10 ring-1 ring-white/20">
      <svg className="absolute inset-0 h-full w-full opacity-50" viewBox="0 0 400 160" preserveAspectRatio="none">
        <defs>
          <pattern id="grid" width="28" height="28" patternUnits="userSpaceOnUse">
            <path d="M28 0H0V28" fill="none" stroke="white" strokeOpacity="0.15" strokeWidth="1" />
          </pattern>
        </defs>
        <rect width="400" height="160" fill="url(#grid)" />
        <path d="M40 120 C140 40, 260 130, 360 50" fill="none" stroke="white" strokeOpacity="0.55" strokeWidth="2.5" strokeDasharray="6 6" />
      </svg>
      {[
        { l: '12%', t: '70%' },
        { l: '54%', t: '48%' },
        { l: '88%', t: '28%' },
      ].map((p, i) => (
        <span key={i} className="absolute" style={{ left: p.l, top: p.t }}>
          <span className="relative grid h-3.5 w-3.5 place-items-center rounded-full bg-white">
            <span className="absolute h-3.5 w-3.5 rounded-full bg-white ping-slow" />
          </span>
        </span>
      ))}
      <div className="absolute bottom-3 left-3 rounded-lg bg-white/90 px-2.5 py-1 text-xs font-bold text-slate-800">
        New York → Frankfurt
      </div>
    </div>
  )
}

function Bento({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`rounded-3xl border border-slate-200 bg-white p-6 shadow-sm ${className}`}>
      {children}
    </div>
  )
}

function FeatureIcon({ children, tint }: { children: React.ReactNode; tint: string }) {
  return <div className={`grid h-11 w-11 place-items-center rounded-2xl ${tint}`}>{children}</div>
}

/* ---------------- content ---------------- */

const LOGOS = ['Acme Corp', 'Northwind', 'Globex', 'Initech', 'Umbrella', 'Stark Inc', 'Hooli']

const STATS = [
  { value: '$2.4B+', label: 'Travel booked' },
  { value: '500+', label: 'Companies' },
  { value: '80%', label: 'Less booking time' },
  { value: '4.9★', label: 'Traveler rating' },
]

const STEPS = [
  { title: 'Describe the trip', body: 'Tell Aria who’s going, where, and when — in one sentence.', quote: 'Book the sales team to Frankfurt next week, business class.' },
  { title: 'Review & approve', body: 'Aria returns in-policy options, flags exceptions, and routes approvals.', quote: '3 in-policy flights found · 1 needs manager sign-off.' },
  { title: 'Track & expense', body: 'Itinerary, budget, and receipts live in one shareable trip.', quote: 'Trip booked · budget 68% · all receipts captured.' },
]

const MODES = [
  {
    title: 'Single',
    tint: 'bg-brand-50 text-brand-600',
    icon: <User width={22} height={22} />,
    body: 'For the frequent flyer who wants it handled.',
    points: ['Instant booking', 'Loyalty-aware picks', 'Smart rebooking'],
  },
  {
    title: 'Group',
    tint: 'bg-sky-50 text-sky-600',
    icon: <Users width={22} height={22} />,
    body: 'Offsites, conferences, and team travel made simple.',
    points: ['Group fares & blocks', 'Per-traveler control', 'Shared itinerary'],
  },
  {
    title: 'Corporate',
    tint: 'bg-violet-50 text-violet-600',
    icon: <Building width={22} height={22} />,
    body: 'Policy, approvals, and spend — fully governed.',
    points: ['Policy enforcement', 'Approval workflows', 'Expense + reporting'],
  },
]

const FOOTER = [
  { title: 'Product', links: ['Features', 'Solutions', 'Pricing', 'Changelog'] },
  { title: 'Company', links: ['About', 'Careers', 'Blog', 'Contact'] },
  { title: 'Legal', links: ['Privacy', 'Terms', 'Security'] },
]
