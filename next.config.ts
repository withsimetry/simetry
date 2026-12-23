import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
    // `app/global-not-found.tsx`: the root layout sits under `[lang]`.
    globalNotFound: true,
  },
  cacheComponents: true,
  partialPrefetching: true,
  reactCompiler: true,
  // `/landing` was a second copy of the home page: one address only.
  redirects: async () => [
    { source: "/landing", destination: "/", permanent: true },
    { source: "/:lang(id|ms)/landing", destination: "/:lang", permanent: true },
  ],
  // An address with a dot that is no file (`/old.html`) would reach `[lang]` and
  // show Next's bare 404. This sends it to ours; real files are served first.
  rewrites: async () => ({
    beforeFiles: [],
    afterFiles: [{ source: "/:path(.*\\..*)", destination: "/_/missing/page" }],
    fallback: [],
  }),
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
