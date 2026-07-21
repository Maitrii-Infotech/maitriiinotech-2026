import mongoose from "mongoose";
import dns from "node:dns";

try {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
} catch {
  // Ignore if custom DNS servers cannot be set in current environment
}

type MongooseCache = {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
};

declare global {
  var _maitriiMongooseCache: MongooseCache | undefined;
}

const cache: MongooseCache = global._maitriiMongooseCache ?? {
  conn: null,
  promise: null,
};
global._maitriiMongooseCache = cache;

/** Cached Mongoose connection — reused across hot reloads / route invocations. */
export async function dbConnect() {
  if (cache.conn) return cache.conn;

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  if (!cache.promise) {
    cache.promise = mongoose.connect(uri);
  }
  cache.conn = await cache.promise;
  return cache.conn;
}
