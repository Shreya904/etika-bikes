import "server-only";

import { MongoClient } from "mongodb";
import type { Db } from "mongodb";

declare global {
  // Preserve one connection pool across Next.js development reloads.
  var etikaBookingMongo: Promise<MongoClient> | undefined;
}

function getClient(): Promise<MongoClient> {
  const uri = process.env["MONGODB_URI"]?.trim();
  if (!uri) throw new Error("MONGODB_URI is not configured");
  globalThis.etikaBookingMongo ??= new MongoClient(uri, { maxPoolSize: 10 }).connect();
  return globalThis.etikaBookingMongo;
}

export async function getBookingDb(): Promise<Db> {
  const client = await getClient();
  const name = process.env["BOOKING_DATABASE_NAME"]?.trim();
  return client.db(name || undefined);
}
