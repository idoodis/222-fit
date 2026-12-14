import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Services and About pages are hidden while their content is being rewritten.
  // Remove these redirects to bring the pages back.
  async redirects() {
    return [
      { source: "/services", destination: "/", permanent: false },
      { source: "/services/:path*", destination: "/", permanent: false },
      { source: "/about", destination: "/", permanent: false },
      // Complimentary class offer has ended; send old ad/landing links to pricing.
      { source: "/group-training-free-class", destination: "/pricing", permanent: false },
    ];
  },
};

export default nextConfig;
