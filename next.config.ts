import type { NextConfig } from "next";

function parseStorageUrl(value?: string) {
  if (!value) return null;
  try {
    const url = new URL(value);
    return url.protocol === "https:" ? url : null;
  } catch {
    return null;
  }
}

const storage = parseStorageUrl(process.env.NEXT_PUBLIC_SUPABASE_URL);

const nextConfig: NextConfig = {
  images: {
    remotePatterns: storage
      ? [
          {
            protocol: "https",
            hostname: storage.hostname,
            port: storage.port,
            pathname: "/storage/v1/object/public/**",
          },
        ]
      : [],
    imageSizes: [32, 48, 64, 96, 128, 176, 256, 352, 384, 480],
  },
};

export default nextConfig;
