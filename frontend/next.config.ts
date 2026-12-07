import type { NextConfig } from "next";
import { PHASE_PRODUCTION_BUILD, PHASE_PRODUCTION_SERVER } from "next/constants";

import { isDemoMode } from "./lib/demo-mode";

function httpApiUrl(value: string): URL {
  try {
    const url = new URL(value);
    if (["http:", "https:"].includes(url.protocol) &&
        !url.username && !url.password && !url.search && !url.hash) {
      return url;
    }
  } catch {
    // Keep invalid input (which could include credentials) out of build logs.
  }
  throw new Error("Use HTTP(S) API URLs without credentials, query strings or fragments.");
}

function checkProductionApiUrls() {
  const serverUrl = process.env.API_BASE_URL;
  const publicUrl = process.env.NEXT_PUBLIC_API_BASE_URL;
  if (!serverUrl || !publicUrl) {
    throw new Error("Set API_BASE_URL and NEXT_PUBLIC_API_BASE_URL before building or serving ClientFlow.");
  }
  httpApiUrl(serverUrl);
  if (publicUrl !== "/api") httpApiUrl(publicUrl);
}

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
  "/notifications",
  "/organizations",
];



const nextConfig: NextConfig = {
  /* config options here */
  devIndicators: false,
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
  async redirects() {
    if (!isDemoMode()) return [];
    return [
      "/register/:path*",
      "/verify-email/:path*",
      "/forgot-password",
      "/reset-password/:path*",
      "/confirm-email/:path*",
    ].map((source) => ({ source, destination: "/login", permanent: false }));
  },
  async rewrites() {
    if (process.env.NEXT_PUBLIC_API_BASE_URL !== "/api") return [];

    const serverUrl = process.env.API_BASE_URL;
    if (!serverUrl) throw new Error("Set API_BASE_URL to use same-origin API routing.");

    const destination = httpApiUrl(serverUrl).href.replace(/\/+$/, "");
    return {
      // Resolve local handlers, including /api/avatar, before proxying.
      fallback: [{ source: "/api/:path*", destination: `${destination}/:path*` }],
    };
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
      ...["register", "verify-email", "confirm-email", "reset-password"].map((route) => ({
        source: `/${route}/:token`,
        headers: [{ key: "Cache-Control", value: "private, no-store" }],
      })),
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

export default function config(phase: string): NextConfig {
  if (phase === PHASE_PRODUCTION_BUILD || phase === PHASE_PRODUCTION_SERVER) checkProductionApiUrls();
  return nextConfig;
}
