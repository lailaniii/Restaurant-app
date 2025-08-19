import mongoose from "mongoose";
const uri = process.env.MONGODB_URI!;
let cached = (global as any)._mongoose as typeof mongoose | null;

export async function db() {
  if (cached) return cached;
  cached = await mongoose.connect(uri, { dbName: "restaurant" });
  (global as any)._mongoose = cached; // reuse during dev hot reload
  return cached;
}