/**
 * Legal identity of the organization.
 *
 * The EIN is the nonprofit's federal tax ID. It belongs in the footer, on
 * legal documents, in structured data, and in CAN-SPAM email footers so
 * students, parents, schools, and grant reviewers can verify 501(c)(3) status.
 */
export const ORG_LEGAL_NAME = "Axiom Pathways Inc.";

export const ORG_EIN = process.env.NEXT_PUBLIC_ORG_EIN?.trim() || "42-2594799";

/** "EIN 42-2594799" */
export function einLine(): string {
  return `EIN ${ORG_EIN}`;
}

/**
 * The community Discord. Declared once here because it appears on the welcome
 * page, in the intern workspace, in structured data, and in the footer.
 */
export const DISCORD_INVITE_URL = "https://discord.gg/umTRygVNVF";

/** Parent 501(c)(3) nonprofit homepage. */
export const ORG_PARENT_URL = "https://www.axiompathways.org";

/** Public Candid (GuideStar) transparency profile for Axiom Pathways Inc. */
export const ORG_CANDID_URL =
  "https://app.candid.org/profile/16669951/axiom-pathways-inc-42-2594799";
