import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  // Hide the floating "N" development indicator (it never appears in production anyway).
  devIndicators: false,
  async redirects() {
    return [
      // The site always uses an explicit locale in the URL (/en or /ar).
      { source: "/", destination: "/en", permanent: false },
    ];
  },
};

export default nextConfig;
