import dotenv from "dotenv";
dotenv.config();

// @backql:imports

import app from "./app.js";

const PORT = process.env.PORT || 5000;

const startServer = async () => {
  try {
    // @backql:startup

    app.listen(PORT, () => {
      console.log(`🚀 {{PROJECT_NAME}} server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("❌ Failed to start server:", error.message);
    process.exit(1);
  }
};

startServer();
