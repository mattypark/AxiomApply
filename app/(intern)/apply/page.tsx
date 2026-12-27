import type { Metadata } from "next";
import Link from "next/link";
import { InternApplication } from "@/components/apply/InternApplication";
import { JsonLd } from "@/components/seo/JsonLd";
import { getProfile, getUser } from "@/lib/auth";
import { buildBreadcrumbJsonLd } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/site-url";

const APPLY_TITLE = "Apply for Free Startup Internships";
const APPLY_DESCRIPTION =
  "Submit one free application to Axiom Pathways to get matched with hiring early-stage startups. No GPA cutoff, human-reviewed with an answer in 14 days.";

export const metadata: Metadata = {
  title: APPLY_TITLE,
  description: APPLY_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/apply") },
  openGraph: {
    title: `${APPLY_TITLE} | Axiom`,
    description: APPLY_DESCRIPTION,
    url: canonicalUrl("/apply"),
  },
  twitter: {
    card: "summary_large_image",
    title: `${APPLY_TITLE} | Axiom`,
    description: APPLY_DESCRIPTION,
  },
};

/**
 * The intern application, inside the workspace shell.
 *
 * It lives in the (intern) group on purpose: the rail, header and account
 * chrome stay put, so applying is a destination within the product rather
 * than a page that replaces it. `chrome="embedded"` tells the engine to drop
 * its own rail and scroll containers and flow with the page instead.
 */
export default async function ApplyPage() {
  const user = await getUser();
  const profile = user ? await getProfile() : null;

  return (
    <main className="mx-auto flex w-full max-w-[68rem] flex-col gap-6 py-4">
      <JsonLd
        data={buildBreadcrumbJsonLd([
          { name: "Home", path: "/" },
          { name: "Apply", path: "/apply" },
        ])}
      />
      <header className="max-w-3xl">
        <span className="kicker">Student Internship Application</span>
        <h1 className="mt-2 text-[clamp(1.8rem,4.5vw,2.6rem)] font-semibold tracking-tight text-ink">
          Apply for free startup internships.
        </h1>
        <p className="mt-2 max-w-[58ch] text-[0.98rem] leading-relaxed text-muted">
          One free application puts your work in front of hiring early-stage
          startup founders in the Axiom Pathways network. No GPA cutoff, about
          seven minutes to finish, and a person reads every submission with an
          answer within 14 days.
        </p>
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.88rem]">
          <Link
            href="/about/internships"
            className="font-medium text-forest transition-colors hover:text-forest-deep"
          >
            Read how startup placement works →
          </Link>
          <Link
            href="/internships"
            className="font-medium text-muted transition-colors hover:text-ink"
          >
            Browse the open internship feed →
          </Link>
        </div>
      </header>

      <InternApplication
        chrome="embedded"
        returnTo="/apply"
        backHref={user ? "/home" : "/"}
        prefill={{
          name: profile?.display_name ?? undefined,
          email: user?.email ?? undefined,
          isSignedIn: Boolean(user),
        }}
      />
    </main>
  );
}
