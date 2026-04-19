import { Pool } from "pg";
import dotenv from "dotenv";
dotenv.config();

const pool = new Pool({
  user: process.env.DB_USER, // Replace with your PostgreSQL username
  host: process.env.DB_HOST, // Replace with your PostgreSQL host
  database: process.env.DB_NAME, // Replace with your PostgreSQL database name
  password: process.env.DB_PASSWORD, // Replace with your PostgreSQL password
  port: 5432, // Default PostgreSQL port
});

pool.on("connect", () => {
  console.log("Connected to the PostgreSQL database");
});

pool.on("error", (err) => {
  console.error("Unexpected error on idle PostgreSQL client", err);
  process.exit(-1);
});

export default pool;
