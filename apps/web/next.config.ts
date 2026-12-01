import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: { unoptimized: true },
  serverExternalPackages: [
    "files-sdk",
    "@aws-sdk/client-s3",
    "@aws-sdk/s3-presigned-post",
    "@aws-sdk/s3-request-presigner",
  ],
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
