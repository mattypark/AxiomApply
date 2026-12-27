import type { Metadata } from "next";
import Link from "next/link";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { HomeFooter } from "@/components/home/HomeFooter";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { DISCORD_INVITE_URL, ORG_PARENT_URL } from "@/lib/org";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { socials } from "@/lib/site-data";
import { canonicalUrl } from "@/lib/site-url";

const SOCIAL_TITLE = "Axiom Pathways Social Media & Links";
const SOCIAL_DESCRIPTION =
  "Follow Axiom Pathways and co-founders Matthew Park and Frank Niu on Instagram, LinkedIn, and Discord for live intern placements and cohort updates.";

export const metadata: Metadata = {
  title: SOCIAL_TITLE,
  description: SOCIAL_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/social") },
  openGraph: {
    title: `${SOCIAL_TITLE} | Axiom`,
    description: SOCIAL_DESCRIPTION,
    url: canonicalUrl("/social"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${SOCIAL_TITLE} | Axiom`,
    description: SOCIAL_DESCRIPTION,
  },
};

export default function SocialPage() {
  const groups = socials.map((group) =>
    group.heading === "Axiom Pathways"
      ? {
          ...group,
          items: [
            ...group.items,
            {
              platform: "Discord",
              handle: "Student Community",
              url: DISCORD_INVITE_URL,
            },
            {
              platform: "Main Website",
              handle: "axiompathways.org",
              url: ORG_PARENT_URL,
            },
          ],
        }
      : group,
  );

  return (
    <div className="flex min-h-dvh flex-col">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Social", path: "/social" },
        ])}
      />
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col px-5 py-10 sm:px-8">
        <Link
          href="/"
          className="w-fit text-[0.85rem] text-muted transition-[color,transform] duration-300 hover:-translate-x-1 hover:text-ink"
        >
          ← Back
        </Link>

        <Reveal className="mt-14">
          <span className="kicker">Official Channels</span>
          <h1 className="mt-2 text-[clamp(2.2rem,6vw,3.6rem)] font-semibold tracking-tight text-ink">
            Follow Axiom Pathways.
          </h1>
        </Reveal>
        <Reveal delay={0.08}>
          <p className="mt-3 max-w-[50ch] text-muted">
            What we&apos;re building, who we&apos;re placing, and the startups
            we&apos;re getting high school and college builders into — in real
            time.
          </p>
        </Reveal>

        {groups.map((g, gi) => (
          <section key={g.heading} className="mt-12">
            <h2 className="kicker">{g.heading}</h2>
            <div className="mt-4 flex flex-col gap-3">
              {g.items.map((s, i) => (
                <Reveal key={s.url} delay={0.12 + (gi * 2 + i) * 0.06}>
                  <GlassPanel
                    specular
                    className="group transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)]"
                  >
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="grid grid-cols-[1fr_auto_28px] items-baseline gap-4 p-6"
                    >
                      <span className="text-[1.25rem] font-semibold tracking-tight text-ink">
                        {s.platform}
                      </span>
                      <span className="font-mono text-[0.78rem] text-muted">
                        {s.handle}
                      </span>
                      <span className="justify-self-end text-[1.1rem] text-forest transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                        ↗
                      </span>
                    </a>
                  </GlassPanel>
                </Reveal>
              ))}
            </div>
          </section>
        ))}

        <div className="mt-12 flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.92rem] text-muted">
          <Link
            href="/contact"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest"
          >
            Contact Matthew and Frank directly
          </Link>
          <Link
            href="/apply"
            className="font-medium text-forest transition-colors hover:text-forest-deep"
          >
            Submit your free startup internship application →
          </Link>
          <Link
            href="/internships"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest"
          >
            Browse the open internship feed
          </Link>
        </div>
      </main>

      <HomeFooter />
    </div>
  );
}
