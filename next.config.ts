import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep the shared AGENTS.md under manual control.
  agentRules: false,
  experimental: { agentUpgrade: false },
  poweredByHeader: false,
  headers: () => [
    {
      source: "/(.*)",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "DENY" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
        {
          key: "Permissions-Policy",
          value: "camera=(), microphone=(), geolocation=()",
        },
      ],
    },
  ],
};

export default nextConfig;
