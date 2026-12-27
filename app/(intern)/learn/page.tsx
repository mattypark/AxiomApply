import type { Metadata } from "next";
import Link from "next/link";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/site-url";
import { getServerSupabase } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import type { LearnModule } from "@/types/database";

const LEARN_TITLE = "Startup Internship Prep Tracks (AI, CS, Growth)";
const LEARN_DESCRIPTION =
  "Free, short skill tracks in AI, computer science, and marketing built around what hiring startups check on day one. Ship real projects before you apply.";

export const metadata: Metadata = {
  title: LEARN_TITLE,
  description: LEARN_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/learn") },
  openGraph: {
    title: `${LEARN_TITLE} | Axiom`,
    description: LEARN_DESCRIPTION,
    url: canonicalUrl("/learn"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${LEARN_TITLE} | Axiom`,
    description: LEARN_DESCRIPTION,
  },
};

export const revalidate = 300;

const TRACK_LABELS: Record<string, string> = {
  ai: "AI",
  cs: "Computer Science",
  marketing: "Marketing",
  finance: "Finance",
  startups: "Startups",
};

export default async function LearnPage() {
  let modules: LearnModule[] = [];
  if (hasSupabaseEnv) {
    const supabase = await getServerSupabase();
    if (supabase) {
      const { data } = await supabase
        .from("learn_modules")
        .select("*")
        .eq("published", true)
        .order("track")
        .order("order_index");
      modules = (data as LearnModule[]) ?? [];
    }
  }

  const tracks = modules.reduce<Record<string, LearnModule[]>>((acc, m) => {
    (acc[m.track] ??= []).push(m);
    return acc;
  }, {});

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-6">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Learn", path: "/learn" },
        ])}
      />
      <div>
        <Reveal>
          <span className="kicker">Learn</span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-2 text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold tracking-tight text-ink">
            Startup internship prep tracks.
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-2 max-w-[56ch] text-muted">
            Skills that get you picked. Short, free tracks on what hiring
            startups in our network actually look for on day one — no fluff, no
            prerequisites.
          </p>
          <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.88rem]">
            <Link
              href="/about/learn"
              className="font-medium text-ink underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest"
            >
              How Axiom Learn connects to getting hired
            </Link>
            <Link
              href="/apply"
              className="font-medium text-forest transition-colors hover:text-forest-deep"
            >
              Apply to hiring startups through Axiom →
            </Link>
          </div>
        </Reveal>
      </div>

      {modules.length === 0 ? (
        <GlassPanel className="p-7">
          <p className="max-w-[52ch] leading-relaxed text-muted">
            First modules are being written — AI, computer science, and
            marketing tracks land here.
          </p>
        </GlassPanel>
      ) : (
        Object.entries(tracks).map(([track, mods], ti) => (
          <section key={track} className="flex flex-col gap-3">
            <Reveal delay={0.1 + ti * 0.05}>
              <span className="kicker">{TRACK_LABELS[track] ?? track}</span>
            </Reveal>
            {mods.map((m, i) => (
              <Reveal key={m.id} delay={0.14 + ti * 0.05 + i * 0.04}>
                <GlassPanel
                  specular
                  className="transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)]"
                >
                  <Link
                    href={`/learn/${m.slug}`}
                    className="flex items-baseline gap-4 p-6"
                  >
                    <span className="font-mono text-[0.72rem] tracking-[0.08em] text-forest">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="flex-1 text-[1.05rem] font-semibold tracking-tight text-ink">
                      {m.title}
                    </span>
                    <span className="text-forest">→</span>
                  </Link>
                </GlassPanel>
              </Reveal>
            ))}
          </section>
        ))
      )}

      <GlassPanel className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div className="max-w-[44ch] text-[0.92rem] leading-relaxed text-muted">
          Shipped a project from one of the tracks?{" "}
          <Link
            href="/about/internships"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
          >
            See how Axiom matches students to startups
          </Link>{" "}
          or{" "}
          <Link
            href="/internships"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
          >
            browse open internships by season
          </Link>
          .
        </div>
        <Link
          href="/apply"
          className="rounded-full bg-forest px-5 py-2.5 text-[0.88rem] font-medium text-white shadow-[0_8px_24px_rgba(62,92,69,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
        >
          Apply free →
        </Link>
      </GlassPanel>
    </main>
  );
}
