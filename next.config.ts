import type { NextConfig } from "next";

// Where the Spring Boot server runs. The browser never talks to it directly:
// Next.js forwards /api/* there, so the API looks like it lives on this site.
// That means no CORS, and the session cookie is a normal same-site cookie.
const API_URL = process.env.API_URL ?? "http://localhost:8080";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async rewrites() {
    return [{ source: "/api/:path*", destination: `${API_URL}/api/:path*` }];
  },
};

export default nextConfig;
