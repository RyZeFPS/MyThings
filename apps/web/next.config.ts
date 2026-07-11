import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["127.0.0.1"],
  reactStrictMode: true,
  transpilePackages: [
    "@mythings/api-client",
    "@mythings/demo-data",
    "@mythings/design-tokens",
    "@mythings/domain",
    "@mythings/schemas",
    "@mythings/ui-web",
  ],
  typedRoutes: true,
};

export default nextConfig;
