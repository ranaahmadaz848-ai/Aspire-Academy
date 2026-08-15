# AspireAcademy — From Dreams to Degrees

Student admission-guidance platform for Pakistan. Built with **Next.js 15**
(App Router) + **Tailwind CSS v4** + **Supabase** (Postgres database + auth,
free tier).

## What's included so far

- Homepage: header, hero, stats, feature cards, "how it works" path
- Signup / Login pages wired to real Supabase authentication
- Working Merit Calculator (client-side, editable formulas)
- Full database schema (`supabase/schema.sql`) — profiles, universities,
  programs, scholarships, saved items, merit records, applications, deadlines
- Brand: Poppins font, Deep Navy / Blue / Sky Blue palette

## What still needs building (next phases)

University Finder + detail pages, Scholarship Finder, AI Counselor
(needs OpenAI API key), Exam & Entry Test Hub, Application Tracker UI,
Student Dashboard, Blog/Guides, Admin Panel, Safepay payments. The database
schema already has tables ready for most of these — the UI/API routes come next.

---

## 1. Set up Supabase (free)

1. Go to https://supabase.com → **New project** (free tier: 500MB DB, 50k
   monthly active users, no credit card required).
2. Once created, open **SQL Editor** → paste the contents of
   `supabase/schema.sql` → **Run**. This creates every table with row-level
   security already configured.
3. Go to **Settings → API** and copy:
   - `Project URL`
   - `anon public` key

## 2. Configure environment variables

```bash
cp .env.local.example .env.local
```

Paste your Supabase URL and anon key into `.env.local`.

## 3. Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000

## 4. Deploy to Vercel (free)

1. Push this project to a GitHub repo.
2. Go to https://vercel.com → **Add New Project** → import the repo.
3. In **Environment Variables**, add the same two Supabase values.
4. Deploy. You'll get a free `yourproject.vercel.app` URL instantly.
5. When you're ready to buy a domain, attach it under
   **Project Settings → Domains** — no migration needed.

## Adding AI Counselor & payments later

- **AI Counselor**: add `OPENAI_API_KEY` to environment variables and build
  an API route at `src/app/api/counselor/route.ts` that calls the OpenAI
  Chat Completions API. Billed per request — no free tier.
- **Safepay**: needs a registered business + live domain before it can be
  activated; integrate via their API once available.
