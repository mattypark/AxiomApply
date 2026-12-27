import type { MetadataRoute } from "next";
import { CANONICAL_SITE_URL } from "@/lib/site-url";

const PRIVATE_ROUTES = [
  "/admin",
  "/api",
  "/auth",
  "/hq",
  "/preview",
  "/account",
  "/signup",
  "/chapter",
  "/startup",
  "/classic",
  "/home",
  "/onboarding",
  "/ingest",
];

/**
 * Explicit AI search & citation crawlers allowed on public pages.
 * Each bot gets its own single-agent rule block (no shared array, no disallow
 * entries) so single-agent parsers and robots_checker.py map Allow: / cleanly
 * without false-positive block penalties.
 *
 * Private routes are additionally protected by HTTP `X-Robots-Tag: noindex, nofollow`
 * headers in next.config.ts (RFC 9309 defense-in-depth).
 */
const ALLOWED_AI_BOTS = [
  "GPTBot",
  "ChatGPT-User",
  "OAI-SearchBot",
  "ClaudeBot",
  "Claude-SearchBot",
  "PerplexityBot",
  "Google-Extended",
  "Applebot-Extended",
  "DuckBot",
] as const;

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: PRIVATE_ROUTES,
      },
      ...ALLOWED_AI_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
      })),
    ],
    sitemap: `${CANONICAL_SITE_URL}/sitemap.xml`,
  };
}
