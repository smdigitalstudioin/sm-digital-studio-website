import { drizzle } from 'drizzle-orm/node-postgres';
import { Pool, PoolConfig } from 'pg';
import * as schema from './schema.ts';

// Add global connection pool caching to persist across hot-reloads
declare global {
  var _postgresPool: Pool | undefined;
}

function isValidConnectionString(url?: string): boolean {
  if (!url || typeof url !== 'string') return false;
  const trimmed = url.trim();
  if (!trimmed.startsWith('postgres://') && !trimmed.startsWith('postgresql://')) return false;
  if (
    trimmed.includes('[PASSWORD]') ||
    trimmed.includes('YOUR_PASSWORD') ||
    trimmed.includes('YOUR_SUPABASE_HOST') ||
    trimmed.includes('....supabase.co')
  ) {
    return false;
  }
  try {
    const parsed = new URL(trimmed);
    return Boolean(parsed.hostname && parsed.hostname !== 'base' && parsed.hostname.length > 2);
  } catch {
    return false;
  }
}

function isValidHost(host?: string): boolean {
  if (!host || typeof host !== 'string') return false;
  const trimmed = host.trim();
  return (
    trimmed.length > 0 &&
    trimmed !== 'base' &&
    trimmed !== 'MY_APP_URL' &&
    !trimmed.includes('[')
  );
}

// Function to create or retrieve the connection pool.
export const createPool = () => {
  if (!global._postgresPool) {
    let poolConfig: PoolConfig;

    const dbUrl = process.env.DATABASE_URL;
    const sqlHost = process.env.SQL_HOST;

    if (isValidConnectionString(dbUrl)) {
      const isSsl =
        dbUrl!.includes('supabase') ||
        dbUrl!.includes('sslmode=require') ||
        process.env.DB_SSL === 'true';

      poolConfig = {
        connectionString: dbUrl,
        ssl: isSsl ? { rejectUnauthorized: false } : undefined,
        max: 10,
        connectionTimeoutMillis: 5000,
      };
    } else if (isValidHost(sqlHost)) {
      poolConfig = {
        host: sqlHost,
        user: process.env.SQL_USER || 'postgres',
        password: process.env.SQL_PASSWORD || '',
        database: process.env.SQL_DB_NAME || 'postgres',
        max: 10,
        connectionTimeoutMillis: 5000,
      };
    } else {
      // Local fallback configuration
      poolConfig = {
        host: '127.0.0.1',
        user: process.env.SQL_USER || 'postgres',
        password: process.env.SQL_PASSWORD || '',
        database: process.env.SQL_DB_NAME || 'postgres',
        max: 5,
        connectionTimeoutMillis: 2000,
      };
    }

    global._postgresPool = new Pool(poolConfig);

    // Prevent unhandled pool-level errors from crashing the application
    global._postgresPool.on('error', (err) => {
      // Log as warning rather than unhandled fatal error
      console.warn('[SM DIGITAL STUDIO DB Pool Warning]:', err.message);
    });
  }
  return global._postgresPool;
};

// Create or retrieve the pool instance.
const pool = createPool();

// Initialize Drizzle with the pool and schema.
export const db = drizzle(pool, { schema });
