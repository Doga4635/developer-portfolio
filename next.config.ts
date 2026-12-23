import type { NextConfig } from "next";

const config: NextConfig = {
  // Keep private assets out of production server file traces.
  outputFileTracingExcludes: { "/*": ["./private-assets/**/*"] },
  // Preserve the hand-written AGENTS.md on dev server startup.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default config;
