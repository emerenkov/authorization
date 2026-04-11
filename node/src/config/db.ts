import { Pool } from "pg";
import "dotenv/config";

export const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

pool;

export const connectDB = async () => {
  try {
    await pool.connect();
    console.log("DB connected");
  } catch (error) {
    console.error("DB connected error:", error);
    process.exit(1);
  }
};
