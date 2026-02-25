import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import * as schema from "@shared/schema";

const { Pool } = pg;

let pool: pg.Pool;
let db: ReturnType<typeof drizzle>;

if (!process.env.DATABASE_URL) {
  console.warn("DATABASE_URL not set, using in-memory storage fallback");
  // Create a mock pool for development
  pool = new Pool({ 
    connectionString: "postgresql://localhost:5432/mcg_dev",
    max: 1,
    idleTimeoutMillis: 0
  });
} else {
  pool = new Pool({ connectionString: process.env.DATABASE_URL });
}

db = drizzle(pool, { schema });

export { pool, db };
