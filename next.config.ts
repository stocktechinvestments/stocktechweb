import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/blogs/best-mutual-funds-to-invest-in-2025",
        destination: "/blogs/how-to-choose-a-mutual-fund",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
