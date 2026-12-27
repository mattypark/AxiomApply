import type { Metadata } from "next";
import Link from "next/link";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { ORG_PARENT_URL } from "@/lib/org";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/site-url";
import { getServerSupabase } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import type { Article } from "@/types/database";

const ARTICLES_TITLE = "Startup Internship Guides & Application Tips";
const ARTICLES_DESCRIPTION =
  "Practical guides from Axiom Pathways on landing high school and college startup internships, what founders look for, and shipping proof of work.";

export const revalidate = 300;

async function getPublishedArticles(): Promise<Article[]> {
  if (!hasSupabaseEnv) return [];
  const supabase = await getServerSupabase();
  if (!supabase) return [];
  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("published", true)
    .order("published_at", { ascending: false })
    .limit(60);
  return (data as Article[]) ?? [];
}

export async function generateMetadata(): Promise<Metadata> {
  const articles = await getPublishedArticles();
  const url = canonicalUrl("/articles");

  return {
    title: ARTICLES_TITLE,
    description: ARTICLES_DESCRIPTION,
    alternates: { canonical: url },
    openGraph: {
      title: `${ARTICLES_TITLE} | Axiom`,
      description: ARTICLES_DESCRIPTION,
      url,
    },
    twitter: {
      card: "summary_large_image",
      title: `${ARTICLES_TITLE} | Axiom`,
      description: ARTICLES_DESCRIPTION,
    },
    ...(articles.length < 3
      ? { robots: { index: false, follow: true } }
      : {}),
  };
}

export default async function ArticlesPage() {
  const articles = await getPublishedArticles();
  const parentArticlesUrl = `${ORG_PARENT_URL.replace(/\/+$/, "")}/articles`;

  return (
    <main className="mx-auto flex w-full max-w-3xl flex-col gap-8 py-6">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Articles", path: "/articles" },
        ])}
      />
      <div>
        <Reveal>
          <span className="kicker">Articles</span>
        </Reveal>
        <Reveal delay={0.06}>
          <h1 className="mt-2 text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold tracking-tight text-ink">
            Startup internship guides.
          </h1>
        </Reveal>
        <Reveal delay={0.12}>
          <p className="mt-2 max-w-[56ch] text-muted">
            Practical playbooks on landing high school and college startup
            internships, what founders look for on day one, and shipping proof
            of work.
          </p>
        </Reveal>
      </div>

      <section className="flex flex-col gap-3">
        {articles.length === 0 ? (
          <GlassPanel className="flex flex-col gap-5 p-7">
            <p className="max-w-[56ch] leading-relaxed text-muted">
              Internship-specific playbooks on this portal are being published
              soon. While the desk here ramps up, you can read Axiom
              Pathways&apos;{" "}
              <strong className="font-medium text-ink">49 live guides</strong>{" "}
              on AI, computer science, marketing, and founder interviews on our
              main publication at{" "}
              <a
                href={parentArticlesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-forest underline decoration-forest/40 underline-offset-4 hover:text-forest-deep"
              >
                axiompathways.org/articles ↗
              </a>
              .
            </p>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2.5 text-[0.9rem]">
              <a
                href={parentArticlesUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full bg-forest px-5 py-2.5 font-medium text-white shadow-[0_8px_24px_rgba(62,92,69,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
              >
                Read all 49 Axiom Pathways guides ↗
              </a>
              <Link
                href="/internships"
                className="font-medium text-ink underline decoration-forest/40 underline-offset-4 transition-colors hover:text-forest"
              >
                Open student internships updated daily →
              </Link>
              <Link
                href="/apply"
                className="font-medium text-forest transition-colors hover:text-forest-deep"
              >
                Submit your free startup internship application →
              </Link>
            </div>
          </GlassPanel>
        ) : (
          articles.map((a, i) => (
            <Reveal key={a.id} delay={Math.min(i * 0.05, 0.4)}>
              <GlassPanel
                specular
                className="transition-[transform,box-shadow] duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)]"
              >
                <Link href={`/articles/${a.slug}`} className="block p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h2 className="text-[1.15rem] font-semibold tracking-tight text-ink">
                      {a.title}
                    </h2>
                    {a.published_at && (
                      <time
                        dateTime={a.published_at}
                        className="font-mono text-[0.7rem] text-muted"
                      >
                        {new Date(a.published_at).toLocaleDateString("en-US", {
                          month: "short",
                          day: "numeric",
                        })}
                      </time>
                    )}
                  </div>
                  {a.excerpt && (
                    <p className="mt-1.5 text-[0.92rem] leading-relaxed text-muted">
                      {a.excerpt}
                    </p>
                  )}
                  {a.tags.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {a.tags.slice(0, 4).map((t) => (
                        <span key={t} className="chip">
                          {t}
                        </span>
                      ))}
                    </div>
                  )}
                </Link>
              </GlassPanel>
            </Reveal>
          ))
        )}
      </section>

      <GlassPanel className="flex flex-wrap items-center justify-between gap-4 p-6 text-[0.9rem] text-muted">
        <p className="max-w-[46ch] leading-relaxed">
          Looking for our full library of AI, marketing, and startup research?{" "}
          <a
            href={parentArticlesUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
          >
            Browse Axiom Pathways articles ↗
          </a>{" "}
          or explore our{" "}
          <Link
            href="/learn"
            className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
          >
            free startup internship prep tracks
          </Link>
          .
        </p>
        <Link
          href="/apply"
          className="font-medium text-forest transition-colors hover:text-forest-deep"
        >
          Apply free →
        </Link>
      </GlassPanel>
    </main>
  );
}
