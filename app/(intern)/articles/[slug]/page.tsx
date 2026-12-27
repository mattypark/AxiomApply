import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { GlassPanel } from "@/components/glass/GlassPanel";
import { ArticleBody } from "@/components/markdown/ArticleBody";
import { JsonLd } from "@/components/seo/JsonLd";
import { buildArticleJsonLd, buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/site-url";
import { getServerSupabase } from "@/lib/supabase/server";
import { hasSupabaseEnv } from "@/lib/supabase/env";
import type { Article } from "@/types/database";

export const revalidate = 300;

function formatSeoTitle(title: string): string {
  const clean = title.trim();
  if (clean.length <= 50) return clean;
  return `${clean.slice(0, 49).trimEnd()}…`;
}

function formatArticleDescription(article: Pick<Article, "title" | "excerpt">): string {
  const raw = article.excerpt?.trim();
  if (raw && raw.length >= 120 && raw.length <= 155) return raw;
  if (raw && raw.length > 155) return `${raw.slice(0, 152).trimEnd()}…`;
  const base = raw
    ? `${raw} Read the full startup internship guide on Axiom Pathways.`
    : `${article.title} — practical guide from Axiom Pathways on landing high school and college startup internships and shipping proof of work.`;
  return base.length > 155 ? `${base.slice(0, 152).trimEnd()}…` : base;
}

async function getArticle(slug: string): Promise<Article | null> {
  if (!hasSupabaseEnv) return null;
  const supabase = await getServerSupabase();
  if (!supabase) return null;
  const { data } = await supabase
    .from("articles")
    .select("*")
    .eq("slug", slug)
    .eq("published", true)
    .single();
  return (data as Article) ?? null;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = await getArticle(slug);
  const url = canonicalUrl(`/articles/${slug}`);

  if (!article) {
    return {
      title: "Startup Internship Guide",
      alternates: { canonical: url },
    };
  }

  const seoTitle = formatSeoTitle(article.title);
  const description = formatArticleDescription(article);
  const publishedTime = article.published_at ?? article.created_at;
  const modifiedTime = article.updated_at ?? publishedTime;

  return {
    title: seoTitle,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: `${seoTitle} | Axiom`,
      description,
      url,
      publishedTime,
      modifiedTime,
      ...(article.cover_url ? { images: [article.cover_url] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: `${seoTitle} | Axiom`,
      description,
      ...(article.cover_url ? { images: [article.cover_url] } : {}),
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = await getArticle(slug);
  if (!article) notFound();

  const description = formatArticleDescription(article);
  const publishedAt = article.published_at ?? article.created_at;
  const updatedAt = article.updated_at ?? publishedAt;

  return (
    <main className="mx-auto flex w-full max-w-2xl flex-col gap-8 py-6">
      <JsonLd
        data={buildArticleJsonLd({
          slug: article.slug,
          title: article.title,
          description,
          publishedAt,
          updatedAt,
          imageUrl: article.cover_url ?? undefined,
        })}
      />
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Articles", path: "/articles" },
          { name: article.title, path: `/articles/${article.slug}` },
        ])}
      />
      <div>
        <Link
          href="/articles"
          className="text-[0.85rem] text-muted transition-[color,transform] duration-300 hover:-translate-x-1 hover:text-ink"
        >
          ← All articles
        </Link>
        <h1 className="mt-6 text-balance text-[clamp(1.9rem,5vw,2.9rem)] font-semibold leading-tight tracking-tight text-ink">
          {article.title}
        </h1>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {article.published_at && (
            <time
              dateTime={article.published_at}
              className="font-mono text-[0.72rem] tracking-[0.08em] text-muted uppercase"
            >
              {new Date(article.published_at).toLocaleDateString("en-US", {
                year: "numeric",
                month: "long",
                day: "numeric",
              })}
            </time>
          )}
          {article.tags.map((t) => (
            <span key={t} className="chip">
              {t}
            </span>
          ))}
        </div>
      </div>

      {article.cover_url && (
        <Image
          src={article.cover_url}
          alt={article.title}
          width={1200}
          height={630}
          className="h-auto w-full rounded-3xl"
          unoptimized
        />
      )}

      <GlassPanel variant="deep" className="p-7 sm:p-10">
        <ArticleBody markdown={article.body_md} />
      </GlassPanel>

      <GlassPanel specular className="flex flex-wrap items-center justify-between gap-4 p-6">
        <div className="max-w-[38ch] text-[0.95rem] text-muted">
          <p>Ready to stop reading about internships and get one?</p>
          <div className="mt-2 flex flex-wrap gap-x-4 gap-y-1 text-[0.85rem]">
            <Link
              href="/internships"
              className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
            >
              Browse the open internship feed
            </Link>
            <Link
              href="/learn"
              className="font-medium text-ink underline decoration-forest/40 underline-offset-4 hover:text-forest"
            >
              Start a free prep track
            </Link>
          </div>
        </div>
        <Link
          href="/apply"
          className="rounded-full bg-forest px-6 py-3 text-[0.9rem] font-medium text-white shadow-[0_8px_24px_rgba(62,92,69,0.3)] transition-transform duration-300 hover:-translate-y-0.5"
        >
          Apply →
        </Link>
      </GlassPanel>
    </main>
  );
}
