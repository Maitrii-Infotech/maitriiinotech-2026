/** Browser-side blog image upload. Small files go straight to
 * /api/admin/blog/upload; bigger ones are sliced and streamed through
 * /api/admin/blog/upload-chunk first, because Vercel rejects request bodies
 * over ~4.5MB and a single POST of a big photo would never reach the handler. */

export type BlogImageKind = "cover" | "inline";

// Under the route's own 4MB single-shot cap, with headroom for multipart framing.
const DIRECT_LIMIT = 3 * 1024 * 1024;
const CHUNK_SIZE = 3 * 1024 * 1024;

// Mirror the server caps so the user gets told before uploading 20MB for nothing.
const MAX_COVER_BYTES = 25 * 1024 * 1024;
const MAX_INLINE_BYTES = 15 * 1024 * 1024;

export type UploadResult = { ok: true; url: string } | { ok: false; error: string };

export async function uploadBlogImage(
  file: File,
  opts: { type: BlogImageKind; onProgress?: (message: string) => void } = { type: "inline" }
): Promise<UploadResult> {
  const { type, onProgress } = opts;
  const max = type === "cover" ? MAX_COVER_BYTES : MAX_INLINE_BYTES;
  if (file.size > max) {
    return {
      ok: false,
      error: `Image must be ${Math.round(max / 1024 / 1024)}MB or smaller`,
    };
  }

  const finalize = new FormData();
  if (type === "cover") finalize.append("type", "cover");

  if (file.size <= DIRECT_LIMIT) {
    finalize.append("file", file);
  } else {
    const uploadId = crypto.randomUUID();
    const totalChunks = Math.ceil(file.size / CHUNK_SIZE);

    for (let i = 0; i < totalChunks; i++) {
      onProgress?.(`Uploading part ${i + 1}/${totalChunks}…`);
      const body = new FormData();
      body.append("uploadId", uploadId);
      body.append("index", String(i));
      body.append("chunk", file.slice(i * CHUNK_SIZE, (i + 1) * CHUNK_SIZE));

      const res = await fetch("/api/admin/blog/upload-chunk", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok || !data.ok) {
        return { ok: false, error: data.error || `Failed to upload part ${i + 1}/${totalChunks}` };
      }
    }

    onProgress?.("Finishing upload…");
    finalize.append("uploadId", uploadId);
    finalize.append("totalChunks", String(totalChunks));
    finalize.append("contentType", file.type);
    finalize.append("filename", file.name);
  }

  const res = await fetch("/api/admin/blog/upload", { method: "POST", body: finalize });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data.ok || !data.url) {
    return { ok: false, error: data.error || "Failed to upload image" };
  }
  return { ok: true, url: data.url };
}
