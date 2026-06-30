import express from "express";
import cors from "cors";
import morgan from "morgan";

import authRoutes from "./routes/authRoutes.js";
import userRoutes from "./routes/userRoutes.js";
import productRoutes from "./routes/productRoutes.js";
import orderRoutes from "./routes/orderRoutes.js";
import { notFound, errorHandler } from "./middleware/errorHandler.js";

// This file builds the Express "app" (the request pipeline) but does NOT
// start the server or touch the database. Keeping it separate from server.js
// makes the app easy to test and reason about.
const app = express();

// ---- CORS: which frontends are allowed to call this API ----
// CLIENT_URL can hold ONE url or several comma-separated ones, e.g.
//   CLIENT_URL=http://localhost:3000,https://myshop.vercel.app
// Requests with no Origin header (curl, Postman, health checks) are allowed.
const allowedOrigins = (process.env.CLIENT_URL || "http://localhost:3000")
  .split(",")
  .map((s) => s.trim());

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.includes(origin)) return callback(null, true);
      return callback(new Error(`CORS blocked for origin: ${origin}`));
    },
  })
);

// ---- Other middleware: runs on every request, in order ----
app.use(express.json());                                   // parse JSON request bodies into req.body
app.use(morgan("dev"));                                    // log each request to the console

// ---- Health check: quick way to confirm the server is alive ----
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// ---- Feature routes ----
app.use("/api/auth", authRoutes);
app.use("/api/users", userRoutes);
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);

// ---- Error handling: MUST be last, after all routes ----
app.use(notFound);
app.use(errorHandler);

export default app;
