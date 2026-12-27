import { createClient } from "@supabase/supabase-js";
import { OPEN_ROLES } from "@/lib/careers";
import { ORG_CANDID_URL, ORG_EIN, ORG_LEGAL_NAME, ORG_PARENT_URL } from "@/lib/org";
import { startups } from "@/lib/site-data";
import { hasSupabaseEnv, supabaseAnonKey, supabaseUrl } from "@/lib/supabase/env";

export const revalidate = 300;

const BASE = "https://www.axiomapply.com";
const MAX_CHARS = 9500;

const TRACK_LABELS: Record<string, string> = {
  ai: "AI",
  cs: "Computer Science",
  marketing: "Marketing",
  finance: "Finance",
  startups: "Startups",
};

const HYPERBOLE_RE =
  /\b(best|leading|world-class|top-rated|number one|award-winning)\b/i;

type PublicArticleRow = {
  slug: string;
  title: string;
  excerpt: string | null;
};

type PublicModuleRow = {
  slug: string;
  title: string;
  track: string;
};

function cleanInline(text: string): string {
  return text.replace(/\s+/g, " ").replace(/[[\]]/g, "").trim();
}

async function fetchDynamicContent(): Promise<{
  articles: PublicArticleRow[];
  modules: PublicModuleRow[];
}> {
  if (!hasSupabaseEnv) return { articles: [], modules: [] };

  try {
    // Stateless anon client so this route stays ISR-cacheable without reading cookies().
    const supabase = createClient(supabaseUrl, supabaseAnonKey, {
      auth: { persistSession: false },
    });

    const [{ data: articles }, { data: modules }] = await Promise.all([
      supabase
        .from("articles")
        .select("slug, title, excerpt")
        .eq("published", true)
        .order("published_at", { ascending: false })
        .limit(30),
      supabase
        .from("learn_modules")
        .select("slug, title, track")
        .eq("published", true)
        .order("track")
        .order("order_index")
        .limit(40),
    ]);

    return {
      articles: (articles as PublicArticleRow[] | null) ?? [],
      modules: (modules as PublicModuleRow[] | null) ?? [],
    };
  } catch {
    return { articles: [], modules: [] };
  }
}

