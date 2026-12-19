import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function nextConfig(phase: string): NextConfig {
  const isDev = phase === PHASE_DEVELOPMENT_SERVER;

  const contentSecurityPolicy = [
    "default-src 'self'",
    `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    "connect-src 'self'",
    "frame-ancestors 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self' mailto:",
  ].join("; ");

  return {
    distDir:
      process.env.NEXT_DIST_DIR || (isDev ? ".next-dev" : ".next"),
    compress: true,
    poweredByHeader: false,
    productionBrowserSourceMaps: false,
    compiler: {
      removeConsole: !isDev ? { exclude: ["error", "warn"] } : false,
    },
    experimental: {
      optimizePackageImports: ["lucide-react", "framer-motion"],
    },
    images: {
      unoptimized: true,
    },
    async headers() {
      const publicAssetHeaders = [
        {
          key: "Cross-Origin-Resource-Policy",
          value: "cross-origin",
        },
        {
          key: "Cache-Control",
          value: "public, max-age=2592000, stale-while-revalidate=86400",
        },
      ];

      return [
        {
          source: "/(.*)",
          headers: [
            {
              key: "Content-Security-Policy",
              value: contentSecurityPolicy,
            },
            {
              key: "Strict-Transport-Security",
              value: "max-age=63072000; includeSubDomains; preload",
            },
            {
              key: "X-Frame-Options",
              value: "SAMEORIGIN",
            },
            {
              key: "X-Content-Type-Options",
              value: "nosniff",
            },
            {
              key: "Referrer-Policy",
              value: "strict-origin-when-cross-origin",
            },
            {
              key: "Permissions-Policy",
              value:
                "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()",
            },
            {
              key: "Cross-Origin-Opener-Policy",
              value: "same-origin",
            },
            {
              key: "Cross-Origin-Resource-Policy",
              value: "same-origin",
            },
            {
              key: "X-DNS-Prefetch-Control",
              value: "on",
            },
            {
              key: "X-XSS-Protection",
              value: "0",
            },
          ],
        },
        {
          source: "/(opengraph-image|twitter-image)",
          headers: [
            {
              key: "Cross-Origin-Resource-Policy",
              value: "cross-origin",
            },
            {
              key: "Cache-Control",
              value: "public, max-age=86400, stale-while-revalidate=3600",
            },
          ],
        },
        {
          source: "/logo.png",
          headers: publicAssetHeaders,
        },
        {
          source: "/favicon.ico",
          headers: publicAssetHeaders,
        },
        {
          source: "/projects/:path*",
          headers: publicAssetHeaders,
        },
      ];
    },
    async redirects() {
      return [
        { source: "/home", destination: "/", permanent: true },
        {
          source: "/vadodara",
          destination: "/website-development-company-in-vadodara",
          permanent: true,
        },
        {
          source: "/location/vadodara",
          destination: "/website-development-company-in-vadodara",
          permanent: true,
        },
        {
          source: "/locations/vadodara",
          destination: "/website-development-company-in-vadodara",
          permanent: true,
        },
        {
          source: "/website-development-agency-in-vadodara",
          destination: "/website-development-company-in-vadodara",
          permanent: true,
        },
      ];
    },
  };
}
