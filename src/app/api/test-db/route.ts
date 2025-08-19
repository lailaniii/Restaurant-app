// src/app/api/test-db/route.ts
import { db } from "@/lib/db";           // if this alias errors, use: ../../../lib/db
import mongoose from "mongoose";

export const dynamic = "force-dynamic"; // don't cache this route

export async function GET() {
  try {
    await db(); // connect

    // Guard for TypeScript: ensure the native DB exists
    const nativeDb = mongoose.connection.db;
    if (!nativeDb) {
      throw new Error("MongoDB not connected yet");
    }

    const collections = await nativeDb.listCollections().toArray();

    return Response.json({
      ok: true,
      message: "Connected to MongoDB ✅",
      db: mongoose.connection.name,
      collections: collections.map((c) => c.name),
    });
  } catch (err: any) {
    return new Response(
      JSON.stringify({
        ok: false,
        message: "MongoDB connection failed ❌",
        error: err?.message || String(err),
      }),
      { status: 500, headers: { "Content-Type": "application/json" } }
    );
  }
}