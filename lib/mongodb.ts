import mongoose from "mongoose";


interface MongooseCache {
  conn: typeof mongoose | null;
  promise: Promise<typeof mongoose> | null;
}

declare global {
  var mongooseCache: MongooseCache | undefined;
}

// Reuse a single connection across hot reloads (dev) and serverless
// invocations (prod) to avoid exhausting the MongoDB connection pool.
const cached: MongooseCache = global.mongooseCache ?? {
  conn: null,
  promise: null,
};
global.mongooseCache = cached;

export const connectToDatabase = async () => {
  if (cached.conn) return cached.conn;

  const MONGODB_URI = process.env.MONGODB_URI;
  if (!MONGODB_URI) {
    throw new Error("Please define the MONGODB_URI environment variable");
  }

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
        // Fail fast so public pages can fall back to built-in content
        // instead of hanging when the database is unreachable.
        serverSelectionTimeoutMS: 5000,
      })
      .then((m) => {
        console.log("🚀 MongoDB Connected");
        return m;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (error) {
    // Reset so the next request can retry a fresh connection.
    cached.promise = null;
    console.error("❌ MongoDB Connection Error:", error);
    // Re-throw so callers don't run queries against a dead connection.
    throw error;
  }

  return cached.conn;
};
