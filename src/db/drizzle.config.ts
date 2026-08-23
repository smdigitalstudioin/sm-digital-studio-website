import { defineConfig } from "drizzle-kit";
import * as dotenv from "dotenv";

// Load environment variables from .env file.
dotenv.config();

const databaseUrl = process.env.DATABASE_URL;
const sqlHost = process.env.SQL_HOST;
const sqlDbName = process.env.SQL_DB_NAME;
const user = process.env.SQL_ADMIN_USER;
const password = process.env.SQL_ADMIN_PASSWORD;

if (!databaseUrl && !sqlHost) {
  throw new Error("Either DATABASE_URL or SQL_HOST must be set in environment variables.");
}

export default defineConfig({
  schema: "./src/db/schema.ts",
  out: "./drizzle",
  dialect: "postgresql",
  schemaFilter: ["public"],
  dbCredentials: databaseUrl
    ? {
        url: databaseUrl,
        ssl: databaseUrl.includes("supabase") ? { rejectUnauthorized: false } : false,
      }
    : {
        host: sqlHost || "localhost",
        user: user || "postgres",
        password: password || "",
        database: sqlDbName || "postgres",
        ssl: false,
      },
  verbose: true,
});
