import { dbConnect } from "@/lib/mongodb";
import MaitriiBlogContentChunk from "@/models/MaitriiBlogContentChunk";

/** Reassembles a chunked content upload (see /api/admin/blog/content-chunk) and deletes the pieces. */
export async function resolveChunkedContent(uploadId: string): Promise<string | null> {
  await dbConnect();
  const chunks = await MaitriiBlogContentChunk.find({ uploadId }).sort({ index: 1 }).lean();
  if (chunks.length === 0) return null;

  const content = chunks.map((c) => c.chunk).join("");
  await MaitriiBlogContentChunk.deleteMany({ uploadId });
  return content;
}
