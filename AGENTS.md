# Axiom Pathways (`www.axiomapply.com`)

Student application portal, daily internship feed, skills tracks, and articles for **Axiom Pathways Inc.** — a 501(c)(3) nonprofit (EIN `42-2594799`, parent org `https://www.axiompathways.org`) placing high school and early-college students into real startup internships at $0 cost.

Stack: Next.js 15 (App Router) · React 19 · TypeScript (strict) · Tailwind CSS v4 · Supabase (`@supabase/ssr`, `@supabase/supabase-js`) · Resend · PostHog · Vercel.

## Commands

- Install: `npm install`
- Dev server (port 3005): `npm run dev`
- Production build: `npm run build`
- Production start (port 3005): `npm run start`
- Unit tests: `npm test` (`node --disable-warning=MODULE_TYPELESS_PACKAGE_JSON --test tests/*.test.ts`)
- Type-check: `npx tsc --noEmit`

All public surfaces must build and render cleanly when Supabase and Resend env vars are unset (`hasSupabaseEnv` in `lib/supabase/env.ts`).

## Repository Map

- `app/` — Next.js App Router pages, route handlers, `robots.ts`, `sitemap.ts`, `llms.txt/route.ts`.
  - Public: `/`, `/apply`, `/internships`, `/learn`, `/learn/[slug]`, `/articles`, `/articles/[slug]`, `/careers`, `/careers/[slug]`, `/about/internships`, `/about/learn`, `/contact`, `/social`, `/privacy`, `/terms`, `/cookies`.
  - Private / gated: `/admin/*`, `/api/*`, `/auth/*`, `/hq/[code]/*`, `/preview/*`, `/account`, `/signup`, `/chapter/*`, `/startup/*`, `/classic`, `/home`.
- `components/` — UI components (`home/`, `apply/`, `careers/`, `analytics/GoogleTag.tsx`, `seo/JsonLd.tsx`, etc.).
- `lib/` — Data modules, server actions, Supabase clients, ingestion adapters, SEO helpers (`lib/seo/jsonld.ts`, `lib/home-faq.ts`, `lib/site-data.ts`, `lib/careers.ts`, `lib/org.ts`).
- `types/database.ts` — Hand-maintained Supabase row types.
- `seo/` — Verified proof store (`seo/kb/facts.md`) and prioritized SEO/AEO/Ad Grants roadmap (`seo/roast-roadmap.md`).
- `tests/` — Node built-in test runner specs (`*.test.ts`).

## Coding Conventions

- TypeScript strict mode (`tsconfig.json`); use the `@/*` path alias.
- Pretty, readable code — never minified. Write comments that explain *why*, not what changed.
- Keep shared content arrays (such as `lib/home-faq.ts`, `lib/apply-sides.ts`, `lib/careers.ts`, `lib/site-data.ts`) in server-safe pure modules, never inside `"use client"` components, so Server Components and JSON-LD builders can import them directly.
- Use stateless `createClient(supabaseUrl, supabaseAnonKey, { auth: { persistSession: false } })` for cacheable public route handlers (e.g., `app/llms.txt/route.ts`); `getServerSupabase()` calls `cookies()` and forces dynamic rendering.
- Any nested `overflow-y-auto` scroll container must include `data-lenis-prevent` because Lenis intercepts document wheel events.
- Keep `app/llms.txt/route.ts` output <= 9,500 chars (< 5,000 tokens), with exactly one `# ` H1, a `> ` blockquote, absolute `https://www.axiomapply.com/...` URLs, an `## Optional` section, and zero marketing hyperbole (`best`, `leading`, `world-class`, `top-rated`, `number one`, `award-winning`).

## Critical Rules

1. **Never leak `/hq` or `HQ_CODE`:**
   - `/hq/[code]` contains minors' personal application details and is protected by admin auth + `HQ_CODE` (`lib/hq-gate.ts`).
   - Never link `/hq` in navigation, sitemaps, `llms.txt`, or error messages; never commit or log `HQ_CODE`.
   - Always preserve `Cache-Control: private, no-store`, `Referrer-Policy: no-referrer`, and `X-Robots-Tag: noindex, nofollow` on `/hq/:path*` in `next.config.ts`, and keep `/hq` guarded out of `SiteAnalytics.tsx` (Vercel Analytics, PostHog, and `GoogleTag`).
   - Keep `X-Robots-Tag: noindex, nofollow` on all private route prefixes (`/admin`, `/api`, `/auth`, `/hq`, `/preview`, `/account`, `/signup`, `/chapter`, `/startup`, `/classic`).

2. **Canonical `https://www.axiomapply.com` everywhere:**
   - Always use `https://www.axiomapply.com` in `metadataBase`, canonical links, Open Graph URLs, `sitemap.ts`, `robots.ts`, `llms.txt/route.ts`, and JSON-LD.
   - Never hardcode bare apex `https://axiomapply.com` or `http://localhost:3005` in SEO metadata.
   - Link the Organization/NGO entity `@id` to the parent nonprofit `https://www.axiompathways.org/#organization` (`legalName: "Axiom Pathways Inc."`, `taxID: "42-2594799"`).

3. **Safe JSON-LD escaping:**
   - Always emit JSON-LD via `<JsonLd data={...} />` (`components/seo/JsonLd.tsx`) backed by `serializeJsonLd()` and builders in `lib/seo/jsonld.ts` (`buildRootGraphJsonLd`, `buildFaqJsonLd`, `buildArticleJsonLd`, `buildLearningResourceJsonLd`, `buildBreadcrumbJsonLd`), which escape `<`, `>`, `&`, `\u2028`, and `\u2029`.
   - Never pass raw `JSON.stringify(...)` into `dangerouslySetInnerHTML`, especially for Supabase-backed `/articles/[slug]` and `/learn/[slug]` pages.
   - Do not emit `JobPosting` schema on `/careers/[slug]` for unpaid volunteer roles lacking real `datePosted`/`validThrough` fields; use `BreadcrumbList` only.

4. **Frozen application wire contract:**
   - Never rename field IDs or option strings in `lib/apply-contract.ts` — the Google Apps Script webhook and authoritative Sheet depend on them.

5. **Truthfulness and verification:**
   - Never invent stats, dates, placement counts, or testimonials. Only cite facts verified in `seo/kb/facts.md` or live Supabase queries.
   - Never commit `.env.local` or secrets, and never commit or push without explicit sign-off.
