import pkg from "pg";
const { Pool } = pkg;

export async function connectDB() {
  const postgresURI = process.env.POSTGRES_URI;

  if (!postgresURI) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`
⚠️  PostgreSQL is not connected.
Reason: POSTGRES_URI is missing in .env.

To connect your database:
  1. Open .env
  2. Set POSTGRES_URI=postgresql://postgres:postgres@localhost:5432/{{PROJECT_NAME}}
  3. Restart server: npm run dev
`);
      return;
    } else {
      console.error("❌ POSTGRES_URI is missing in production environment!");
      process.exit(1);
    }
  }

  const pool = new Pool({
    connectionString: postgresURI,
  });

  try {
    const client = await pool.connect();
    console.log("✅ PostgreSQL Connected Successfully");
    client.release();
  } catch (error) {
    if (process.env.NODE_ENV === "production") {
      console.error("❌ PostgreSQL Connection Failure (Production):", error.message);
      process.exit(1);
    } else {
      console.warn(`⚠️  PostgreSQL Connection Error: ${error.message}`);
      console.warn("👉 Please verify your POSTGRES_URI or check if your PostgreSQL server is running.\n");
    }
  }
}
