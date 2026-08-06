import { Schema, models, model, type InferSchemaType } from "mongoose";

/** One binary slice of a large image upload — see /api/admin/blog/upload-chunk.
 * Big images can't be POSTed in one shot on Vercel (~4.5MB request body cap),
 * so the browser slices them and the pieces land here until the finalize call
 * stitches them back together. */
const MaitriiBlogUploadChunkSchema = new Schema(
  {
    uploadId: { type: String, required: true },
    index: { type: Number, required: true },
    data: { type: Buffer, required: true },
    // TTL — abandoned uploads (tab closed mid-upload) clean themselves up.
    createdAt: { type: Date, default: Date.now, expires: "1h" },
  },
  { timestamps: false }
);

MaitriiBlogUploadChunkSchema.index({ uploadId: 1, index: 1 });

export type MaitriiBlogUploadChunkDoc = InferSchemaType<typeof MaitriiBlogUploadChunkSchema>;

export default models.MaitriiBlogUploadChunk ||
  model("MaitriiBlogUploadChunk", MaitriiBlogUploadChunkSchema);
