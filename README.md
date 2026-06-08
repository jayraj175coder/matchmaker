# The Date Crew Matchmaking Dashboard

Production-style MVP for an Indian matchmaking CRM built with Next.js 15, TypeScript, Tailwind CSS, shadcn-style UI primitives, Framer Motion, Zustand, API routes, and OpenAI-compatible AI endpoints.

## Login

Email: `matchmaker@tdc.com`

Password: `password123`

## Features

- Protected login with persisted session state.
- Premium SaaS dashboard with statistics, client table, search, filters, and age sorting.
- 120 generated Indian matrimonial profiles across Mumbai, Delhi, Pune, Bangalore, Ahmedabad, Hyderabad, and Chennai.
- Full customer detail pages with personal, contact, education, career, family, preferences, lifestyle, horoscope, hobbies, interests, and preferred partner fields.
- Modular matchmaking engine with different scoring weights for male and female clients.
- Top 10 match suggestions with score, label, reasons, AI compatibility explanation, and send-match workflow.
- OpenAI API routes for compatibility explanations and personalized introductions.
- Local fallback AI copy when `OPENAI_API_KEY` is not configured.
- Notes CRUD, activity timeline, status tracking, dark mode, empty states, loading skeletons, toast feedback, and responsive layouts.

## Tech Stack

- Next.js 15 App Router
- TypeScript
- Tailwind CSS
- shadcn-style Radix UI primitives
- Framer Motion
- Zustand with local persistence
- Next.js API routes
- OpenAI SDK
- JSON dataset

## Setup

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Environment Variables

Create `.env.local`:

```bash
OPENAI_API_KEY=your_openai_key
OPENAI_MODEL=gpt-4o-mini
```

If `OPENAI_API_KEY` is omitted, the app uses deterministic local fallback text so the dashboard remains fully usable for demos.

## Scripts

```bash
npm run dev
npm run build
npm run start
npm run generate:profiles
```

`npm run generate:profiles` regenerates `src/data/profiles.json` with 120 profiles.

## Architecture

```text
src/
├── app/              Next.js routes, layouts, and API routes
├── ai/               AI prompts and local fallback generators
├── components/       App shell, route guard, theme toggle, UI primitives
├── data/             Generated JSON profiles
├── features/         Auth, CRM, customers, and matching UI modules
├── lib/              Shared utilities
├── services/         Profile access and matchmaking algorithm
└── types/            Domain types
```

The app keeps demo persistence in `localStorage` through Zustand stores:

- `tdc-auth`: login session
- `tdc-crm`: notes, activity history, status overrides, and sent matches

## Matching Algorithm

The engine lives in `src/services/matchmaking.ts`.

For male clients, the score emphasizes:

- Age compatibility
- Female younger or similar age
- Income compatibility
- Height compatibility
- Children preference
- Religion compatibility
- Lifestyle and diet compatibility

For female clients, the score emphasizes:

- Career and income fit
- Family values
- Relocation compatibility
- Family type
- Children preference
- Education compatibility
- Lifestyle habits

Each match returns:

```json
{
  "score": 92,
  "label": "High Potential Match",
  "reasons": [
    "Similar family values",
    "Strong education match",
    "Compatible relocation preferences"
  ]
}
```

## AI Integration

API routes:

- `POST /api/ai/compatibility`
- `POST /api/ai/introduction`

Both routes call OpenAI when `OPENAI_API_KEY` exists. They catch provider failures and return local fallback text, which keeps the CRM resilient during demos and Vercel preview deployments.

## Deployment

1. Push the repository to GitHub.
2. Import it in Vercel.
3. Add `OPENAI_API_KEY` and optionally `OPENAI_MODEL`.
4. Deploy with the default Next.js settings.

## Verification

The project has been verified with:

```bash
npm run build
```

Note: npm currently reports vulnerabilities for the pinned `next@15.3.3` version. This version was pinned to satisfy the assignment target and to keep the local Windows build stable in this environment. For a real production launch, upgrade to the latest patched Next 15 release and rebuild in the deployment environment.
