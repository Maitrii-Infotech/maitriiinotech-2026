import { Schema, models, model, type InferSchemaType } from "mongoose";

const MaitriiJobSchema = new Schema(
  {
    title: { type: String, required: true },
    type: { type: String, required: true },
    location: { type: String, required: true },
    experience: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export type MaitriiJobDoc = InferSchemaType<typeof MaitriiJobSchema>;

export default models.MaitriiJob || model("MaitriiJob", MaitriiJobSchema);
