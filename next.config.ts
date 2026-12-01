import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    // The image optimizer can't send the password proxy.ts asks for, so serve originals while the site is locked.
    unoptimized: Boolean(process.env.SITE_PASSWORD),
  },
};

export default nextConfig;
