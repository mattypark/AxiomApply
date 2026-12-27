# Axiom Pathways Verified Facts & Proof Knowledge Base

Last verified: 2026-12-26
Scope: `https://www.axiomapply.com` (student portal for Axiom Pathways Inc.)
Rule: Every fact below traces to a source file in this repository or the public 501(c)(3) record of Axiom Pathways Inc. Do not invent numbers, dates, or placement outcomes; missing proof is marked `[NEEDS PROOF]`.

---

## 1. Legal Entity & Identity

- **Legal name:** Axiom Pathways Inc. (`lib/org.ts`).
- **Nonprofit status & EIN:** 501(c)(3) nonprofit, federal EIN `42-2594799` (parent org `@id`: `https://www.axiompathways.org/#organization`; `ORG_EIN` in `lib/org.ts` defaults to `42-2594799` and can be overridden via `NEXT_PUBLIC_ORG_EIN`).
- **Candid transparency profile:** `https://app.candid.org/profile/16669951/axiom-pathways-inc-42-2594799` (`ORG_CANDID_URL` in `lib/org.ts`).
- **Canonical domains:**
  - Student application portal, internship feed, learn tracks, and articles: `https://www.axiomapply.com`.
  - Parent nonprofit website: `https://www.axiompathways.org` (`ORG_PARENT_URL` in `lib/org.ts`).
- **Operating location:** Based in Texas (`.env.example`, `EMAIL_LOCATION`).
- **Co-founders** (`lib/site-data.ts`, `app/contact/page.tsx`, `lib/careers.ts`):
  - **Matthew Park**, Co-founder: LinkedIn `https://www.linkedin.com/in/matthew-park-487889350/`, Instagram `https://www.instagram.com/matty.park/`, Email `matthew@axiompathways.org`.
  - **Frank Niu**, Co-founder: LinkedIn `https://www.linkedin.com/in/frank-niu-55054a290/`, Email `frank@axiompathways.org`.
- **Official channels** (`lib/site-data.ts`, `lib/org.ts`, `components/home/HomeFooter.tsx`):
  - Instagram: `@axiompathways` (`https://www.instagram.com/axiompathways/`)
  - LinkedIn: `Axiom Pathways` (`https://www.linkedin.com/company/axiom-pathways/`)
  - Community Discord: `https://discord.gg/umTRygVNVF`

---

## 2. Student Program Mechanics & Policies

- **Cost to students:** `$0` (free at every stage, including the internship feed, network application, and Learn tracks).
  - Sources: `lib/home-faq.ts`, `components/home/Bento.tsx`, `components/home/ApplyBlock.tsx`, `app/about/internships/page.tsx`, `app/about/learn/page.tsx`.
- **Target audience:** High school and early-college students.
  - Sources: `app/layout.tsx`, `lib/home-faq.ts`, `app/about/internships/page.tsx`.
- **Selection criteria:** Students are evaluated on what they have built and shipped (GitHub repos, deployed sites, apps, stores, events, channels), with no GPA cutoff, no transcript requirement, and no resume screen.
  - Sources: `lib/home-faq.ts`, `app/about/internships/page.tsx`, `lib/apply-sections.ts`.
- **Application format & duration:** One application covers the startup network, takes about 7 minutes, autosaves progress, and can be submitted with Google, GitHub (for interns), or without an account.
  - Sources: `components/home/Hero.tsx`, `components/home/Bento.tsx`, `components/home/ApplyBlock.tsx`, `app/onboarding/page.tsx`.
- **Human review & 14-day turnaround SLA:** Every student application is read by a person (one of the two co-founders, with no automated filters or keyword scans), and every applicant hears back within 14 days either way.
  - Sources: `lib/home-faq.ts`, `components/home/Hero.tsx`, `components/home/Bento.tsx`, `app/about/internships/page.tsx`.
- **Matching workflow:** Startups scope the specific role, weekly hours, remote/hybrid/in-person mode, compensation status, mentor, and week-one deliverable before seeing candidates. Axiom hand-matches 2 to 4 candidates per role and sends an intro email naming the startup, the role, and who the intern reports to.
  - Sources: `app/about/internships/page.tsx`, `lib/home-faq.ts`, `lib/apply-sections.ts`.
- **Three application paths** (`lib/apply-sides.ts`, `components/home/ApplyBlock.tsx`, `lib/apply-sections.ts`):
  - `intern`: rolling review, response within 14 days.
  - `startup`: reviewed by hand by Matthew Park, usually within a few days; approved startups browse intern profiles and request candidates.
  - `chapter`: reviewed within a week; school chapters are approved one at a time.
- **Minors and safety policy:**
  - Minimum account age is 13 (`app/privacy/page.tsx`, `app/terms/page.tsx`).
  - Students under 18 require parent or guardian permission and a signed agreement before starting any placement (`lib/home-faq.ts`, `app/about/internships/page.tsx`, `app/privacy/page.tsx`, `app/terms/page.tsx`, `lib/apply-sections.ts`).
  - Unpaid roles are permitted only when structured as real learning rather than free labor (`lib/home-faq.ts`, `lib/apply-sections.ts`).
  - Parents or guardians can email at any time to inspect or delete data held on a minor (`app/privacy/page.tsx`).

---

## 3. Internship Feed & Automated Ingestion

- **Open access:** Browsing `/internships` requires no account (`app/about/internships/page.tsx`, `middleware.ts`).
- **Refresh cadence:** Automated daily cron job via Vercel Cron at `13:00 UTC` (`0 13 * * *`) hitting `/api/cron/refresh` (`vercel.json`).
- **Ingestion adapters wired in code** (`lib/ingest/run.ts`, `types/database.ts`, `app/(intern)/internships/page.tsx`):
  - `simplify_github` (Simplify GitHub internship list)
  - `interndock_html` (Interndock)
  - `generic_json`
