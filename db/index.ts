import { createClient } from '@libsql/client';
import { drizzle } from 'drizzle-orm/libsql';
import * as schema from './schema';

let db: ReturnType<typeof drizzle<typeof schema>> | undefined;

export function trackerDatabaseConfigured() {
  const url = process.env.TURSO_DATABASE_URL;
  return Boolean(url && (url.startsWith('file:') || process.env.TURSO_AUTH_TOKEN));
}

export function getDb() {
  const url = process.env.TURSO_DATABASE_URL;
  if (!url || !trackerDatabaseConfigured()) {
    throw new Error('Tracker database is not configured.');
  }
  db ??= drizzle(createClient({ url, authToken: process.env.TURSO_AUTH_TOKEN }), { schema });
  return db;
}
