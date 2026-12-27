import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HomeFooter } from "@/components/home/HomeFooter";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  einLine,
  ORG_CANDID_URL,
  ORG_LEGAL_NAME,
  ORG_PARENT_URL,
} from "@/lib/org";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/site-url";

const PAGE_TITLE = "About Axiom Internship Prep Tracks";
const PAGE_DESCRIPTION =
  "Why Axiom Pathways pairs free AI, engineering, marketing, and product prep tracks with our startup internship network, and how shipped work gets hired.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/about/learn") },
  openGraph: {
    title: `${PAGE_TITLE} | Axiom`,
    description: PAGE_DESCRIPTION,
    url: canonicalUrl("/about/learn"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | Axiom`,
    description: PAGE_DESCRIPTION,
  },
};

const TOC = [
  { id: "why-this-exists", label: "Why this exists" },
  { id: "what-it-covers", label: "What it covers" },
  { id: "how-to-use-it", label: "How to use it" },
  { id: "how-it-connects-to-applying", label: "How it connects to applying" },
] as const;

const TRACK_ROWS = [
  {
    track: "AI",
    focus: "Building with model APIs, evals, and practical AI workflows",
    bestFor: "Students shipping AI features or tooling",
    moduleHref: "/learn/ai-101-use-ai-like-a-builder",
    moduleLabel: "AI 101 module →",
  },
  {
    track: "Engineering / CS",
    focus: "Shipping a small, deployed software project end to end in 14 days",
    bestFor: "High school & college builders wanting engineering roles",
    moduleHref: "/learn/cs-101-ship-something-real",
    moduleLabel: "CS 101 module →",
  },
  {
    track: "Marketing",
    focus: "Distribution experiments, funnels, cold outreach, and growth memos",
    bestFor: "Students targeting startup GTM and growth internships",
    moduleHref: "/learn/marketing-101-distribution-first",
    moduleLabel: "Marketing 101 module →",
  },
  {
    track: "Design & Product",
    focus: "Interface taste, hierarchy, and scoping what ships first",
    bestFor: "Student designers and product-minded builders",
    moduleHref: "/learn",
    moduleLabel: "Browse tracks →",
  },
] as const;

export default function LearnAboutPage() {
  const ein = einLine();

  return (
    <div className="ms bg-white">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "About Learn", path: "/about/learn" },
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
            {ORG_LEGAL_NAME} · 501(c)(3) Nonprofit · Last updated December 26, 2026
          </p>
          <h1 className="ms-display mt-3 text-[clamp(2.6rem,8vw,6rem)] text-ms-ink">
            About Axiom Learn tracks
          </h1>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ms-body sm:text-[20px]">
            What the free startup internship prep tracks cover, who they are
            for, and why they sit alongside the founder placement network.
          </p>
        </div>
      </div>

      <main className="mx-auto grid w-full max-w-[90rem] gap-10 px-5 py-12 sm:px-[6.5%] sm:py-20 lg:grid-cols-[16rem_1fr] lg:gap-20">
        <nav aria-label="Contents" className="hidden lg:block">
          <div className="sticky top-10">
            <p className="text-[13px] font-medium text-ms-muted">Contents</p>
            <ol className="mt-4 flex flex-col gap-2.5 text-[15px]">
              {TOC.map((item, i) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="flex gap-3 text-ms-body transition-colors hover:text-ms-ink"
                  >
                    <span className="w-5 shrink-0 text-ms-green tabular-nums">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </div>
        </nav>

        <div className="min-w-0">
          <section
            id="why-this-exists"
            className="scroll-mt-10 border-t-0 pt-0 pb-8 sm:pb-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">01</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              Why this exists
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                Most students who want startup work are not missing ambition.
                They are missing the specific, unglamorous skills a small team
                actually needs on day one — and no class teaches those, because
                they change every year.
              </p>
              <p>
                <Link
                  href="/learn"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  Axiom Learn
                </Link>{" "}
                is the short version of what we would tell you over a call
                before an interview. It is free, it needs no account to browse,
                and it is not a course you finish for a certificate.
              </p>
            </div>
          </section>

          <section
            id="what-it-covers"
            className="scroll-mt-10 border-t border-ms-ink/10 py-8 sm:py-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">02</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              What it covers
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                Four practical tracks matched to the four roles early-stage
                startups in our network hire student interns for:
              </p>
            </div>

            <div className="mt-6 max-w-[64ch] overflow-x-auto rounded-[20px] border border-ms-ink/10">
              <table className="w-full border-collapse text-left text-[14.5px] sm:text-[15.5px]">
                <caption className="sr-only">
                  Summary of the four Axiom Pathways startup internship prep
                  tracks
                </caption>
                <thead className="bg-ms-mist text-ms-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Track
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Focus
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Best for
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Start here
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ms-ink/10 text-ms-body">
                  {TRACK_ROWS.map((row) => (
                    <tr key={row.track}>
                      <th
                        scope="row"
                        className="px-4 py-3.5 font-medium text-ms-ink"
                      >
                        {row.track}
                      </th>
                      <td className="px-4 py-3.5">{row.focus}</td>
                      <td className="px-4 py-3.5">{row.bestFor}</td>
                      <td className="px-4 py-3.5 whitespace-nowrap">
                        <Link
                          href={row.moduleHref}
                          className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                        >
                          {row.moduleLabel}
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            id="how-to-use-it"
            className="scroll-mt-10 border-t border-ms-ink/10 py-8 sm:py-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">03</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              How to use it
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                Do not treat it as a syllabus. Pick the track closest to the
                work you want, take one idea, and build something with it the
                same week. The people who get placed are the ones with a link to
                show, and a link only exists if you made something.
              </p>
              <p>
                Modules are short on purpose. You are a student — this has to
                survive a school week.
              </p>
            </div>
          </section>

          <section
            id="how-it-connects-to-applying"
            className="scroll-mt-10 border-t border-ms-ink/10 py-8 sm:py-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">04</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              How it connects to applying
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                There is no requirement to finish anything before applying, and
                completing a track does not guarantee a placement. We do not
                score people on modules opened.
              </p>
              <p>
                What it does is give you something to point at when you{" "}
                <Link
                  href="/apply"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  apply to the Axiom internship network
                </Link>
                . Read{" "}
                <Link
                  href="/about/internships"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  how startup internship placement works
                </Link>{" "}
                or{" "}
                <Link
                  href="/internships"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  browse the daily open internship feed
                </Link>
                .
              </p>
            </div>
          </section>

          <aside className="mt-4 rounded-[28px] bg-ms-sky-soft p-6 sm:mt-8 sm:p-8">
            <p className="text-[20px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[24px]">
              Start building today
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Link href="/learn" className="ms-pill h-11 px-6 text-[15px]">
                Start the free prep tracks
              </Link>
              <Link
                href="/apply"
                className="text-[15.5px] font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
              >
                Apply to the Axiom internship network →
              </Link>
            </div>
            <p className="mt-5 text-[13px] text-ms-muted">
              {ORG_LEGAL_NAME} · 501(c)(3) tax-exempt nonprofit
              {ein ? ` · ${ein}` : ""} ·{" "}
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
