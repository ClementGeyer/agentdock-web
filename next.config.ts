import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Agent instructions live in CLAUDE.md. Without these two flags, `next dev`
  // creates an AGENTS.md at the root on every start.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
