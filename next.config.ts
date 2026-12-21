import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  // Plain files for GitHub Pages: every page is written once at build time and needs no server.
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
  // 'next dev' would write an AGENTS.md into the repository.
  agentRules: false,
  experimental: { agentUpgrade: false, globalNotFound: true },
};

export default nextConfig;
