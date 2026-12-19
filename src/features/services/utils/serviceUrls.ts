/** Database-provided links may be external HTTP(S) URLs or local absolute paths. */
export function serviceUrl(value: unknown): string | undefined {
  if (typeof value !== "string") return;
  const url = value.trim();
  if (!url || /[\s\\]/.test(url)) return;
  if (url.startsWith("/") && !url.startsWith("//")) return url;
  if (!/^https?:\/\//i.test(url)) return;
  try {
    const parsed = new URL(url);
    if (parsed.hostname) return url;
  } catch {
    return;
  }
}

export function photoUrls(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return [...new Set(value.map(serviceUrl).filter((url): url is string => !!url))];
}
