import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { ArticleBody } from "@/components/markdown/ArticleBody";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  buildBreadcrumbJsonLd,
  buildLearningResourceJsonLd,
} from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/site-url";
import { getServerSupabase } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import type { LearnModule } from "@/types/database";

export const revalidate = 300;

const TRACK_LABELS: Record<string, string> = {
  ai: "AI",
  cs: "Computer Science",
  marketing: "Marketing",
  finance: "Finance",
  startups: "Startups",
};

const MODULE_SEO: Record<string, { title: string; description: string }> = {
  "ai-101-use-ai-like-a-builder": {
    title: "AI 101: Use AI Like a Builder, Not a Tourist",
    description:
      "Learn the three levels of AI fluency startups hire interns for, from structured workflows to shipping real API features. Free Axiom Pathways prep track.",
  },
  "cs-101-ship-something-real": {
    title: "CS 101: Ship a Real Project in 14 Days",
    description:
      "Follow a 14-day plan to build, deploy, and share a live software project that proves to startup founders you finish what you start. Free Axiom module.",
  },
  "marketing-101-distribution-first": {
    title: "Marketing 101: Distribution Beats Polish",
    description:
      "Run a two-week growth experiment across video, social, or cold outreach and write the one-page memo startup founders look for in marketing interns.",
  },
};

function formatSeoTitle(rawTitle: string): string {
  const clean = rawTitle.replace(/\s+—\s+/g, ": ").trim();
  if (clean.length <= 50) return clean;
  return `${clean.slice(0, 49).trimEnd()}…`;
}

function getModuleSeo(mod: Pick<LearnModule, "slug" | "title" | "track">) {
  const preset = MODULE_SEO[mod.slug];
  if (preset) return preset;
  const trackLabel = TRACK_LABELS[mod.track] ?? mod.track;
  return {
    title: formatSeoTitle(mod.title),
    description: `Free Axiom Pathways ${trackLabel} startup internship prep module: practical exercises to ship real proof of work before applying to early-stage startups.`,
  };
}

/**
 * Reads the same row the page does — Next dedupes the two fetches within a render.
 */
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  if (!hasSupabaseEnv) {
    return {
      title: "Startup Internship Prep Module",
      alternates: { canonical: canonicalUrl(`/learn/${slug}`) },
    };
  }

  const supabase = await getServerSupabase();
  const { data } = (await supabase
    ?.from("learn_modules")
    .select("slug, title, track")
    .eq("slug", slug)
    .eq("published", true)
    .single()) ?? { data: null };

  if (!data) {
    return {
      title: "Startup Internship Prep Module",
      alternates: { canonical: canonicalUrl(`/learn/${slug}`) },
    };
  }

  const mod = data as Pick<LearnModule, "slug" | "title" | "track">;
  const seo = getModuleSeo(mod);
  const url = canonicalUrl(`/learn/${slug}`);

  return {
    title: seo.title,
    description: seo.description,
    alternates: { canonical: url },
    openGraph: {
      title: `${seo.title} | Axiom`,
      description: seo.description,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: `${seo.title} | Axiom`,
      description: seo.description,
    },
  };
}

export default async function LearnModulePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  if (!hasSupabaseEnv) notFound();
  const supabase = await getServerSupabase();
  if (!supabase) notFound();

  const [{ data }, { data: siblingData }] = await Promise.all([
    supabase
      .from("learn_modules")
      .select("*")
      .eq("slug", slug)
      .eq("published", true)
      .single(),
    supabase
      .from("learn_modules")
      .select("slug, title, track")
      .eq("published", true)
      .neq("slug", slug)
      .order("track")
      .order("order_index")
      .limit(4),
  ]);

  if (!data) notFound();
  const mod = data as LearnModule;
  const siblings =
    (siblingData as Pick<LearnModule, "slug" | "title" | "track">[] | null) ??
    [];
  const seo = getModuleSeo(mod);
  const trackLabel = TRACK_LABELS[mod.track] ?? mod.track;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 py-6">
      <JsonLd
        data={buildLearningResourceJsonLd({
          slug: mod.slug,
          title: mod.title,
          description: seo.description,
          track: mod.track,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Learn", path: "/learn" },
          { name: mod.title, path: `/learn/${mod.slug}` },
        ])}
      />
      <div>
        <Link
          href="/learn"
          className="text-[0.85rem] text-muted transition-[color,transform] duration-300 hover:-translate-x-1 hover:text-ink"
        >
          ← All tracks
        </Link>
        <span className="kicker mt-6 block">{trackLabel}</span>
        <h1 className="mt-2 text-balance text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-tight tracking-tight text-ink">
          {mod.title}
        </h1>
      </div>

      <GlassPanel variant="deep" className="p-7 sm:p-10">
        <ArticleBody markdown={mod.body_md} />
      </GlassPanel>

      {siblings.length > 0 && (
        <section className="flex flex-col gap-3">
          <span className="kicker">More prep tracks</span>
          <div className="flex flex-col gap-2.5">
            {siblings.map((item) => (
              <GlassPanel key={item.slug} specular>
                <Link
                  href={`/learn/${item.slug}`}
                  className="flex items-baseline justify-between gap-4 p-5"
                >
                  <div>
                    <span className="font-mono text-[0.68rem] tracking-[0.08em] text-muted uppercase">
                      {TRACK_LABELS[item.track] ?? item.track}
                    </span>
                    <p className="mt-0.5 text-[0.98rem] font-semibold tracking-tight text-ink">
                      {item.title}
                    </p>
                  </div>
                  <span className="text-forest">→</span>
                </Link>
              </GlassPanel>
            ))}
          </div>
        </section>
      )}

      <GlassPanel specular className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div className="max-w-[38ch] text-[0.92rem] leading-relaxed text-muted">
          Built something from this module?{" "}
          <Link
            href="/about/learn"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
          >
            See how Learn tracks connect to applying
          </Link>{" "}
          or submit your work directly.
        </div>
        <Link
          href="/apply"
          className="rounded-full bg-forest px-6 py-3 text-[0.9rem] font-medium text-white shadow-[0_8px_24px_rgba(62,92,69,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
        >
          Apply for startup placements →
        </Link>
      </GlassPanel>
    </main>
  );
}
