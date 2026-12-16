import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/foxmart",
  images: {
    unoptimized: true,
  },
  async redirects() {
    return [
      {
        source: "/",
        destination: "/foxmart",
        basePath: false,
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
