import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      { source: "/home", destination: "/", permanent: true },
      { source: "/about", destination: "/ourapproach", permanent: true },
      {
        source: "/services-1",
        destination: "/psychotherapy",
        permanent: true,
      },
      {
        source: "/faqs",
        destination: "/psychotherapy-faqs",
        permanent: true,
      },
      {
        source: "/partners-resources",
        destination: "/partners",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
