import mongoose from "mongoose";

export async function connectDB() {
  const mongoURI = process.env.MONGODB_URI;

  if (!mongoURI) {
    if (process.env.NODE_ENV !== "production") {
      console.warn(`
⚠️  MongoDB is not connected.
Reason: MONGODB_URI is missing in .env.

To connect your database:
  1. Open .env
  2. Set MONGODB_URI=mongodb://localhost:27017/{{PROJECT_NAME}}
  3. Restart server: npm run dev
`);
      return;
    } else {
      console.error("❌ MONGODB_URI is missing in production environment!");
      process.exit(1);
    }
  }

  try {
    const conn = await mongoose.connect(mongoURI);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    if (process.env.NODE_ENV === "production") {
      console.error("❌ MongoDB Connection Failure (Production):", error.message);
      process.exit(1);
    } else {
      console.warn(`⚠️  MongoDB Connection Error: ${error.message}`);
      console.warn("👉 Please verify your MONGODB_URI or check if your MongoDB server is running.\n");
    }
  }
}
