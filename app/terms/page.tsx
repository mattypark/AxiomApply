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

const TERMS_TITLE = "Terms of Service";
const TERMS_DESCRIPTION =
  "Terms of Service for using axiomapply.com: eligibility for students 13+, parent sign-off for minors, how founder introductions work, and platform rules.";

export const metadata: Metadata = {
  title: TERMS_TITLE,
  description: TERMS_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/terms") },
  openGraph: {
    title: `${TERMS_TITLE} | Axiom`,
    description: TERMS_DESCRIPTION,
    url: canonicalUrl("/terms"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${TERMS_TITLE} | Axiom`,
    description: TERMS_DESCRIPTION,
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
    id: "the-agreement",
    heading: "The agreement",
    body: [
      "Using axiomapply.com — operated by Axiom Pathways Inc. (a 501(c)(3) tax-exempt nonprofit, EIN 42-2594799, parent site axiompathways.org) — means you agree to these terms. If you do not agree, do not use the site. Everything here applies to interns and to startups.",
    ],
  },
  {
    id: "who-can-use-axiom",
    heading: "Who can use Axiom",
    body: [
      "You must be at least 13 to create an account. If you are under 18, you need a parent or guardian's permission to use Axiom and to accept any position we introduce you to.",
      "One account per person. Give us accurate information — an application built on things that are not true wastes a startup's time and yours.",
    ],
  },
  {
    id: "your-account",
    heading: "Your account",
    body: [
      "You are responsible for your account and for keeping your password private. Tell us if you think someone else has access to it.",
      "You can delete your account at any time. We can suspend or close an account that breaks these terms.",
    ],
  },
  {
    id: "what-axiom-does",
    heading: "What Axiom does",
    body: [
      "We list internship opportunities, teach a free prep curriculum, and introduce students to startups in our network at zero cost to students.",
      "We are an introduction, not an employer. Axiom Pathways Inc. does not employ you, does not set your pay, hours, or duties, and is not a party to any agreement you sign with a startup. That relationship is between you and them.",
    ],
  },
  {
    id: "what-we-do-not-promise",
    heading: "What we do not promise",
    body: [
      "Applying does not guarantee a placement. Being placed does not guarantee the role works out. We select on effort and obsession rather than credentials, and we still cannot promise an outcome.",
      "The internship feed is pulled automatically from public sources and refreshed daily. Listings can be stale, closed, or wrong. Always confirm details on the employer's own posting before applying.",
      "We do not screen or endorse the startups in the feed. Do your own diligence before accepting anything, and never pay to get a job.",
    ],
  },
  {
    id: "rules",
    heading: "Rules",
    body: ["Do not:"],
    list: [
      "Misrepresent who you are, what you have built, or who you work for.",
      "Apply on someone else's behalf, or create accounts for other people.",
      "Scrape, resell, or republish the internship feed.",
      "Attempt to access accounts, data, or admin functions that are not yours.",
      "Upload anything unlawful, malicious, or that you do not have the right to share.",
      "Use Axiom to recruit for anything that is not a genuine opportunity.",
    ],
  },
  {
    id: "startups",
    heading: "Startups",
    body: [
      "Startup accounts are reviewed by hand before they get access. We can decline or revoke access for any reason.",
      "If you are approved, you may use candidate information only to evaluate that candidate for the role they applied to. Do not resell it, add it to a mailing list, or pass it on. Roles you post must be real, and you must follow the employment and labor laws that apply to you — including the ones covering minors.",
    ],
  },
  {
    id: "your-content",
    heading: "Your content",
    body: [
      "What you submit stays yours. You give us permission to store it and to show the relevant parts to startups you apply to, so we can run the matching process. Nothing more.",
    ],
  },
  {
    id: "liability",
    heading: "Liability",
    body: [
      "The site is provided as-is. To the extent the law allows, Axiom Pathways Inc. is not liable for indirect or consequential damages, or for anything that happens between you and a startup.",
      "Nothing here limits liability that cannot legally be limited.",
    ],
  },
  {
    id: "changes-and-contact",
    heading: "Changes and contact",
    body: [
      "We may update these terms. Material changes get a new date at the top and an email to account holders. Continuing to use the site after a change means you accept it.",
    ],
  },
];

export default function TermsPage() {
  const ein = einLine() || (ORG_EIN ? `EIN ${ORG_EIN}` : "EIN 42-2594799");

  return (
    <div className="ms bg-white">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Terms of Service", path: "/terms" },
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
            Terms of Service
          </h1>
          <p className="mt-5 max-w-[48ch] text-[17px] leading-relaxed text-ms-body sm:text-[20px]">
            The rules for using Axiom Pathways. Short, in plain words, and worth
            reading before you apply.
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
                      href="/cookies"
                      className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                    >
                      Cookie Policy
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
