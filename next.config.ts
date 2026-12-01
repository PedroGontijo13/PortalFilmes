import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Pin the root to this project (a lockfile higher up would otherwise win).
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
