import type { Metadata } from "next";
import { redirect } from "next/navigation";

export const metadata: Metadata = {
  title: "Sign up",
  robots: { index: false, follow: false },
};

/**
 * Sign-up moved into the application flow: Get started → /onboarding → the
 * gate inside the application is where the account gets created. This route
 * survives only for old links.
 */
export default function SignupPage() {
  redirect("/");
}
