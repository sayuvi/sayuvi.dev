import type { NextConfig } from "next";
import { buildCsp } from "./src/lib/security/csp";

const development = process.env.NODE_ENV === "development";

const securityHeaders = [
  { key: "Content-Security-Policy", value: buildCsp(development) },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Cross-Origin-Resource-Policy", value: "same-origin" },
  { key: "X-DNS-Prefetch-Control", value: "off" },
  { key: "X-Permitted-Cross-Domain-Policies", value: "none" },
  {
    key: "Permissions-Policy",
    value: [
      "accelerometer=()",
      "autoplay=()",
      "browsing-topics=()",
      "camera=()",
      "display-capture=()",
      "geolocation=()",
      "gyroscope=()",
      "magnetometer=()",
      "microphone=()",
      "payment=()",
      "usb=()",
    ].join(", "),
  },
];

const nextConfig: NextConfig = {
  output: "standalone",
  allowedDevOrigins: ["http://192.168.88.252:3000"],
  agentRules: false,
  reactStrictMode: true,
  cacheComponents: true,
  partialPrefetching: true,
  experimental: { sri: { algorithm: "sha256" }, agentUpgrade: false },
  outputFileTracingIncludes: {
    "/reports/**": [
      "./content/reports/**/*",
      "./public/reports/**/*",
      "./node_modules/@fontsource/onest/files/onest-{latin,cyrillic}-600-normal.woff",
      "./node_modules/@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff",
    ],
  },
  poweredByHeader: false,
  productionBrowserSourceMaps: false,
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
