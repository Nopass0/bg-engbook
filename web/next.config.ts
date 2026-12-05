import type { NextConfig } from "next";
const config: NextConfig = {
  devIndicators: false,
  agentRules: false,
  experimental: { agentUpgrade: false, proxyTimeout: 120_000 },
  async rewrites() {
    const api = process.env.API_URL ?? "http://127.0.0.1:3100";
    return [
      {
        source: "/backend/:path((?!openapi(?:/|$)).*)",
        destination: api + "/:path",
      },
    ];
  },
};
export default config;
