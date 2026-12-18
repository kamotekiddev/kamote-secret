/**
 * The one public address search engines and shared links should use, from the
 * SITE_URL environment variable. next.config.js fails a production build without it;
 * the localhost fallback only applies in development.
 */
export const SITE_URL = new URL(process.env.SITE_URL ?? "http://localhost:3000").origin;
export const SITE_NAME = "SecuKey Vault";
export const SITE_DESCRIPTION =
  "A personal vault for passwords and recovery phrases. Your login opens the app; your secret phrase unlocks each secret.";
export const GRAPHITE_GROUND = "#1B1D21";

/** Where privacy and account-deletion requests go. Set CONTACT_EMAIL to override it. */
export const CONTACT_EMAIL =
  process.env.CONTACT_EMAIL?.trim() || "kamotekiddev@gmail.com";
