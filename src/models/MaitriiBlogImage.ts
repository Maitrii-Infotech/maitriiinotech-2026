import { Schema, models, model, type InferSchemaType } from "mongoose";

const MaitriiBlogImageSchema = new Schema(
  {
    data: { type: Buffer, required: true },
    contentType: { type: String, required: true },
    filename: { type: String, required: true },
    size: { type: Number, required: true },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export type MaitriiBlogImageDoc = InferSchemaType<typeof MaitriiBlogImageSchema>;

export default models.MaitriiBlogImage || model("MaitriiBlogImage", MaitriiBlogImageSchema);
