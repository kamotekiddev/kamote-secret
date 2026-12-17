/** The one public address. The old vercel.app addresses send visitors here. */
const SITE_URL = "https://secukey-vault.kamote.dev";
const OLD_HOSTS = ["kamote-secret.vercel.app", "secukey-vault.vercel.app"];

/** @type {import('next').NextConfig} */
const nextConfig = {
  redirects: async () => [
    // Exact hosts only: preview deployments (secukey-vault-<hash>-….vercel.app) keep working.
    ...OLD_HOSTS.map((host) => ({
      source: "/:path*",
      has: [{ type: "host", value: host }],
      destination: `${SITE_URL}/:path*`,
      permanent: true,
    })),
    { source: "/", destination: "/sign-in", permanent: false },
  ],
};

module.exports = nextConfig;
