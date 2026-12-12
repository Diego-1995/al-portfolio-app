import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  turbopack: {
    root: process.cwd(),
  },
  async rewrites() {
    // Pannello TinaCMS: /admin -> public/admin/index.html
    return [{ source: "/admin", destination: "/admin/index.html" }];
  },
};

export default nextConfig;
