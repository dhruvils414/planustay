# PlanuStay — AI Corporate Travel Platform

A **Next.js** app for planning, booking, and managing **single**, **group**, and **corporate**
travel by chatting with an AI agent ("Aria") — with a marketing landing page, a Mindtrip-style
trip workspace (chat + map), per-trip dashboards, expense management, and crew/arrival coordination.

The whole app runs in the browser, so it builds to **static output** and deploys anywhere with
nothing to host.

**Stack:** Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS v4.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (type-checks too)
npm start        # serve the production build
```

## Deploy (to show clients)

**Vercel (easiest):**
1. Push this folder to a GitHub repo.
2. Go to vercel.com → New Project → import the repo → Deploy. (Framework auto-detects as Next.js.)
   Or from the terminal: `npx vercel` (preview) / `npx vercel --prod`.

**Any static host (Netlify, S3, GitHub Pages):**
Add `output: 'export'` to `next.config.mjs`, run `npm run build`, and deploy the generated
`out/` folder. The app uses no server features, so static export works as-is.

## Features

- **Conversational booking** — describe a trip in plain language; Aria replies with rich, interactive cards.
- **Trip = logical container** — each trip groups its own Chat, Dashboard, Map, Expenses, and Crew.
- **Three booking modes** — Single / Group / Corporate change Aria's tone, pricing, and policy/approval logic.
- **Trip dashboard** — itinerary timeline, stylized map, budget ring, spend-by-category donut, and full expense management.
- **Crew & arrivals** — invite people to a trip and track who's arrived / in transit / delayed.
- **Corporate guardrails** — policy checks, nightly caps, cabin rules, and multi-step approvals.
- **Marketing landing page** — hero, bento features, stats, and CTAs.

## Structure

```
src/
  app/
    layout.tsx          # root layout, fonts, metadata
    page.tsx            # client entry → renders <App/>
    globals.css         # Tailwind v4 + design tokens + animations
  App.tsx               # trip-centric orchestrator (tabs: chat / dashboard / crew)
  types.ts              # shared Message / Attachment / Trip / Crew types
  lib/
    assistant.ts        # AI intent engine (the seam for a real LLM later)
    api.ts              # async data layer (swap bodies for fetch/Route Handlers later)
  data/                 # flights, hotels, travelers, trips, crew
  components/
    Landing.tsx         # marketing site
    ChatView.tsx        # trip-aware chat (welcome hero, invite, member avatars)
    MapCanvas.tsx       # dependency-free stylized map (swap for Mapbox later)
    Crew.tsx            # crew & arrivals board
    InviteModal.tsx     # invite by email / share link
    TripPanel.tsx       # live trip builder / cart
    dashboard/          # TripDashboard + charts (budget ring, donut)
    cards/              # Flight, Hotel, Traveler, Approval, Summary
```

## Going live with real data later

`src/lib/api.ts` is the integration seam. Its functions are already `async` and isolated —
replace the bodies with `fetch()` calls to Next.js Route Handlers (`src/app/api/*`) or a real
LLM backend (e.g. the Claude API), and no components need to change.
