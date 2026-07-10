import { Schema, models, model, type InferSchemaType } from "mongoose";

const MaitriiJobApplicationSchema = new Schema(
  {
    jobId: { type: Schema.Types.ObjectId, ref: "MaitriiJob" },
    positionTitle: { type: String, required: true },
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    message: { type: String, default: "" },
    resumeFilename: { type: String, required: true },
    resumeContentType: { type: String, required: true },
    resumeData: { type: Buffer, required: true },
    read: { type: Boolean, default: false },
    status: {
      type: String,
      enum: ["pending", "accepted", "rejected"],
      default: "pending",
    },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export type MaitriiJobApplicationDoc = InferSchemaType<typeof MaitriiJobApplicationSchema>;

export default models.MaitriiJobApplication ||
  model("MaitriiJobApplication", MaitriiJobApplicationSchema);
