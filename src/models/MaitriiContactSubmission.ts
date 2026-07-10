import { Schema, models, model, type InferSchemaType } from "mongoose";

const MaitriiContactSubmissionSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
    phone: { type: String, default: "" },
    company: { type: String, default: "" },
    subject: { type: String, default: "" },
    message: { type: String, required: true },
    read: { type: Boolean, default: false },
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export type MaitriiContactSubmissionDoc = InferSchemaType<typeof MaitriiContactSubmissionSchema>;

export default models.MaitriiContactSubmission ||
  model("MaitriiContactSubmission", MaitriiContactSubmissionSchema);
