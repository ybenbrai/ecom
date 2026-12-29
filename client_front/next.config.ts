import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Self-hosting: the browser only talks to this site, which passes /backend on to the API.
  async rewrites() {
    const backend = process.env.INTERNAL_API_URL;
    return backend ? [{ source: "/backend/:path*", destination: `${backend}/:path*` }] : [];
  },
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "picsum.photos",
        port: "",
        pathname: "/**",
      },
    ],
  },
};

export default nextConfig;
