import type { MetadataRoute } from "next";
import { createClient } from "@supabase/supabase-js";
import { CAREER_ROLES } from "@/lib/careers";
import { canonicalUrl } from "@/lib/site-url";
import { hasSupabaseEnv, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticRoutes: MetadataRoute.Sitemap = [
    "/",
    "/internships",
    "/about/internships",
    "/learn",
    "/about/learn",
    "/apply",
    "/careers",
    "/contact",
    "/social",
    "/privacy",
    "/terms",
    "/cookies",
  ].map((p) => ({
    url: canonicalUrl(p),
    changeFrequency:
      p === "/internships"
        ? "daily"
        : p === "/privacy" || p === "/terms" || p === "/cookies"
          ? "yearly"
          : "weekly",
    priority:
      p === "/"
        ? 1
        : p === "/privacy" || p === "/terms" || p === "/cookies"
          ? 0.3
          : 0.7,
  }));

  // Roles are static content, so they are listed whether or not Supabase is up.
  const roleRoutes: MetadataRoute.Sitemap = CAREER_ROLES.filter((r) => r.open).map(
    (role) => ({
      url: canonicalUrl(`/careers/${role.slug}`),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    }),
  );

  if (!hasSupabaseEnv) return [...staticRoutes, ...roleRoutes];

  try {
    // Stateless anon client (no cookies()) so Next.js ISR caching applies cleanly.
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false, autoRefreshToken: false },
    });

    const [articlesRes, modulesRes] = await Promise.all([
      supabase
        .from("articles")
        .select("slug, updated_at, published_at")
        .eq("published", true)
        .order("published_at", { ascending: false })
        .limit(1000),
      supabase
        .from("learn_modules")
        .select("slug, created_at")
        .eq("published", true)
        .limit(200),
    ]);

    if (articlesRes.error) {
      console.error("[sitemap] Failed to query published articles:", articlesRes.error.message);
    }
    if (modulesRes.error) {
      console.error("[sitemap] Failed to query published learn_modules:", modulesRes.error.message);
    }

    const publishedArticles = articlesRes.data ?? [];
    const publishedModules = modulesRes.data ?? [];

    const articlesHubRoute: MetadataRoute.Sitemap =
      publishedArticles.length > 0
        ? [
            {
              url: canonicalUrl("/articles"),
              changeFrequency: "daily",
              priority: 0.7,
            },
          ]
        : [];

    return [
      ...staticRoutes,
      ...articlesHubRoute,
      ...roleRoutes,
      ...publishedArticles.map((a) => ({
        url: canonicalUrl(`/articles/${a.slug}`),
        ...(a.updated_at || a.published_at
          ? { lastModified: new Date((a.updated_at ?? a.published_at) as string) }
          : {}),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
      ...publishedModules.map((m) => ({
        url: canonicalUrl(`/learn/${m.slug}`),
        ...(m.created_at ? { lastModified: new Date(m.created_at as string) } : {}),
        changeFrequency: "monthly" as const,
        priority: 0.5,
      })),
    ];
  } catch (error) {
    console.error("[sitemap] Unexpected error fetching dynamic routes:", error);
    return [...staticRoutes, ...roleRoutes];
  }
}
