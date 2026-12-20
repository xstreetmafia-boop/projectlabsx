import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // the demo pages in public/demos, served without the .html
  async rewrites() {
    return [{ source: "/demos/:name([a-z0-9-]+)", destination: "/demos/:name.html" }];
  },
  // they are concepts with sample brands and data, so keep them out of search results
  async headers() {
    return [{ source: "/demos/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex" }] }];
  },
};

export default nextConfig;
