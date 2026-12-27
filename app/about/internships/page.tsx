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

const PAGE_TITLE = "How Startup Internship Placement Works";
const PAGE_DESCRIPTION =
  "Learn how Axiom Pathways places high school and college students into early-stage startups for free, from the daily open feed to direct founder intros.";

export const metadata: Metadata = {
  title: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/about/internships") },
  openGraph: {
    title: `${PAGE_TITLE} | Axiom`,
    description: PAGE_DESCRIPTION,
    url: canonicalUrl("/about/internships"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${PAGE_TITLE} | Axiom`,
    description: PAGE_DESCRIPTION,
  },
};

const TOC = [
  { id: "what-this-is", label: "What this is" },
  { id: "two-ways-in", label: "Two ways in" },
  { id: "how-the-application-works", label: "How the application works" },
  { id: "what-a-placement-looks-like", label: "What a placement looks like" },
  { id: "who-this-is-for", label: "Who this is for" },
  { id: "questions", label: "Questions" },
] as const;

const COMPARISON_ROWS = [
  {
    feature: "Cost to students",
    feed: "$0 — completely free",
    network: "$0 — 501(c)(3) nonprofit",
  },
  {
    feature: "Account required",
    feed: "No account required",
    network: "Optional (apply with or without an account)",
  },
  {
    feature: "Review method",
    feed: "Apply directly on each employer's site",
    network: "Human-reviewed by Axiom co-founders",
  },
  {
    feature: "Response time",
    feed: "Varies by employer",
    network: "Within 14 days, either way",
  },
  {
    feature: "Eligibility",
    feed: "Open to all high school & college students",
    network: "High school & early-college builders; parent sign-off under 18",
  },
] as const;

export default function InternshipsAboutPage() {
  const ein = einLine();

  return (
    <div className="ms bg-white">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "How Internships Work", path: "/about/internships" },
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
            How Axiom internships work
          </h1>
          <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-ms-body sm:text-[20px]">
            Where the listings come from, who reads your application, and what a
            startup placement actually looks like.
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
            id="what-this-is"
            className="scroll-mt-10 border-t-0 pt-0 pb-8 sm:pb-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">01</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              What this is
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                {ORG_LEGAL_NAME} is a 501(c)(3) nonprofit placing high school
                and early-college students into real work at early-stage
                startups. Not shadowing, not a certificate, not a summer program
                you pay for. A role at a company, with something to ship.
              </p>
              <p>
                Everything here is free. It has always been free, and there is
                no version of this that costs a student money.
              </p>
            </div>
          </section>

          <section
            id="two-ways-in"
            className="scroll-mt-10 border-t border-ms-ink/10 py-8 sm:py-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">02</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              Two ways in
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                The first is the{" "}
                <Link
                  href="/internships"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  live student internship feed
                </Link>
                . We pull open internship listings from public trackers every
                day and organize them by season and field. No account needed, no
                gate, nothing asked of you.
              </p>
              <p>
                The second is the founder network. You{" "}
                <Link
                  href="/apply"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  submit your free startup internship application
                </Link>{" "}
                once, a person reads it, and if there is a startup in the
                network that fits, we introduce you directly.
              </p>
            </div>

            <div className="mt-6 max-w-[64ch] overflow-x-auto rounded-[20px] border border-ms-ink/10">
              <table className="w-full border-collapse text-left text-[14.5px] sm:text-[15.5px]">
                <caption className="sr-only">
                  Comparison between the Axiom Pathways Open Internship Feed and
                  Founder Network placement path
                </caption>
                <thead className="bg-ms-mist text-ms-ink">
                  <tr>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Detail
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Open Internship Feed (/internships)
                    </th>
                    <th scope="col" className="px-4 py-3.5 font-medium">
                      Axiom Founder Network (/apply)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ms-ink/10 text-ms-body">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.feature}>
                      <th
                        scope="row"
                        className="px-4 py-3.5 font-medium text-ms-ink"
                      >
                        {row.feature}
                      </th>
                      <td className="px-4 py-3.5">{row.feed}</td>
                      <td className="px-4 py-3.5">{row.network}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          <section
            id="how-the-application-works"
            className="scroll-mt-10 border-t border-ms-ink/10 py-8 sm:py-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">03</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              How the application works
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                One application, three steps, saved as you type. It asks what
                you have built, what you want to work on, and where to reach
                you.
              </p>
              <p>
                A person reads every one. Not a filter, not a keyword scan — one
                of the two founders. You hear back within fourteen days either
                way, including when the answer is no.
              </p>
              <ul className="flex flex-col gap-2.5">
                {[
                  "No GPA cutoff. We have never asked for a transcript and do not plan to.",
                  "No essay-writing contest. Links to things you made beat adjectives about yourself.",
                  "No fee, at any stage.",
                  "If you are under 18, a parent or guardian signs off before any placement starts.",
                ].map((item) => (
                  <li key={item} className="relative pl-6">
                    <span
                      aria-hidden="true"
                      className="absolute top-[0.8em] left-0 h-1.5 w-1.5 rounded-full bg-ms-green"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section
            id="what-a-placement-looks-like"
            className="scroll-mt-10 border-t border-ms-ink/10 py-8 sm:py-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">04</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              What a placement looks like
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                Startups tell us what they need before they ever see a
                candidate: the specific role, the hours, whether it pays, and
                what a new intern would ship in their first week. Vague requests
                get sent back.
              </p>
              <p>
                We put two to four people in front of a role, matched by hand.
                The intro email names the startup, the role, and who you report
                to. From there it is a normal working relationship — you are on
                their team, not ours.
              </p>
            </div>
          </section>

          <section
            id="who-this-is-for"
            className="scroll-mt-10 border-t border-ms-ink/10 py-8 sm:py-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">05</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              Who this is for
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                Students who have made something and want somewhere to point it.
                That is the whole filter. The strongest applications we get are
                from people with a GitHub, a shipped side project, a store, a
                channel, or an event they ran — evidence they finish things.
              </p>
              <p>
                If you have not built anything yet,{" "}
                <Link
                  href="/learn"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  build your first project with Axiom Learn
                </Link>{" "}
                first (or{" "}
                <Link
                  href="/about/learn"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  see what the Learn prep tracks cover
                </Link>
                ) and apply after. That is not a rejection — it is an order of
                operations.
              </p>
            </div>
          </section>

          <section
            id="questions"
            className="scroll-mt-10 border-t border-ms-ink/10 py-8 sm:py-10"
          >
            <p className="text-[13px] font-medium text-ms-green tabular-nums">06</p>
            <h2 className="mt-2 text-[22px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[28px]">
              Questions
            </h2>
            <div className="mt-4 flex max-w-[64ch] flex-col gap-3.5 text-[15.5px] leading-[1.65] text-ms-body sm:text-[17px]">
              <p>
                <Link
                  href="/contact"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  Reach the Axiom founders directly
                </Link>{" "}
                with questions about student placements or startup partnerships,
                or view{" "}
                <Link
                  href="/careers"
                  className="font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
                >
                  volunteer roles on the Axiom team
                </Link>
                .
              </p>
            </div>
          </section>

          <aside className="mt-4 rounded-[28px] bg-ms-sky-soft p-6 sm:mt-8 sm:p-8">
            <p className="text-[20px] font-medium tracking-[-0.03em] text-ms-ink sm:text-[24px]">
              Ready to get started?
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-4">
              <Link href="/apply" className="ms-pill h-11 px-6 text-[15px]">
                Apply free
              </Link>
              <Link
                href="/internships"
                className="text-[15.5px] font-medium text-ms-ink underline underline-offset-4 hover:opacity-70"
              >
                Explore the live student internship feed →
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
