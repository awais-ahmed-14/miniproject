/**
 * config/env.js
 * Loads .env and exposes typed, defaulted config values so the rest of
 * the backend never reads process.env directly.
 */

require("dotenv").config();

module.exports = {
  port: process.env.PORT || 5000,
  jwtSecret: process.env.JWT_SECRET || "dev-secret-change-me-in-.env",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  nodeEnv: process.env.NODE_ENV || "development",
};