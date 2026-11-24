import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: "/getting-there", destination: "/map-parking", permanent: true }];
  },
};

export default nextConfig;
