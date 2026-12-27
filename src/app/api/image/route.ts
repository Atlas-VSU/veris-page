import { NextRequest, NextResponse } from "next/server";
import sharp from "sharp";

export const runtime = "nodejs";
export const maxDuration = 30;

const ALLOWED_WIDTHS = [128, 256, 384, 480, 640, 960, 1280] as const;
const MAX_SOURCE_BYTES = 25 * 1024 * 1024;
const FETCH_TIMEOUT_MS = 25_000;
const MAX_CONCURRENT_FETCHES = 4;
const CACHE_LIMIT = 60;

const cache = new Map<string, Buffer>();
const inflight = new Map<string, Promise<Buffer>>();
const queue: Array<() => void> = [];
let activeFetches = 0;

function getAllowedStoragePrefix(): string | null {
  const base = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (!base) return null;
  try {
    const parsed = new URL("/storage/v1/object/public/", base);
    return parsed.protocol === "https:" ? parsed.href : null;
  } catch {
    return null;
  }
}

function parseSourceUrl(raw: string | null): string | null {
  const prefix = getAllowedStoragePrefix();
  if (!raw || !prefix) return null;
  try {
    const url = new URL(raw);
    url.search = "";
    url.hash = "";
    url.pathname = url.pathname.replace(/^\/{2,}/, "/");
    return url.href.startsWith(prefix) ? url.href : null;
  } catch {
    return null;
  }
}

function resolveWidth(raw: string | null): number {
  const requested = Number(raw);
  if (!Number.isFinite(requested) || requested <= 0) return 384;
  return ALLOWED_WIDTHS.find((w) => w >= requested) ?? ALLOWED_WIDTHS[ALLOWED_WIDTHS.length - 1];
}

function resolveQuality(raw: string | null): number {
  const q = Number(raw);
  if (!Number.isFinite(q)) return 75;
  return Math.min(85, Math.max(60, Math.round(q)));
}

async function withConcurrency<T>(task: () => Promise<T>): Promise<T> {
  if (activeFetches >= MAX_CONCURRENT_FETCHES) {
    await new Promise<void>((resolve) => queue.push(resolve));
  }
  activeFetches += 1;
  try {
    return await task();
  } finally {
    activeFetches -= 1;
    queue.shift()?.();
  }
}

async function fetchSourceBuffer(url: string): Promise<Buffer> {
  return withConcurrency(async () => {
    const res = await fetch(url, {
      signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      redirect: "error",
    });
    if (!res.ok) throw new Error(`Upstream status ${res.status}`);

    const length = Number(res.headers.get("content-length"));
    if (Number.isFinite(length) && length > MAX_SOURCE_BYTES) {
      throw new Error("Image exceeds maximum allowed size");
    }

    const reader = res.body?.getReader();
    if (!reader) return Buffer.from(await res.arrayBuffer());

    const chunks: Uint8Array[] = [];
    let total = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      total += value.byteLength;
      if (total > MAX_SOURCE_BYTES) {
        await reader.cancel();
        throw new Error("Image exceeds maximum allowed size");
      }
      chunks.push(value);
    }
    return Buffer.concat(chunks, total);
  });
}

function remember(key: string, value: Buffer) {
  if (cache.has(key)) cache.delete(key);
  cache.set(key, value);
  if (cache.size > CACHE_LIMIT) {
    const oldest = cache.keys().next().value;
    if (oldest) cache.delete(oldest);
  }
}

async function getOptimizedImage(
  url: string,
  width: number,
  quality: number,
  fit: "cover" | "inside",
): Promise<Buffer> {
  const key = `${url}|${width}|${quality}|${fit}`;
  const cached = cache.get(key);
  if (cached) {
    remember(key, cached);
    return cached;
  }

  const pending = inflight.get(key);
  if (pending) return pending;

  const work = (async () => {
    const source = await fetchSourceBuffer(url);
    const resizeOptions =
      fit === "cover"
        ? { width, height: width, fit: "cover" as const, withoutEnlargement: true }
        : { width, fit: "inside" as const, withoutEnlargement: true };
    const output = await sharp(source)
      .rotate()
      .resize(resizeOptions)
      .webp({ quality })
      .toBuffer();
    remember(key, output);
    return output;
  })();

  inflight.set(key, work);
  try {
    return await work;
  } finally {
    inflight.delete(key);
  }
}

export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const sourceUrl = parseSourceUrl(searchParams.get("url"));
  if (!sourceUrl) {
    return NextResponse.json({ error: "Invalid image URL" }, { status: 400 });
  }

  const width = resolveWidth(searchParams.get("w"));
  const quality = resolveQuality(searchParams.get("q"));
  const fit = searchParams.get("fit") === "inside" ? "inside" : "cover";

  try {
    const body = await getOptimizedImage(sourceUrl, width, quality, fit);
    return new NextResponse(new Uint8Array(body), {
      status: 200,
      headers: {
        "Content-Type": "image/webp",
        "Cache-Control": "public, max-age=86400, s-maxage=604800, stale-while-revalidate=604800",
      },
    });
  } catch {
    return NextResponse.json({ error: "Image optimization failed" }, { status: 502 });
  }
}
