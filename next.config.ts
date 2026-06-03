import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  trailingSlash: true,
  images: {
    unoptimized: true,
  },
  basePath: '/tebostudio',
  assetPrefix: '/tebostudio/',
};

export default nextConfig;
