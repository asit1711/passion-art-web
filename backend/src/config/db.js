import pg from "pg";
import { env } from "./env.js";

const { Pool } = pg;

const pool = new Pool({
  connectionString: env.databaseUrl,
  ssl: env.databaseSsl ? { rejectUnauthorized: false } : false
});

export const query = (text, params = []) => pool.query(text, params);
export const getClient = () => pool.connect();
export const closePool = () => pool.end();

export const testConnection = async () => {
  await query("SELECT 1");
};
