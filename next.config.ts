import type { NextConfig } from "next";

const DEFAULT_R2_ORIGIN = "https://pub-19c818fb7b514e2d8a3293912ad5e0da.r2.dev";

function getR2Origin(): string {
  const raw = process.env.S3_PUBLIC_URL?.trim();
  if (!raw) return DEFAULT_R2_ORIGIN;
  try {
    return new URL(raw).origin;
  } catch {
    return DEFAULT_R2_ORIGIN;
  }
}

const r2Origin = getR2Origin();
const r2Host = new URL(r2Origin).hostname;

const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline'",
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob: ${r2Origin}`,
  `connect-src 'self' ${r2Origin}`,
  `frame-src 'self' ${r2Origin}`,
  "worker-src 'self' blob:",
  "font-src 'self' data:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'self'",
];

const securityHeaders = [
  {
    key: "X-Content-Type-Options",
    value: "nosniff",
  },
  {
    key: "X-Frame-Options",
    value: "SAMEORIGIN",
  },
  {
    key: "Referrer-Policy",
    value: "strict-origin-when-cross-origin",
  },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
  {
    key: "Content-Security-Policy",
    value: cspDirectives.join("; "),
  },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: r2Host,
      },
      {
        protocol: "https",
        hostname: "pub-19c818fb7b514e2d8a3293912ad5e0da.r2.dev",
      },
    ],
  },
  async headers() {
    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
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
