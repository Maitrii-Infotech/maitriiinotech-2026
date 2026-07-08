/**
 * /api/video/portfolio — streams portfolioobg.webm with:
 *   - HTTP Range request support  (browser seeks/buffers efficiently)
 *   - unstable_cache for fs.stat  (metadata cached, not raw bytes)
 *   - Cache-Control: immutable    (Vercel CDN edge caches — function runs
 *                                  once per edge node, not per request)
 *
 * Vercel Hobby plan compatible:
 *   - Node.js runtime (needs filesystem access)
 *   - maxDuration: 15 s  (stream starts within this; CDN takes over after)
 */

import { NextRequest, NextResponse } from "next/server";
import { unstable_cache } from "next/cache";
import fs from "fs";
import path from "path";
import { Readable } from "stream";

export const runtime = "nodejs";
export const maxDuration = 15;

const VIDEO_PATH = path.join(
  process.cwd(),
  "public",
  "video",
  "portfolioobg.webm"
);

/** Cache only file-size metadata — NOT raw bytes. */
const getVideoMeta = unstable_cache(
  async () => {
    const stat = fs.statSync(VIDEO_PATH);
    return { size: stat.size };
  },
  ["portfolio-video-meta"],
  {
    revalidate: 86_400, // re-stat once per day
    tags: ["portfolio-video"],
  }
);

export async function GET(req: NextRequest) {
  let meta: { size: number };
  try {
    meta = await getVideoMeta();
  } catch {
    return new NextResponse("Video not found", { status: 404 });
  }

  const { size } = meta;
  const rangeHeader = req.headers.get("range");

  const commonHeaders: Record<string, string> = {
    "Content-Type": "video/webm",
    "Accept-Ranges": "bytes",
    // Immutable → Vercel CDN caches at edge; browser caches 1 year
    "Cache-Control": "public, max-age=31536000, immutable",
  };

  /* ── Partial content (Range request) ─────────────────────────── */
  if (rangeHeader) {
    const [rawStart, rawEnd] = rangeHeader.replace(/bytes=/, "").split("-");
    const start = parseInt(rawStart, 10);
    const end = rawEnd ? parseInt(rawEnd, 10) : size - 1;

    if (start >= size || end >= size || start > end) {
      return new NextResponse("Range Not Satisfiable", {
        status: 416,
        headers: { "Content-Range": `bytes */${size}` },
      });
    }

    const chunkSize = end - start + 1;
    const nodeStream = fs.createReadStream(VIDEO_PATH, { start, end });
    const webStream = Readable.toWeb(nodeStream) as ReadableStream;

    return new NextResponse(webStream, {
      status: 206,
      headers: {
        ...commonHeaders,
        "Content-Range": `bytes ${start}-${end}/${size}`,
        "Content-Length": String(chunkSize),
      },
    });
  }

  /* ── Full file ────────────────────────────────────────────────── */
  const nodeStream = fs.createReadStream(VIDEO_PATH);
  const webStream = Readable.toWeb(nodeStream) as ReadableStream;

  return new NextResponse(webStream, {
    status: 200,
    headers: {
      ...commonHeaders,
      "Content-Length": String(size),
    },
  });
}
