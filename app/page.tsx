import type { Metadata } from "next";
import { ApplyBlock } from "@/components/home/ApplyBlock";
import { Bento } from "@/components/home/Bento";
import { Hero } from "@/components/home/Hero";
import { HomeFaq } from "@/components/home/HomeFaq";
import { HomeFooter } from "@/components/home/HomeFooter";
import { HomeNav } from "@/components/home/HomeNav";
import { Statement } from "@/components/home/Statement";
import { JsonLd } from "@/components/seo/JsonLd";
import { CookieBanner } from "@/components/welcome/CookieBanner";
import { getProfile, getUser } from "@/lib/auth";
import { HOME_FAQ_ITEMS } from "@/lib/home-faq";
import { getInternshipCount } from "@/lib/internship-count";
import { buildFaqJsonLd } from "@/lib/seo/jsonld";
import { canonicalUrl } from "@/lib/site-url";

const HOME_TITLE = "Free Startup Internships for Students | Axiom Pathways";
const HOME_DESCRIPTION =
  "Free nonprofit connecting high school and college students with early-stage startup internships. Apply once; founders review every applicant in 14 days.";

export const metadata: Metadata = {
  title: { absolute: HOME_TITLE },
  description: HOME_DESCRIPTION,
  alternates: { canonical: canonicalUrl("/") },
  openGraph: {
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
    url: canonicalUrl("/"),
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description: HOME_DESCRIPTION,
  },
};

/**
 * The home page, kept short on purpose — Moonshot's shape (moonshot.computer):
 * show the product, say what it does, a bento of the details, one way in,
 * four questions. Less scroll, less friction between arriving and applying.
 *
 * Signed-in users with a side already picked go to their home from the CTA.
 */
export default async function WelcomePage() {
  const [user, profile, internshipCount] = await Promise.all([
    getUser(),
    getProfile(),
    getInternshipCount(),
  ]);

  const ctaHref = !profile?.role
    ? "/onboarding"
    : profile.role === "startup"
      ? "/startup/home"
      : "/home";

  return (
    <div className="ms">
      <JsonLd data={buildFaqJsonLd(HOME_FAQ_ITEMS)} />
      <HomeNav ctaHref={ctaHref} signedIn={Boolean(user)} />
      <main>
        <Hero ctaHref={ctaHref} />
        <Statement />
        <Bento internshipCount={internshipCount} />
        <ApplyBlock />
        <HomeFaq />
      </main>
      <HomeFooter />
      <CookieBanner />
    </div>
  );
}
