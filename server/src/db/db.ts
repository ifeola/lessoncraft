import { Pool } from "pg";
import { drizzle } from "drizzle-orm/node-postgres";
import * as schema from "./auth-schema.ts";

const pool = new Pool({
	connectionString: process.env.DATABASE_URL,
	ssl: process.env.NODE_ENV === "prodcution",
	max: 10,
	idleTimeoutMillis: 30_000,
	connectionTimeoutMillis: 5_000,
});

pool.on("error", (err) => {
	console.log("Unexpected pool error: ", err);
});

process.on("SIGTERM", async () => {
	await pool.end();
	process.exit(0);
});

const db = drizzle({ client: pool, schema });
export { pool, db };
