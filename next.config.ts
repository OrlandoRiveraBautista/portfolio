import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Next only serves listed qualities. 90 keeps the hero portrait crisp.
  images: { qualities: [75, 90] },
};

export default nextConfig;