- **Filters supported** (`types/database.ts`, `app/(intern)/internships/page.tsx`):
  - Seasons: `summer`, `fall`, `winter`, `spring`.
  - Fields: `AI`, `Computer Science`, `Marketing`, `Finance`, `Design`, `Startups`.
  - Query parameter search: `/internships?q=<company-or-role>` and `/internships?season=<season>`.
- **Live listing count & fallback caveat:** `getInternshipCount()` (`lib/internship-count.ts`) reads the live count from Supabase `internships` and falls back to `12,597` (`FALLBACK = 12597`) when Supabase is unconfigured or unreachable. Never cite `12,597` as a static permanent total; qualify it as an approximate live feed count or query Supabase directly.

---

## 4. Partner Startup Network Roster

Source: `lib/site-data.ts` (8 partner startups listed; 4 carry Y Combinator batch tags: `YC S24`, `YC X25`, `YC P26`, `YC S26`):

| Startup | YC Batch | Listed Category / Status |
| --- | --- | --- |
| FinalDose | YC P26 | Biotech / Medicine, cohort opens summer |
| Stealth | YC S26 | Hardware, taking interns |
| Anvara | None listed | Sponsorships / Marketplace, taking interns |
| Tally | None listed | Consumer / Social, taking interns |
| Quarter Life Crisis | None listed | Brand / Lifestyle, taking interns |
| Topit AI | None listed | AI / Consumer, taking interns |
| TypeOS | YC X25 | AI / Productivity, taking interns |
| Corgi | YC S24 | Go-to-market, Series B, looking for GTM interns |

---

## 5. Learn Tracks & Articles

- **Learn tracks:** Free, self-paced, requires no account, and does not issue certificates (`app/about/learn/page.tsx`).
  - Database track keys (`app/(intern)/learn/page.tsx`): `ai` (AI), `cs` (Computer Science), `marketing` (Marketing), `finance` (Finance), `startups` (Startups).
  - Public explainer (`app/about/learn/page.tsx`) highlights AI, Engineering, Marketing, and Design and product.
- **Articles:** Published via Supabase `articles` table (revalidated every 300 seconds) covering landing internships, what startups look for, and building Axiom (`app/(intern)/articles/page.tsx`).

---

## 6. Volunteer Team Roles (`/careers`)

Source: `lib/careers.ts` (6 open volunteer roles in a student-run nonprofit; no salary bands):

| Slug | Title | Team | Commitment | Location |
| --- | --- | --- | --- | --- |
| `founding-engineer` | Founding Engineer | Engineering | Volunteer, 8-12 hrs/week | Remote |
| `chapter-lead` | Chapter Lead | Chapters | Volunteer, 4-6 hrs/week | Your school |
| `partnerships-lead` | Startup Partnerships Lead | Partnerships | Volunteer, 5-8 hrs/week | Remote |
| `curriculum-designer` | Curriculum Designer | Curriculum (AI & CS) | Volunteer, 4-6 hrs/week | Remote |
| `brand-content-lead` | Brand & Content Lead | Brand | Volunteer, 5-8 hrs/week | Remote |
| `operations` | Operations | Operations | Volunteer, 4-6 hrs/week | Remote |

- **Volunteer hiring process** (`lib/careers.ts`): (1) 30-minute call with a founder, no whiteboard; (2) two-week trial on real work; (3) join the team owning a surface.

---

## 7. Privacy, Security & Explicit Boundaries

- **Not an employer:** Axiom Pathways makes introductions only; it does not employ interns, set compensation or hours, or join employment agreements (`app/terms/page.tsx`).
- **No guaranteed outcomes:** Applying does not guarantee placement, and listings in the public feed are pulled automatically without endorsement (`app/terms/page.tsx`).
- **Data & tracking boundaries:** Does not sell user data, run advertising personalization, build ad profiles, record user sessions, or train AI models on user data (`app/privacy/page.tsx`, `app/cookies/page.tsx`, `components/analytics/GoogleTag.tsx`).
- **Subprocessors disclosed** (`app/privacy/page.tsx`): Supabase (database and auth), Vercel (hosting and analytics), PostHog (page analytics, no session recordings, excluded from HQ), Resend (email), Google (OAuth only when chosen; optional minor-safe GA4/Ad Grants tag remains off unless env vars are configured).
- **Deletion SLA:** Account and data deleted within 30 days of request (`app/privacy/page.tsx`).
- **HQ data protection:** `/hq/[code]` requires both `profiles.is_admin = true` + `ADMIN_EMAILS` allowlist AND a >= 32-char `HQ_CODE` verified with `timingSafeEqual`, plus `Cache-Control: private, no-store`, `Referrer-Policy: no-referrer`, and `X-Robots-Tag: noindex, nofollow` (`lib/hq-gate.ts`, `next.config.ts`), and is excluded from `SiteAnalytics.tsx`.

---

## 8. Proof Gaps (`[NEEDS PROOF]` - Do Not Fabricate)

The following metrics are not present in the codebase and must be supplied by the founders before being used in marketing copy, articles, or comparison pages:

1. `[NEEDS PROOF]` Total number of student placements completed through the Axiom Pathways network to date.
2. `[NEEDS PROOF]` Number of active high school / college chapters and total chapter members.
3. `[NEEDS PROOF]` Measured median application response time across recent cohorts (repo only states the 14-day SLA and an Operations goal of < 5 days).
4. `[NEEDS PROOF]` Named or anonymized student placement case studies (what the student shipped in week one and the outcome).
5. `[NEEDS PROOF]` Live Supabase row count snapshot for published `articles` and `learn_modules` in production.
