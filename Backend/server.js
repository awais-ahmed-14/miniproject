/**
 * server.js
 * Entry point for the AI-Based Legal Decision Support System backend.
 *
 * Run with:
 *   npm install
 *   npm start
 *
 * User data is currently stored in models/data/users.json (see
 * models/userModel.js for why). Swapping to the real SQL database defined
 * in Database/schema.sql only requires changing that one file.
 */

const express = require("express");
const cors = require("cors");
const { port } = require("./config/env");
const authRoutes = require("./routes/authRoutes");
const { notFound, errorHandler } = require("./middleware/errorHandler");

const app = express();

// CORS is wide open here for local development (Frontend runs on a
// different port, e.g. Live Server on 5500, than this server on 5000).
// Tighten this to a specific origin before deploying.
app.use(cors());
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "AI-Based Legal Decision Support System API" });
});

app.use("/api/auth", authRoutes);

app.use(notFound);
app.use(errorHandler);

app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});