export async function GET() {
  const { articles, modules } = await fetchDynamicContent();

  const headerAndCore = [
    "# Axiom Pathways",
    "",
    `> 501(c)(3) nonprofit (${ORG_LEGAL_NAME}, EIN ${ORG_EIN}) placing high school and early-college students into real startup internships through a free daily internship feed, hand-matched founder introductions, and practical skills tracks.`,
    "",
    `Axiom Pathways operates ${BASE} as the student application portal, daily internship aggregator, skills library, and publication for ${ORG_LEGAL_NAME} (parent site: ${ORG_PARENT_URL}). Students apply once at $0 cost with no GPA cutoff or resume screen, every application is read by a human co-founder (Matthew Park or Frank Niu) with a response within 14 days, and under-18 placements require parent or guardian sign-off.`,
    "",
    "## Core Pages",
    "",
    `- [Home](${BASE}/): Overview of the student startup network, application paths, live internship feed count, and FAQ.`,
    `- [Apply](${BASE}/apply): Submit one free application to be hand-matched with startups in the Axiom Pathways network.`,
    `- [Internship Feed](${BASE}/internships): Open, daily-refreshed feed of summer, fall, winter, and spring student internships across AI, Computer Science, Marketing, Finance, Design, and Startups.`,
    `- [Learn](${BASE}/learn): Free, practical skills tracks in AI, Computer Science, Marketing, Finance, and Startups built around shipping projects.`,
    `- [Articles](${BASE}/articles): Guides and notes on landing startup internships, what founders look for, and building Axiom Pathways.`,
    `- [How Internships Work](${BASE}/about/internships): Plain-language guide to the open feed, human application review, 14-day turnaround, and placement mechanics.`,
    `- [About Learn](${BASE}/about/learn): Explanation of the free skills tracks, what each covers, and how they pair with applying.`,
    "",
    "## Startup Network",
    "",
    `Eight partner startups currently listed in the Axiom Pathways network (${BASE}/):`,
    "",
    ...startups.map((startup) => {
      const ycTag = startup.yc ? ` (${startup.yc})` : "";
      const meta = startup.meta.replace(/\s*·\s*/g, ", ");
      return `- ${startup.name}${ycTag}: ${meta}.`;
    }),
    "",
    "## Careers at Axiom Pathways",
    "",
    `- [All Open Volunteer Roles](${BASE}/careers): Student-run nonprofit team positions across engineering, chapters, partnerships, curriculum, brand, and operations.`,
    ...OPEN_ROLES.map((role) => {
      const commitment = role.commitment
        .replace(/–/g, "-")
        .replace(/\s*·\s*/g, ", ");
      const team = role.team.replace(/\s*·\s*/g, " - ");
      return `- [${role.title}](${BASE}/careers/${role.slug}): ${team}, ${commitment}, ${role.location}.`;
    }),
  ].join("\n");

  const optionalSection = [
    "",
    "## Optional",
    "",
    `- [Contact](${BASE}/contact): Direct links to co-founders Matthew Park and Frank Niu.`,
    `- [Social](${BASE}/social): Official Axiom Pathways and founder social profiles.`,
    `- [Privacy Policy](${BASE}/privacy): Data collection, under-18 protections, third-party processors, and 30-day deletion policy.`,
    `- [Terms of Service](${BASE}/terms): Eligibility (13+, guardian consent under 18), introduction-only role, and startup rules.`,
    `- [Cookie Policy](${BASE}/cookies): Essential session cookies, optional Vercel Analytics and PostHog, and minor-safe analytics defaults.`,
    `- [Parent Organization](${ORG_PARENT_URL}/): ${ORG_LEGAL_NAME} 501(c)(3) nonprofit homepage (EIN ${ORG_EIN}).`,
    `- [Candid Profile](${ORG_CANDID_URL}): Public 501(c)(3) transparency record for ${ORG_LEGAL_NAME}.`,
    `- [XML Sitemap](${BASE}/sitemap.xml): Machine-readable index of public pages, open roles, articles, and learn modules.`,
    "",
  ].join("\n");

  const dynamicParts: string[] = [];
  let remainingBudget =
    MAX_CHARS - headerAndCore.length - optionalSection.length - 64;

  const appendSection = (heading: string, lines: string[]) => {
    if (lines.length === 0 || remainingBudget <= heading.length + 10) return;
    const block: string[] = ["", heading, ""];
    let used = heading.length + 3;
    for (const line of lines) {
      if (used + line.length + 1 > remainingBudget) break;
      block.push(line);
      used += line.length + 1;
    }
    if (block.length > 3) {
      dynamicParts.push(block.join("\n"));
      remainingBudget -= used;
    }
  };

  const moduleLines = modules
    .filter((mod) => !HYPERBOLE_RE.test(mod.title))
    .map((mod) => {
      const trackLabel = TRACK_LABELS[mod.track] ?? mod.track;
      return `- [${cleanInline(mod.title)}](${BASE}/learn/${mod.slug}): ${trackLabel} track module.`;
    });

  const articleLines = articles
    .filter((article) => !HYPERBOLE_RE.test(article.title))
    .map((article) => {
      const title = cleanInline(article.title);
      const excerpt = article.excerpt ? cleanInline(article.excerpt) : "";
      if (excerpt && !HYPERBOLE_RE.test(excerpt)) {
        const short =
          excerpt.length > 140 ? `${excerpt.slice(0, 137)}...` : excerpt;
        return `- [${title}](${BASE}/articles/${article.slug}): ${short}`;
      }
      return `- [${title}](${BASE}/articles/${article.slug})`;
    });

  appendSection("## Learn Modules", moduleLines);
  appendSection("## Recent Articles", articleLines);

  const body = `${headerAndCore}${dynamicParts.join("")}${optionalSection}`;

  return new Response(body, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
