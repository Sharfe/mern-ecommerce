import "dotenv/config"; // loads variables from .env into process.env (do this first!)

import app from "./src/app.js";
import { connectDB } from "./src/config/db.js";

const PORT = process.env.PORT || 5000;

// Connect to MongoDB FIRST, then start listening for requests.
// If the DB fails, connectDB() exits the process, so we never start a
// server that can't actually do anything.
const start = async () => {
  await connectDB();
  app.listen(PORT, () => {
    console.log(`🚀 Server running on http://localhost:${PORT}`);
  });
};

start();
