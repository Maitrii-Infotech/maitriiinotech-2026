import mongoose from "mongoose";
import { GridFSBucket } from "mongodb";

/** Blog cover images live in their own GridFS bucket ("blogCovers") —
 * separate from the Buffer-in-document MaitriiBlogImage collection used for
 * inline Tiptap content images. GridFS chunks large files instead of
 * embedding them in one BSON document; not strictly required at these
 * cover-image sizes, but keeps cover storage on its own bucket so it can
 * grow (higher-res covers, video posters, etc.) without hitting the 16MB
 * single-document limit the Buffer approach is bound by. */
export function getCoverBucket(): GridFSBucket {
  const db = mongoose.connection.db;
  if (!db) throw new Error("Mongoose connection not ready — call dbConnect() first");
  return new GridFSBucket(db, { bucketName: "blogCovers" });
}
