import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  {
    key: "Content-Security-Policy",
    value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'",
  },
  // Invitation tokens are part of the registration URL, so never leak the
  // full URL to third-party resources.
  { key: "Referrer-Policy", value: "no-referrer" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=31536000; includeSubDomains",
  },
];

const privateRoutes = [
  "/dashboard",
  "/clients",
  "/orders",
  "/employees",
  "/archive",
  "/settings",
];

const nextConfig: NextConfig = {
  /* config options here */
  poweredByHeader: false,
  experimental: {
    agentFeedback: true,
  },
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
  async headers() {
    const privateHeaders = [
      ...privateRoutes.flatMap((route) => [
        {
          source: route,
          has: [{ type: "cookie" as const, key: "session_token" }],
          headers: [{ key: "Cache-Control", value: "private, no-store" }],
        },
        {
          source: `${route}/:path*`,
          has: [{ type: "cookie" as const, key: "session_token" }],
          headers: [{ key: "Cache-Control", value: "private, no-store" }],
        },
      ]),
      {
        // The token is part of this URL; never cache the response.
        source: "/register/:path*",
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      },
    ];

    return [
      {
        source: "/:path*",
        headers: securityHeaders,
      },
      ...privateHeaders,
    ];
  },
};

export default nextConfig;
