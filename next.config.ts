import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true, // Disable image optimization for static export
  },
 
  typescript: {
    ignoreBuildErrors: true,
  }
};


export default nextConfig;
