import { Schema, models, model, type InferSchemaType } from "mongoose";

const MaitriiBlogContentChunkSchema = new Schema(
  {
    uploadId: { type: String, required: true },
    index: { type: Number, required: true },
    chunk: { type: String, required: true },
    // TTL — abandoned uploads (tab closed mid-submit) clean themselves up.
    createdAt: { type: Date, default: Date.now, expires: "1h" },
  },
  { timestamps: false }
);

MaitriiBlogContentChunkSchema.index({ uploadId: 1, index: 1 });

export type MaitriiBlogContentChunkDoc = InferSchemaType<typeof MaitriiBlogContentChunkSchema>;

export default models.MaitriiBlogContentChunk ||
  model("MaitriiBlogContentChunk", MaitriiBlogContentChunkSchema);
