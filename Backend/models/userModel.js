/**
 * models/userModel.js
 * All user data access goes through this file. It currently reads/writes
 * models/data/users.json via utils/jsonStore.js. When the real database
 * (Database/schema.sql) is wired up, only the functions in this file
 * need to change — routes/controllers stay exactly the same.
 */

const path = require("path");
const { readJson, writeJson } = require("../utils/jsonStore");

const DATA_FILE = path.join(__dirname, "data", "users.json");

function getAllUsers() {
  return readJson(DATA_FILE, []);
}

function saveAllUsers(users) {
  writeJson(DATA_FILE, users);
}

function findByEmail(email) {
  const users = getAllUsers();
  const target = String(email).trim().toLowerCase();
  return users.find((u) => u.email.toLowerCase() === target) || null;
}

function createUser({ name, email, passwordHash, role }) {
  const users = getAllUsers();
  const newUser = {
    id: Date.now().toString(36) + Math.random().toString(36).slice(2, 8),
    name,
    email: email.trim().toLowerCase(),
    passwordHash,
    role,
    createdAt: new Date().toISOString(),
  };
  users.push(newUser);
  saveAllUsers(users);
  return newUser;
}

function toSafeUser(user) {
  if (!user) return null;
  const { passwordHash, ...safeUser } = user;
  return safeUser;
}

module.exports = { findByEmail, createUser, toSafeUser };