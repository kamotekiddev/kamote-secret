/**
 * The public address and the old hostnames that redirect to it come from the
 * environment, so changing either is a Vercel setting plus a redeploy, not a code change.
 *
 *   SITE_URL             https://secukey-vault.kamote.dev
 *   SITE_REDIRECT_HOSTS  kamote-secret.vercel.app,secukey-vault.vercel.app   (optional)
 */
function siteOrigin() {
  const value = process.env.SITE_URL;
  if (!value) {
    if (process.env.NODE_ENV === "production") {
      throw new Error("SITE_URL is not set. Add it in Vercel → Settings → Environment Variables.");
    }
    return null;
  }
  try {
    return new URL(value).origin;
  } catch {
    throw new Error(`SITE_URL is not a valid URL: "${value}"`);
  }
}

function hostRedirects() {
  const origin = siteOrigin();
  if (!origin) return [];
  const siteHost = new URL(origin).host;
  return (process.env.SITE_REDIRECT_HOSTS ?? "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter((host) => host && host !== siteHost)
    .map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: `${origin}/:path*`,
      permanent: true,
    }));
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects: async () => [
    ...hostRedirects(),
    { source: "/", destination: "/sign-in", permanent: false },
  ],
};

module.exports = nextConfig;
