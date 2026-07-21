import mongoose from "mongoose";
import dns from "node:dns";

function setDnsServers() {
  try {
    dns.setServers(["8.8.8.8", "1.1.1.1"]);
    if (dns.promises && typeof dns.promises.setServers === "function") {
      dns.promises.setServers(["8.8.8.8", "1.1.1.1"]);
    }
  } catch {
    // Ignore if custom DNS servers cannot be set in current environment
  }
}

setDnsServers();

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

/**
 * Cached Mongoose connection — reused across hot reloads / route invocations.
 * On failure the promise is cleared so the next request can retry
 * (a stuck rejected promise would brick login/blog/jobs until restart).
 */
export async function dbConnect() {
  if (cache.conn) {
    // Drop a dead connection so we reconnect instead of hanging on stale pool.
    const state = mongoose.connection.readyState;
    if (state === 1) return cache.conn; // connected
    if (state === 2) return cache.conn; // connecting — wait on existing promise below
    cache.conn = null;
    cache.promise = null;
  }

  const uri = process.env.MONGODB_URI;
  if (!uri) throw new Error("MONGODB_URI is not set");

  if (!cache.promise) {
    setDnsServers();
    cache.promise = mongoose
      .connect(uri, {
        serverSelectionTimeoutMS: 15_000,
        // Atlas SRV can flake on local DNS; short buffer, then fail clearly.
        connectTimeoutMS: 15_000,
      })
      .then((m) => m)
      .catch((err) => {
        cache.promise = null;
        cache.conn = null;
        throw err;
      });
  }

  try {
    cache.conn = await cache.promise;
    return cache.conn;
  } catch (err) {
    cache.promise = null;
    cache.conn = null;
    throw err;
  }
}
