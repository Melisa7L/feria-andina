import pg from 'pg';
import dotenv from 'dotenv';

dotenv.config();

const connectionString = process.env.DATABASE_URL ?? '';
const usaSsl = connectionString.includes('neon.tech') || connectionString.includes('sslmode=require');

export const pool = new pg.Pool({
  connectionString,
  ssl: usaSsl ? { rejectUnauthorized: false } : false,
});