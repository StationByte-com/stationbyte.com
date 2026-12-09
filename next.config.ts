import type { NextConfig } from "next";
import createNextIntlPlugin from "next-intl/plugin";
import { defaultLocale, locales } from "./src/i18n/locales";

// Typed message keys come from the English source; every other language must match it (npm run i18n:check).
const withNextIntl = createNextIntlPlugin({ experimental: { createMessagesDeclaration: "./messages/en.json" } });

// Sent with every response. The CSP covers what needs no nonces (framing, <base>, plugins, form targets, mixed
// content); a script-src policy would need nonces for Next's inline runtime scripts, a separate change.
const csp = ["base-uri 'self'", "form-action 'self'", "frame-ancestors 'none'", "object-src 'none'", "upgrade-insecure-requests"].join("; ");
const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
  { key: "Strict-Transport-Security", value: "max-age=63072000" },
];

// Prefixed languages, as a path-to-regexp group, for redirects that keep the language: "es|pt-br|…".
const prefixed = locales.filter((l) => l !== defaultLocale).join("|");

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // The root layout is app/[locale]/layout.tsx; URLs outside every route get app/global-not-found.tsx.
  experimental: { globalNotFound: true },
  // Self-contained server for the Docker image (Dockerfile.production): config is baked in at build time.
  output: "standalone",
  // Pin the project root; a stray lockfile higher up the disk otherwise makes Next guess wrong.
  turbopack: { root: process.cwd() },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'stationbyte.com',
        port: '',
        pathname: '/images/**',
      },
    ],
  },
  // English has no prefix; /en URLs are permanent duplicates of the unprefixed ones.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
      // Calenspot was called SkedEz until 2026-11-23: keep old case-study links, screenshots and social cards working.
      { source: "/work/skedez", destination: "/work/calenspot", permanent: true },
      { source: `/:locale(${prefixed})/work/skedez`, destination: "/:locale/work/calenspot", permanent: true },
      { source: "/images/skedez-:shot(desktop|mobile).webp", destination: "/images/calenspot-:shot.webp", permanent: true },
      { source: "/og/skedez.jpg", destination: "/og/calenspot.jpg", permanent: true },
      { source: `/og/:locale(${prefixed})/skedez.jpg`, destination: "/og/:locale/calenspot.jpg", permanent: true },
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default withNextIntl(nextConfig);
