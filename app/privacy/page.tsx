import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeFooter } from "@/components/home/HomeFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  einLine,
  ORG_CANDID_URL,
  ORG_EIN,
  ORG_LEGAL_NAME,
  ORG_PARENT_URL,
} from "@/lib/org";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/site-url";

const PRIVACY_TITLE = "Privacy Policy";
const PRIVACY_DESCRIPTION =
  "Plain-language Privacy Policy for Axiom Pathways (axiomapply.com): what student and startup data we collect, how we protect minors, and how to delete it.";

export const metadata: Metadata = {
  title: PRIVACY_TITLE,
  description: PRIVACY_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/privacy") },
  openGraph: {
    title: `${PRIVACY_TITLE} | Axiom`,
    description: PRIVACY_DESCRIPTION,
    url: canonicalUrl("/privacy"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${PRIVACY_TITLE} | Axiom`,
    description: PRIVACY_DESCRIPTION,
  },
};

const CONTACT = ["matthew@axiompathways.org", "frank@axiompathways.org"] as const;

type Section = {
  id: string;
  heading: string;
  body: string[];
  list?: string[];
};

const SECTIONS: Section[] = [
  {
    id: "who-we-are",
    heading: "Who we are",
    body: [
      "Axiom Pathways Inc. (a 501(c)(3) tax-exempt nonprofit, EIN 42-2594799, parent site axiompathways.org) connects high school and early-college students with internships at early-stage startups. This policy covers axiomapply.com and everything you do while browsing or signed in to it.",
      "Plain version: we collect what we need to match you with a startup, and nothing we do not need. We never sell your data.",
    ],
  },
  {
    id: "what-we-collect",
    heading: "What we collect",
    body: ["When you create an account and use the site, we store:"],
    list: [
      "Account: your email address, and your name if you sign in with Google.",
      "Profile: school, grade, the seasons and fields you are interested in, a short description of what you are looking for, and any GitHub, LinkedIn, or social links you choose to add. Every one of these is optional except your email.",
      "Activity: which internships you save, and which Learn modules you open.",
      "Applications: whatever you submit through the application form, including your responses and any files you attach.",
      "Startup accounts: company name, contact details, and what kind of intern you are looking for.",
      "Technical & optional analytics: standard server logs, privacy-friendly page analytics, and — when enabled — optional, non-personalized Google Analytics / Google Ads (Google Ad Grants) conversion measurement with ad personalization disabled for students and minors.",
    ],
  },
  {
    id: "why-we-collect-it",
    heading: "Why we collect it",
    body: [
      "To run your account and keep you signed in. To show you internships that match what you told us you want. To review your application and introduce you to startups in the network. To email you about your application and about Axiom.",
      "We do not use your data to train models, we do not build advertising profiles, and we do not run personalized ads or cross-site remarketing.",
    ],
  },
  {
    id: "who-we-share-it-with",
    heading: "Who we share it with",
    body: [
      "We share data with the services that run the product, and with startups when you apply. Nobody else.",
    ],
    list: [
      "Supabase — database and authentication.",
      "Vercel — hosting and aggregate page analytics.",
      "PostHog — privacy-focused page analytics: which pages are visited, for how long, and which site sent the visitor. No session recordings, and nothing from the HQ admin area.",
      "Google (optional non-personalized measurement) — if you choose to sign in with Google, or when optional Google Analytics / Google Ads conversion measurement is enabled to measure whether our nonprofit's free educational search ads lead to completed applications. Ad personalization, Google Signals, and cross-site remarketing are permanently disabled for students and minors.",
      "Resend — sending email.",
      "Startups in the network — when you apply or ask to be matched, we share the relevant parts of your application with the startups being considered. We do not hand your profile to a startup you have not applied to.",
    ],
  },
  {
    id: "if-you-are-under-18",
    heading: "If you are under 18",
    body: [
      "Axiom Pathways Inc. is built for high school and early-college students, so most of the people using it are minors. We take that seriously.",
      "You must be at least 13 to create an account. We do not knowingly collect information from anyone under 13. If we learn we have, we delete it.",
      "If you are under 18, talk to a parent or guardian before applying, and before accepting any position. A parent or guardian can email us at any time to see what we hold about you or to have it deleted.",
    ],
  },
  {
    id: "email",
    heading: "Email",
    body: [
      "If you have an account, we will email you about your application status and occasional updates about Axiom. Every non-essential email has an unsubscribe link, and unsubscribing never affects your application.",
      "Account and security emails — sign-in, password, application decisions — are part of the service and are not marketing.",
    ],
  },
  {
    id: "your-choices",
    heading: "Your choices",
    body: ["You control your data. You can:"],
    list: [
      "Edit or clear most of your profile yourself from the Account page.",
      "Manage optional analytics and conversion measurement cookies via our cookie banner or your browser settings.",
      "Ask us for a copy of everything we hold about you.",
      "Ask us to delete your account and your data.",
      "Unsubscribe from non-essential email.",
    ],
  },
  {
    id: "how-long-we-keep-it",
    heading: "How long we keep it",
    body: [
      "We keep your account data while your account is open. If you ask us to delete it, we remove it within 30 days, except where we are legally required to keep a record.",
      "Applications are kept so we can match you across future seasons rather than making you start over. Ask us and we will delete them.",
    ],
  },
  {
    id: "security",
    heading: "Security",
    body: [
      "Data is encrypted in transit and at rest, and access to the database is limited to the people who run Axiom. No system is perfect. If a breach affects you, we will tell you.",
    ],
  },
  {
    id: "changes",
    heading: "Changes",
    body: [
      "If we change this policy in a way that matters, we will update the date at the top and email account holders. Continuing to use the site after a change means you accept it.",
    ],
  },
];

export default function PrivacyPage() {
  const ein = einLine() || (ORG_EIN ? `EIN ${ORG_EIN}` : "EIN 42-2594799");

  return (
    <div className="ms bg-white">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ])}
      />
      <div className="ms-ground">
        <header className="mx-auto flex h-16 w-full max-w-[90rem] items-center justify-between px-5 sm:h-20 sm:px-[6.5%]">
          <Link href="/" className="flex items-center gap-2" aria-label="Axiom home">
            <Image
              src="/axiom-mark-256.png"
              alt=""
              width={256}
              height={256}
              className="h-8 w-8 object-contain"
            />
            <span className="text-[22px] font-semibold tracking-[-0.04em] text-ms-ink">
              axiom
            </span>
          </Link>
          <Link href="/apply" className="ms-pill h-11 px-6 text-[15px]">
            Apply
          </Link>
        </header>

        <div className="mx-auto w-full max-w-[90rem] px-5 pt-10 pb-14 sm:px-[6.5%] sm:pt-16 sm:pb-20">
          <p className="text-[14px] font-medium text-ms-body sm:text-[16px]">
            {ORG_LEGAL_NAME} · 501(c)(3) Nonprofit · {ein} · Last updated
            December 26, 2026
          </p>
          <h1 className="ms-display mt-3 text-[clamp(2.6rem,8vw,6rem)] text-ms-ink">
            Privacy Policy
          </h1>
          <p className="mt-5 max-w-[48ch] text-[17px] leading-relaxed text-ms-body sm:text-[20px]">
            What we collect, why we collect it, who sees it, and how to get it
            deleted. Written to be read, not to be skipped.
          </p>
        </div>
      </div>

      <main className="mx-auto grid w-full max-w-[90rem] gap-10 px-5 py-12 sm:px-[6.5%] sm:py-20 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <nav aria-label="Contents" className="hidden lg:block">
          <div className="sticky top-10">
            <p className="text-[13px] font-medium text-ms-muted">Contents</p>
            <ol className="mt-4 flex flex-col gap-2.5 text-[15px]">
              {SECTIONS.map((section, i) => (
                <li key={section.id}>
                  <a
                    href={`#${section.id}`}
                    className="flex gap-3 text-ms-body transition-colors hover:text-ms-ink"
                  >
                    <span className="w-5 shrink-0 text-ms-green tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {section.heading}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0">
          {SECTIONS.map((section, i) => (
            <section
              key={section.id}
              id={section.id}
              className="scroll-mt-10 border-t border-ms-ink/10 py-8 first:border-t-0 first:pt-0 sm:py-10"
            >
              <p className="text-[13px] font-medium text-ms-green tabular-nums">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
                {section.heading}
              </h2>
              <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5">
                {section.body.map((paragraph) => (
                  <p
                    key={paragraph.slice(0, 40)}
                    className="text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]"
                  >
                    {paragraph}
                  </p>
                ))}
                {section.list ? (
                  <ul className="flex flex-col gap-2.5">
                    {section.list.map((item) => (
                      <li
                        key={item.slice(0, 40)}
                        className="relative pl-6 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]"
                      >
                        <span
                          aria-hidden="true"
                          className="absolute top-[0.8em] left-0 h-1.5 w-1.5 rounded-full bg-ms-green"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                ) : null}
                {section.id === "your-choices" ? (
                  <p className="text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
                    For full details on essential and optional cookies,{" "}
                    <Link
                      href="/cookies"
                      className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                    >
                      see our Cookie Policy
                    </Link>{" "}
                    or read our{" "}
                    <Link
                      href="/terms"
                      className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                    >
                      Terms of Service
                    </Link>
                    .
                  </p>
                ) : null}
              </div>
            </section>
          ))}

          <aside className="mt-4 rounded-[28px] bg-ms-sky-soft p-6 sm:mt-8 sm:p-8">
            <p className="text-[20px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[24px]">
              Questions about this?
            </p>
            <p className="mt-2 text-[15.5px] leading-relaxed text-ms-body sm:text-[17px]">
              Email us and a person answers:{" "}
              {CONTACT.map((email, i) => (
                <span key={email}>
                  {i > 0 ? " or " : ""}
                  <a
                    href={`mailto:${email}`}
                    className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                  >
                    {email}
                  </a>
                </span>
              ))}
              . Or visit our{" "}
              <Link
                href="/contact"
                className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
              >
                Contact page
              </Link>
              .
            </p>
            <p className="mt-5 text-[13px] text-ms-muted">
              {ORG_LEGAL_NAME} · 501(c)(3) tax-exempt nonprofit · {ein} ·{" "}
              <a
                href={ORG_PARENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-ms-ink"
              >
                axiompathways.org
              </a>{" "}
              ·{" "}
              <a
                href={ORG_CANDID_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-ms-ink"
              >
                Candid Transparency
              </a>
            </p>
          </aside>
        </div>
      </main>

      <HomeFooter />
    </div>
  );
}
