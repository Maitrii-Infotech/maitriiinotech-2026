import { Schema, models, model, type InferSchemaType } from "mongoose";

const MaitriiAdminSchema = new Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    passwordHash: { type: String, required: true },
    designation: { type: String, default: "" },
    linkedinUrl: { type: String, default: "" },
    xUrl: { type: String, default: "" },
  },
  { timestamps: true }
);

export type MaitriiAdminDoc = InferSchemaType<typeof MaitriiAdminSchema>;

export default models.MaitriiAdmin || model("MaitriiAdmin", MaitriiAdminSchema);
