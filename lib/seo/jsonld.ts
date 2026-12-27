import {
  DISCORD_INVITE_URL,
  ORG_CANDID_URL,
  ORG_EIN,
  ORG_LEGAL_NAME,
  ORG_PARENT_URL,
} from "@/lib/org";
import { founders } from "@/lib/site-data";

export const CANONICAL_SITE_URL = "https://www.axiomapply.com";
export const ORG_ID = `${ORG_PARENT_URL}/#organization`;
export const WEBSITE_ID = `${CANONICAL_SITE_URL}/#website`;
export const ORG_LOGO_URL = `${CANONICAL_SITE_URL}/axiom-mark-256.png`;
export const DEFAULT_OG_IMAGE_URL = `${CANONICAL_SITE_URL}/opengraph-image`;

const LEARN_TRACK_LABELS: Record<string, string> = {
  ai: "AI",
  cs: "Computer Science",
  marketing: "Marketing",
  finance: "Finance",
  startups: "Startups",
};

export type FaqItem = { question: string; answer: string };
export type BreadcrumbItem = { name: string; path: string };

function toCanonicalUrl(path: string): string {
  if (path.startsWith("https://") || path.startsWith("http://")) return path;
  if (!path || path === "/") return `${CANONICAL_SITE_URL}/`;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${CANONICAL_SITE_URL}${normalized.replace(/\/+$/, "")}`;
}

/**
 * Escapes characters that can terminate a <script> block or break inline HTML
 * parsers (`</script>`, `<!--`, U+2028, U+2029) while staying valid JSON.
 */
export function serializeJsonLd(data: Record<string, unknown>): string {
  return JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

/**
 * Root @graph emitted once in app/layout.tsx:
 * - Organization + NGO anchored to parent nonprofit @id `https://www.axiompathways.org/#organization`
 * - WebSite anchored to `https://www.axiomapply.com/#website` with SearchAction
 */
export function buildRootGraphJsonLd(): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "NGO"],
        "@id": ORG_ID,
        name: "Axiom Pathways",
        legalName: ORG_LEGAL_NAME,
        alternateName: "Axiom",
        url: ORG_PARENT_URL,
        taxID: ORG_EIN,
        nonprofitStatus: "https://schema.org/Nonprofit501c3",
        description:
          "A 501(c)(3) nonprofit placing high school and early-college students into real startup internships, selected for what they have shipped rather than credentials.",
        logo: {
          "@type": "ImageObject",
          url: ORG_LOGO_URL,
          width: 256,
          height: 256,
        },
        image: DEFAULT_OG_IMAGE_URL,
        email: "mailto:matthew@axiompathways.org",
        founder: founders.map((founder) => ({
          "@type": "Person",
          name: founder.name,
          jobTitle: founder.role,
          sameAs: founder.links.map((link) => link.url),
        })),
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "admissions and partnerships",
          email: "matthew@axiompathways.org",
          url: toCanonicalUrl("/contact"),
        },
        sameAs: [
          ORG_PARENT_URL,
          CANONICAL_SITE_URL,
          ORG_CANDID_URL,
          "https://www.instagram.com/axiompathways/",
          "https://www.linkedin.com/company/axiom-pathways/",
          DISCORD_INVITE_URL,
        ],
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: `${CANONICAL_SITE_URL}/`,
        name: "Axiom Pathways",
        alternateName: "Axiom Apply",
        inLanguage: "en-US",
        description:
          "Student application portal, daily internship feed, free practical skills tracks, and articles from Axiom Pathways Inc.",
        publisher: { "@id": ORG_ID },
        potentialAction: {
          "@type": "SearchAction",
          target: {
            "@type": "EntryPoint",
            urlTemplate: `${CANONICAL_SITE_URL}/internships?q={search_term_string}`,
          },
          "query-input": "required name=search_term_string",
        },
      },
    ],
  };
}

/** FAQPage structured data synced 1:1 with visible FAQ copy. */
export function buildFaqJsonLd(
  items: ReadonlyArray<FaqItem>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${CANONICAL_SITE_URL}/#faq`,
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

/**
 * Article structured data for /articles/[slug].
 * Attributes to a Person only when an explicit authorName is provided;
 * otherwise falls back to the parent Organization @id.
 */
export function buildArticleJsonLd(input: {
  slug: string;
  title: string;
  description?: string | null;
  publishedAt?: string | null;
  updatedAt?: string | null;
  authorName?: string | null;
  imageUrl?: string | null;
}): Record<string, unknown> {
  const url = toCanonicalUrl(`/articles/${input.slug}`);
  const description = input.description?.trim() || undefined;
  const publishedAt = input.publishedAt?.trim() || undefined;
  const updatedAt = input.updatedAt?.trim() || publishedAt;
  const authorName = input.authorName?.trim() || undefined;
  const imageUrl = input.imageUrl?.trim()
    ? toCanonicalUrl(input.imageUrl.trim())
    : DEFAULT_OG_IMAGE_URL;

  return {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${url}#article`,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
    },
    headline: input.title,
    ...(description ? { description } : {}),
    image: [imageUrl],
    ...(publishedAt ? { datePublished: publishedAt } : {}),
    ...(updatedAt ? { dateModified: updatedAt } : {}),
    author: authorName
      ? { "@type": "Person", name: authorName }
      : { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": WEBSITE_ID },
    inLanguage: "en-US",
    isAccessibleForFree: true,
  };
}

/**
 * LearningResource structured data for /learn/[slug], linked upward to its
 * parent track represented as a free Course.
 */
export function buildLearningResourceJsonLd(input: {
  slug: string;
  title: string;
  description?: string | null;
  track?: string | null;
  durationMinutes?: number | null;
}): Record<string, unknown> {
  const url = toCanonicalUrl(`/learn/${input.slug}`);
  const trackKey = input.track?.trim().toLowerCase() || undefined;
  const trackLabel = trackKey
    ? (LEARN_TRACK_LABELS[trackKey] ?? input.track!.trim())
    : undefined;
  const description =
    input.description?.trim() ||
    (trackLabel
      ? `An Axiom Pathways ${trackLabel} skills module for high school and early-college students preparing for startup internships.`
      : "A free Axiom Pathways skills module for high school and early-college students preparing for startup internships.");
  const hasDuration =
    typeof input.durationMinutes === "number" &&
    Number.isFinite(input.durationMinutes) &&
    input.durationMinutes > 0;

  return {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    "@id": `${url}#learning-resource`,
    name: input.title,
    description,
    url,
    learningResourceType: "module",
    educationalLevel: ["High School", "Early College"],
    ...(trackLabel ? { teaches: trackLabel } : {}),
    ...(hasDuration
      ? { timeRequired: `PT${Math.round(input.durationMinutes!)}M` }
      : {}),
    isAccessibleForFree: true,
    inLanguage: "en-US",
    provider: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf:
      trackKey && trackLabel
        ? {
            "@type": "Course",
            "@id": `${CANONICAL_SITE_URL}/learn#${trackKey}`,
            name: `Axiom Pathways ${trackLabel} Track`,
            description: `Free practical ${trackLabel} skills track built around shipping projects for startup internships.`,
            url: toCanonicalUrl("/learn"),
            isAccessibleForFree: true,
            provider: { "@id": ORG_ID },
          }
        : { "@id": WEBSITE_ID },
  };
}

/** BreadcrumbList structured data for public sub-pages. */
export function buildBreadcrumbJsonLd(
  items: ReadonlyArray<BreadcrumbItem>,
): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: toCanonicalUrl(item.path),
    })),
  };
}
