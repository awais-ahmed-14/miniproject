/**
 * utils/jsonStore.js
 * Minimal JSON-file persistence helper. This is a stand-in "database" so
 * login/register can be real (data actually survives a server restart)
 * without requiring a database server to be installed yet.
 *
 * NOTE: This is intentionally simple and NOT meant for production or
 * concurrent multi-user load. Once Database/schema.sql is implemented
 * against a real SQL database, only models/userModel.js needs to change
 * to read/write there instead — nothing else in the backend depends on
 * how the data is stored.
 */

const fs = require("fs");
const path = require("path");

function readJson(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    const raw = fs.readFileSync(filePath, "utf-8");
    return raw ? JSON.parse(raw) : fallback;
  } catch (err) {
    console.error(`Failed to read ${filePath}:`, err.message);
    return fallback;
  }
}

function writeJson(filePath, data) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2), "utf-8");
}

module.exports = { readJson, writeJson };