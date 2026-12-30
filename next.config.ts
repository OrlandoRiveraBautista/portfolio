import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next only serves listed qualities. 90 keeps the hero portrait crisp.
  images: { qualities: [75, 90] },

  // Pages live under app/[lang]. English is served without a prefix.
  async redirects() {
    return [
      { source: "/en", destination: "/", permanent: true },
      { source: "/en/:path*", destination: "/:path*", permanent: true },
    ];
  },
  async rewrites() {
    return {
      beforeFiles: [],
      afterFiles: [
        { source: "/", destination: "/en" },
        { source: "/:path((?!es$|es/|en$|en/|api/|og/|_next/).*)", destination: "/en/:path" },
      ],
      fallback: [],
    };
  },
};

export default nextConfig;
