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

const COOKIES_TITLE = "Cookie Policy";
const COOKIES_DESCRIPTION =
  "Cookie Policy for axiomapply.com: essential Supabase auth cookies, optional analytics and non-personalized conversion measurement, and how to manage it.";

export const metadata: Metadata = {
  title: COOKIES_TITLE,
  description: COOKIES_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/cookies") },
  openGraph: {
    title: `${COOKIES_TITLE} | Axiom`,
    description: COOKIES_DESCRIPTION,
    url: canonicalUrl("/cookies"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${COOKIES_TITLE} | Axiom`,
    description: COOKIES_DESCRIPTION,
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
    id: "what-a-cookie-actually-is",
    heading: "What a cookie actually is",
    body: [
      "A cookie is a small text file a website stores in your browser. It usually holds a short ID, not your personal information. Its job is to let axiomapply.com — operated by Axiom Pathways Inc. (a 501(c)(3) tax-exempt nonprofit, EIN 42-2594799, parent site axiompathways.org) — recognize your browser on the next page load so you stay signed in.",
      "Some cookies are essential to the site working. Others are optional. Below is every category we use and what it does.",
    ],
  },
  {
    id: "essential-always-on",
    heading: "Essential — always on",
    body: [
      "These make the site function. They cannot be switched off, because without them you could not sign in or stay signed in.",
    ],
    list: [
      "Session cookies (set by Supabase, our auth provider) — keep you signed in as you move between pages. Cleared when you sign out.",
      "Security cookies — protect sign-in and forms against request forgery.",
      "Your cookie choice itself — so we stop asking once you have answered.",
    ],
  },
  {
    id: "analytics-optional",
    heading: "Analytics & nonprofit conversion measurement — optional",
    body: [
      "We use Vercel Analytics and PostHog to count page views and see which pages get used. Neither builds an advertising profile of you, and we never record your screen.",
      "Until you choose Accept all, PostHog keeps its visitor ID in memory only and forgets it when you close the tab. Accept all lets it remember your browser in local storage so a return visit is not counted as a new person.",
      "When enabled, this site may also use optional, non-personalized Google Analytics and Google Ads conversion measurement (for our Google Ad Grants nonprofit search campaigns) strictly to measure whether our free educational search ads lead to completed applications. Ad personalization, Google Signals, and cross-site remarketing are permanently disabled for students and minors.",
    ],
  },
  {
    id: "what-we-do-not-use",
    heading: "What we do not use",
    body: [
      "No personalized advertising cookies, no remarketing audiences, no cross-site behavioral profiling, and no selling or sharing your browsing history to advertisers.",
      "This matters more than usual here: most of the people using Axiom are minors. Several state privacy laws restrict targeted advertising to known minors, and we permanently disable ad personalization across every tool we use.",
    ],
  },
  {
    id: "your-choices",
    heading: "Your choices",
    body: [
      "The banner on your first visit lets you pick Accept all or Essential only. Your choice is stored locally, and we do not ask again unless you clear your browser data.",
      "You can also clear or block cookies in your browser settings at any time. Blocking essential cookies means sign-in will stop working — everything you can browse without an account will still work fine.",
    ],
  },
  {
    id: "changes-and-contact",
    heading: "Changes and contact",
    body: [
      "If we add anything that sets a new cookie, this page gets updated and the date at the top changes.",
    ],
  },
];

export default function CookiePolicyPage() {
  const ein = einLine() || (ORG_EIN ? `EIN ${ORG_EIN}` : "EIN 42-2594799");

  return (
    <div className="ms bg-white">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Cookie Policy", path: "/cookies" },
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
            Cookie Policy
          </h1>
          <p className="mt-5 max-w-[48ch] text-[17px] leading-relaxed text-ms-body sm:text-[20px]">
            Every cookie this site sets, what it does, and which ones you can
            turn off. Short, because there aren&apos;t many.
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
                {section.id === "changes-and-contact" ? (
                  <p className="text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
                    Also see our{" "}
                    <Link
                      href="/privacy"
                      className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                    >
                      Privacy Policy
                    </Link>{" "}
                    and{" "}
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
