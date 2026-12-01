import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: [
    "@dpms/config",
    "@dpms/schemas",
    "@dpms/db",
    "@dpms/services",
    "@dpms/api-client",
    "@dpms/ui",
  ],
};

export default nextConfig;
