const STORAGE_PATH = "/storage/v1/object/public/";

function getPublicStorageBase(projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL): string | null {
  if (!projectUrl) return null;
  try {
    const parsed = new URL(STORAGE_PATH, projectUrl);
    return parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

export function buildStorageUrl(
  objectPath: string,
  projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL,
): string {
  const base = getPublicStorageBase(projectUrl);
  const cleanPath = objectPath.replace(/^\/+/, "");
  return base ? `${base}${cleanPath}` : "";
}

export function normalizeStorageUrl(
  src: string,
  projectUrl = process.env.NEXT_PUBLIC_SUPABASE_URL,
): string | null {
  const base = getPublicStorageBase(projectUrl);
  if (!base) return null;
  try {
    const parsed = new URL(src);
    parsed.pathname = parsed.pathname.replace(/^\/{2,}/, "/");
    return parsed.href.startsWith(base) ? parsed.href : null;
  } catch {
    return null;
  }
}

export function getOptimizedImageSources(
  src: string,
  width: number,
  options: { fit?: "cover" | "inside"; quality?: number; projectUrl?: string } = {},
): { src: string; fallbackSrc?: string } {
  const normalized = normalizeStorageUrl(src, options.projectUrl);
  if (!normalized) return { src };

  const params = new URLSearchParams({
    url: normalized,
    w: String(width),
    q: String(options.quality ?? 75),
  });
  if (options.fit === "inside") params.set("fit", "inside");

  return {
    src: `/api/image?${params.toString()}`,
    fallbackSrc: normalized,
  };
}
