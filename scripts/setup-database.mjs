import { readFile } from 'node:fs/promises';
import { createClient } from '@libsql/client';

const { TURSO_DATABASE_URL: url, TURSO_AUTH_TOKEN: authToken } = process.env;
if (!url || (!url.startsWith('file:') && !authToken)) {
  throw new Error('Set TURSO_DATABASE_URL and, for a remote database, TURSO_AUTH_TOKEN.');
}

const source = process.argv[2] || new URL('../drizzle/0000_nebulous_bruce_banner.sql', import.meta.url);
const sql = await readFile(source, 'utf8');
const db = createClient({ url, authToken });
try {
  const { rows } = await db.execute(
    "SELECT name FROM sqlite_master WHERE name IN ('page_progress', 'page_history')",
  );
  if (rows.length) throw new Error('Use an empty database for setup or restore.');
  await db.executeMultiple(sql);
  for (const table of ['page_progress', 'page_history']) {
    const { rows: counts } = await db.execute(`SELECT count(*) AS count FROM ${table}`);
    console.log(`${table}: ${counts[0].count} rows`);
  }
} finally {
  db.close();
}
