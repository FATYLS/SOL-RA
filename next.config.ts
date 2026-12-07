import type { NextConfig } from "next";

// STATIC_EXPORT=1 produit un site 100 % statique dans out/ (aperçu, hébergement simple).
const nextConfig: NextConfig = {
  reactStrictMode: true,
  output: process.env.STATIC_EXPORT ? "export" : undefined,
  trailingSlash: Boolean(process.env.STATIC_EXPORT),
};

export default nextConfig;
