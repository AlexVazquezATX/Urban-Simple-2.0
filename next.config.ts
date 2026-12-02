import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  // The MCP server's `playbooks` tool reads docs/playbooks/*.md at runtime;
  // make sure those files are traced into the serverless bundle for that route.
  outputFileTracingIncludes: {
    '/api/mcp': ['./docs/playbooks/**/*'],
  },
  // Fix workspace root detection - Next.js was detecting wrong root due to lockfile in parent directory
  // Explicitly set the Turbopack root to the current directory (urbansimple folder)
  turbopack: {
    root: path.resolve(__dirname),
  },
  experimental: {
    // next/font's Google Fonts fetch fails behind this machine's TLS setup
    // without system certificates (Bricolage Grotesque / Instrument Sans /
    // Spline Sans Mono are fetched at build time).
    turbopackUseSystemTlsCerts: true,
  },
  images: {
    // 55 is used for the darkened hero background on /walkthrough.
    qualities: [55, 75],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
  async redirects() {
    return [
      // Old WordPress URL redirects
      { source: '/cleaning-services', destination: '/landing#services', permanent: true },
      { source: '/cleaning-services/:path*', destination: '/landing#services', permanent: true },
      // /our-team is now a real page — no redirect needed
      { source: '/contact-us', destination: '/landing#contact', permanent: true },
      { source: '/why-us', destination: '/landing#why-us', permanent: true },
    ];
  },
  async rewrites() {
    return [
      {
        source: '/app/login',
        destination: '/login',
      },
    ];
  },
};

export default nextConfig;
