import type { NextConfig } from "next";

const projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const storage = projectUrl && new URL(projectUrl);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: storage && storage.protocol === "https:" ? [
      {
        protocol: "https",
        hostname: storage.hostname,
        port: storage.port,
        pathname: "/storage/v1/object/public/**",
      },
    ] : [],
    imageSizes: [32, 48, 64, 96, 128, 176, 256, 352, 384],
  },
};

export default nextConfig;
