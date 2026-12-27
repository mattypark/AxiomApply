import type { Metadata } from "next";
import Link from "next/link";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { HomeFooter } from "@/components/home/HomeFooter";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  einLine,
  ORG_CANDID_URL,
  ORG_EIN,
  ORG_LEGAL_NAME,
  ORG_PARENT_URL,
} from "@/lib/org";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { founders } from "@/lib/site-data";
import { canonicalUrl } from "@/lib/site-url";

const CONTACT_TITLE = "Contact the Axiom Pathways Founders";
const CONTACT_DESCRIPTION =
  "Reach Axiom Pathways co-founders Matthew Park and Frank Niu directly about student startup internships, partner startups, school chapters, or press.";

const FOUNDER_EMAILS: Record<string, string> = {
  "Matthew Park": "matthew@axiompathways.org",
  "Frank Niu": "frank@axiompathways.org",
};

export const metadata: Metadata = {
  title: CONTACT_TITLE,
  description: CONTACT_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/contact") },
  openGraph: {
    title: `${CONTACT_TITLE} | Axiom`,
    description: CONTACT_DESCRIPTION,
    url: canonicalUrl("/contact"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${CONTACT_TITLE} | Axiom`,
    description: CONTACT_DESCRIPTION,
  },
};

export default function ContactPage() {
  const ein = einLine() || (ORG_EIN ? `EIN ${ORG_EIN}` : "EIN 42-2594799");

  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Contact", path: "/contact" },
        ])}
      />
      <main className="mx-auto flex w-full max-w-4xl flex-1 flex-col px-5 py-10 sm:px-8">
        <Link
          href="/"
          className="w-fit text-[0.85rem] text-muted transition-[color,transform] duration-300 hover:-translate-x-1 hover:text-ink"
        >
          ← Back
        </Link>

        <Reveal className="mt-14">
          <span className="kicker">Direct Nonprofit Contact</span>
          <h1 className="mt-2 text-[clamp(2.2rem,6vw,3.6rem)] font-semibold tracking-tight text-ink">
            Contact the Axiom founders.
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-3 max-w-[56ch] text-muted">
            Two founders. Reach either of us directly by email or social media
            about student startup internships, startup partnerships, school
            chapters, or press — a real person reads every message.
          </p>
        </Reveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {founders.map((f, i) => {
            const email = FOUNDER_EMAILS[f.name];
            return (
              <Reveal key={f.name} delay={0.16 + i * 0.08}>
                <GlassPanel specular className="flex h-full flex-col gap-5 p-8">
                  <div>
                    <h2 className="text-[1.5rem] font-semibold tracking-tight text-ink">
                      {f.name}
                    </h2>
                    <span className="kicker mt-1 block">{f.role}</span>
                  </div>
                  <div className="flex flex-col gap-2.5">
                    {email && (
                      <a
                        href={`mailto:${email}`}
                        className="w-fit text-[0.95rem] font-medium text-forest underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest-deep"
                      >
                        {email}
                      </a>
                    )}
                    {f.links.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-fit text-[0.95rem] font-medium text-ink transition-colors hover:text-forest"
                      >
                        {l.label} ↗
                      </a>
                    ))}
                  </div>
                </GlassPanel>
              </Reveal>
            );
          })}
        </div>

        <Reveal delay={0.28} className="mt-8">
          <GlassPanel className="flex flex-col gap-3 p-7">
            <span className="kicker">Organization &amp; Nonprofit Status</span>
            <p className="text-[0.95rem] leading-relaxed text-ink">
              <strong>{ORG_LEGAL_NAME}</strong> · 501(c)(3) tax-exempt nonprofit
              · {ein} · Based in Texas
            </p>
            <p className="max-w-[60ch] text-[0.92rem] leading-relaxed text-muted">
              General &amp; partnership inquiries:{" "}
              <a
                href="mailto:matthew@axiompathways.org"
                className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
              >
                matthew@axiompathways.org
              </a>{" "}
              or{" "}
              <a
                href="mailto:frank@axiompathways.org"
                className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
              >
                frank@axiompathways.org
              </a>
              .
            </p>
            <div className="mt-1 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9rem]">
              <a
                href={ORG_PARENT_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-forest transition-colors hover:text-forest-deep"
              >
                Visit axiompathways.org ↗
              </a>
              <a
                href={ORG_CANDID_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-ink underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest"
              >
                Candid 501(c)(3) Transparency Profile ↗
              </a>
            </div>
          </GlassPanel>
        </Reveal>

        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.95rem] text-muted">
          <span>
            Prefer to apply?{" "}
            <Link
              href="/apply"
              className="font-medium text-forest transition-colors hover:text-forest-deep"
            >
              Start your free application →
            </Link>
          </span>
          <Link
            href="/about/internships"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest"
          >
            How startup placement works
          </Link>
          <Link
            href="/careers"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest"
          >
            Join the student-run Axiom team
          </Link>
          <Link
            href="/social"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest"
          >
            Follow Axiom Pathways on Instagram, LinkedIn, and Discord
          </Link>
        </div>
      </main>

      <HomeFooter />
    </div>
  );
}
