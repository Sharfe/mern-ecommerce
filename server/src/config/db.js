import mongoose from "mongoose";

// Connects the app to MongoDB using the URI from .env.
// We export a function (instead of connecting at import time) so server.js
// controls *when* the connection happens and can crash cleanly if it fails.
export const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`✅ MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ MongoDB connection error: ${error.message}`);
    // If the DB can't connect, there's no point running the API. Exit with a
    // non-zero code so process managers (and you) know it failed.
    process.exit(1);
  }
};
