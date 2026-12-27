# AxiomApply SEO, AEO & Google Ad Grants Roadmap

Last updated: 2026-12-26
Canonical site: `https://www.axiomapply.com`
Parent 501(c)(3): Axiom Pathways Inc. (`https://www.axiompathways.org`, EIN `42-2594799`)
Audit sources: `technical-onpage-audit.md`, `aeo-schema-plan.md`, `content-distribution-roadmap.md`, `ad-grants-strategy.md`.

---

## 1. Completed in Branch `feat/seo-aeo-optimization`

- **Canonical host & crawl hygiene:** Standardized `https://www.axiomapply.com` across SEO metadata, `sitemap.ts`, `robots.ts` (explicit AI crawler allow rules), and `X-Robots-Tag: noindex, nofollow` defense-in-depth headers on private routes.
- **AEO discovery (`/llms.txt`):** Added ISR-cached `app/llms.txt/route.ts` using a stateless Supabase anon client (`persistSession: false`), canonical URLs, `MAX_CHARS = 9500`, zero hyperbole words, and `## Optional` section.
- **Structured data (`lib/seo/jsonld.ts`, `components/seo/JsonLd.tsx`):** Added XSS-safe JSON-LD builders for root `@graph` (`Organization`/`NGO` anchored to `https://www.axiompathways.org/#organization` + `WebSite` with `/internships?q={search_term_string}` `SearchAction`), `FAQPage`, `Article`, `LearningResource`, and `BreadcrumbList` (deliberately no `JobPosting` on unpaid `/careers/[slug]` volunteer roles).
- **Shared FAQ & nonprofit transparency:** Extracted 8 unslopped GEO FAQs to `lib/home-faq.ts`; updated `lib/org.ts` with `Axiom Pathways Inc.`, default EIN `42-2594799`, `ORG_PARENT_URL`, and `ORG_CANDID_URL`; expanded `HomeFooter.tsx` with 501(c)(3)/EIN line, core internal routes, parent org link, and Candid link.
- **Minor-safe analytics scaffolding:** Added `components/analytics/GoogleTag.tsx` (renders `null` with zero script overhead until env vars are configured; enforces Consent Mode v2 `ad_personalization: 'denied'`, `ad_user_data: 'denied'`, and disabled Google Signals when enabled; mounted after `/hq` guard in `SiteAnalytics.tsx`).
- **Agent & proof docs:** Added `AGENTS.md` (< 150 lines) and `seo/kb/facts.md`.

---

## 2. P0 Immediate Blockers (Human / Ops / Content — Do Before Ad Grants Domain Request)

1. **Google Ads Client Verification (Hard deadline: Jan 25, 2027):** Re-submit valid government photo ID for an authorized adult representative + IRS 501(c)(3) letter for Axiom Pathways Inc. (`42-2594799`) on `AW-18376855325` until status shows *Verified*.
2. **Ad Grants Account Cleanup:** Pause low-CTR single-word keywords (`ai`, `chatbot`, `chat`), disable all 20 Auto-Apply rules (especially Display Expansion), pause PMax campaigns, restrict geo-targeting to US + English (Presence only), and demote broken page-load conversions (`Subscribe (Page load article)`, `About Us`) so CTR recovers above the mandatory 5.0% floor.
3. **Populate `/articles` (Publish >= 5 original 800+ word posts):** Replace the live `"First posts are on the way"` empty state before submitting `grants_v`, scoped strictly to startup internships (keep general AI-literacy articles on `axiompathways.org` to avoid cross-domain cannibalization).
4. **Bidirectional Domain Verification:** Add visible links from `https://www.axiompathways.org` (Webflow header/footer + new `/startup-internships` program hub) pointing to `https://www.axiomapply.com`, matching the footer link back from `www.axiomapply.com`.
5. **Privacy & Cookie Policy Update Before Enabling `GoogleTag`:** Update `/privacy`, `/cookies`, and `CookieBanner.tsx` to disclose non-personalized GA4/Ad Grants conversion measurement before setting `NEXT_PUBLIC_GA_MEASUREMENT_ID` or `NEXT_PUBLIC_GOOGLE_ADS_ID` in Vercel.
6. **Submit `grants_v` Additional Website Domain Request:** Request `https://www.axiomapply.com` as an **additional** domain (keeping `www.axiompathways.org` active). Never point Google Ads Final URLs to `axiomapply.com` before written approval.

---

## 3. P1 30-Day Blitz SEO Sprint (Target: `/internships` + `/apply`)

- **Locked money-page target:** `/internships` for `startup internships for high school students`, `free startup internships for students`, and `startup internships for college freshmen`, funneling directly into `/apply`.
- **Days 1-7:** Deploy Next.js rebuild, verify canonical `www` redirects and Search Console XML sitemap submission, and concentrate internal links from both `axiomapply.com` and `axiompathways.org` onto `/internships` and `/apply`.
- **Days 8-14:** Submit to Wave 1 student/youth opportunity directories (StandOutSearch, youth HS hubs) and Wave 2 software/platform directories (AlternativeTo, SaaSHub, G2); ask the 8 partner startups in `lib/site-data.ts` for a 1-line link on their careers/blog pages.
- **Days 15-21:** Run compliant plain-name Reddit participation on `r/ApplyingToCollege`, `r/highschool`, `r/csMajors`, and `r/internships` (max 1-2 helpful replies/day, zero spam); send editorial outreach to ranking "free high school internships" guides.
- **Days 22-30:** Launch the free daily internship feed + nonprofit model on Product Hunt, Peerlist, and Show HN; audit 28-day GSC query data and AI citation presence (ChatGPT, Perplexity, Gemini).

---

## 4. P2 Comparison (`/vs/*`) & Micro-Persona (`/best/*`) Expansion

Build only after verifying live competitor pricing on publication day and storing evidence in `seo/competitors/[slug].md` (each page must list >= 3 honest scenarios where the competitor wins):

1. **P1 Comparison:** `/vs/ladder-internships` ($0 nonprofit vs. $3,190-$5,950 tuition).
2. **P2 Comparison:** `/vs/handshake` (high school & early-stage startup builders vs. university corporate recruiting).
3. **P3 Comparison:** `/vs/linkedin` (7-minute application, no ATS, 14-day human reply vs. Easy Apply volume/ghosting).
4. **P4 Comparison:** `/vs/simplify` (complementary framing: free open feed + hand-matched founder intros vs. ATS autofill).
5. **P5 Comparison:** `/vs/cold-emailing-startups` (pre-scoped week-one deliverables vs. cold outreach silence rate).
6. **Micro-persona listicles (`/best/*`):**
   - `/best/free-startup-internships-for-high-school-students`
   - `/best/remote-startup-internships-for-college-freshmen`
   - `/best/coding-and-ai-internships-without-gpa-requirements`
   - `/best/ways-for-early-stage-startups-to-hire-student-interns`
   - `/best/free-internship-trackers-for-students`

---

## 5. P3 Founder Proof Collection (`seo/kb/facts.md` Gaps)

Collect verified numbers from founders before publishing claims in articles or `/vs/` pages:
- Total completed student placements to date (`[NEEDS PROOF]`)
- Active school chapter count and chapter member count (`[NEEDS PROOF]`)
- Measured median application response time across recent cohorts (`[NEEDS PROOF]`)
- 3 to 5 concrete student week-one shipped-work placement stories (`[NEEDS PROOF]`)
