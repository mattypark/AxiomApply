"use client";

import { useEffect } from "react";
import Script from "next/script";
import { CONSENT_EVENT } from "./PostHogAnalytics";

const CONSENT_KEY = "ax_cookie_choice";
const VALID_GOOGLE_TAG_ID_RE = /^(G|AW|GT|DC)-[A-Z0-9-]+$/i;

function readTagId(value: string | undefined): string {
  const trimmed = value?.trim() ?? "";
  return VALID_GOOGLE_TAG_ID_RE.test(trimmed) ? trimmed : "";
}

const GA_MEASUREMENT_ID = readTagId(process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID);
const GOOGLE_ADS_ID = readTagId(process.env.NEXT_PUBLIC_GOOGLE_ADS_ID);
const GOOGLE_ADS_APPLY_LABEL =
  process.env.NEXT_PUBLIC_GOOGLE_ADS_APPLY_LABEL?.trim() ?? "";

const PRIMARY_TAG_ID = GA_MEASUREMENT_ID || GOOGLE_ADS_ID;

const LINKER_DOMAINS = [
  "axiompathways.org",
  "www.axiompathways.org",
  "axiomapply.com",
  "www.axiomapply.com",
  "apply.axiompathways.org",
] as const;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

/**
 * Minor-safe Google Tag (GA4 + Google Ad Grants conversion measurement).
 *
 * Renders nothing unless NEXT_PUBLIC_GA_MEASUREMENT_ID or
 * NEXT_PUBLIC_GOOGLE_ADS_ID is configured, keeping runtime overhead at zero
 * until Google Ad Grants domain approval and privacy notice updates are live.
 *
 * When enabled:
 * - Ad personalization and ad user data are permanently denied (Consent Mode v2)
 * - Google Signals and ad personalization signals are disabled
 * - Never mounts on /hq (guarded in SiteAnalytics.tsx)
 */
export function GoogleTag() {
  useEffect(() => {
    if (!PRIMARY_TAG_ID) return;

    const onChoice = (event: Event) => {
      const choice = (event as CustomEvent<string>).detail;
      window.gtag?.("consent", "update", {
        ad_storage: "denied",
        ad_user_data: "denied",
        ad_personalization: "denied",
        analytics_storage: choice === "all" ? "granted" : "denied",
      });
    };

    window.addEventListener(CONSENT_EVENT, onChoice);
    return () => {
      window.removeEventListener(CONSENT_EVENT, onChoice);
    };
  }, []);

  if (!PRIMARY_TAG_ID) return null;

  const configCommands: string[] = [];

  if (GA_MEASUREMENT_ID) {
    configCommands.push(
      `gtag('config', ${JSON.stringify(GA_MEASUREMENT_ID)}, { allow_google_signals: false, allow_ad_personalization_signals: false, linker: { domains: ${JSON.stringify(LINKER_DOMAINS)} } });`,
    );
  }

  if (GOOGLE_ADS_ID) {
    configCommands.push(
      `gtag('config', ${JSON.stringify(GOOGLE_ADS_ID)}, { allow_google_signals: false, allow_ad_personalization_signals: false, restricted_data_processing: true });`,
    );
  }

  const initScript = [
    "window.dataLayer = window.dataLayer || [];",
    "function gtag(){dataLayer.push(arguments);}",
    "window.gtag = gtag;",
    `var analyticsGranted = 'denied'; try { if (localStorage.getItem(${JSON.stringify(CONSENT_KEY)}) === 'all') analyticsGranted = 'granted'; } catch (e) {}`,
    "gtag('consent', 'default', { ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied', analytics_storage: analyticsGranted, wait_for_update: 500 });",
    "gtag('set', 'ads_data_redaction', true);",
    "gtag('set', 'url_passthrough', true);",
    "gtag('js', new Date());",
    ...configCommands,
  ].join("\n");

  return (
    <>
      <Script id="axiom-google-tag-init" strategy="afterInteractive">
        {initScript}
      </Script>
      <Script
        id="axiom-google-tag-src"
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(PRIMARY_TAG_ID)}`}
        strategy="afterInteractive"
      />
    </>
  );
}

/**
 * Fires a privacy-safe conversion event when an application is submitted.
 * Safe no-op until Google Tag env vars are configured and never fires on /hq.
 */
export function trackApplicationSubmitted(
  side: "intern" | "startup" | "chapter" | "career" = "intern",
): void {
  if (typeof window === "undefined") return;
  if (window.location.pathname.startsWith("/hq")) return;
  if (!PRIMARY_TAG_ID || typeof window.gtag !== "function") return;

  window.gtag("event", "application_submitted", {
    application_side: side,
    non_personalized_ads: true,
  });

  if (GOOGLE_ADS_ID && GOOGLE_ADS_APPLY_LABEL) {
    window.gtag("event", "conversion", {
      send_to: `${GOOGLE_ADS_ID}/${GOOGLE_ADS_APPLY_LABEL}`,
      non_personalized_ads: true,
    });
  }
}
