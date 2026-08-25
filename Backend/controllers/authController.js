/**
 * controllers/authController.js
 * Business logic behind POST /api/auth/register and POST /api/auth/login.
 */

const bcrypt = require("bcryptjs");
const asyncHandler = require("../utils/asyncHandler");
const generateToken = require("../utils/generateToken");
const userModel = require("../models/userModel");

const SALT_ROUNDS = 10;

const register = asyncHandler(async (req, res) => {
  const { name, email, password, role } = req.body;

  const existingUser = userModel.findByEmail(email);
  if (existingUser) {
    res.status(409);
    throw new Error("An account with this email already exists.");
  }

  const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
  const user = userModel.createUser({
    name: String(name).trim(),
    email: String(email).trim().toLowerCase(),
    passwordHash,
    role,
  });

  const token = generateToken({ id: user.id, role: user.role });

  res.status(201).json({
    token,
    user: userModel.toSafeUser(user),
  });
});

const login = asyncHandler(async (req, res) => {
  const { email, password, role } = req.body;

  const user = userModel.findByEmail(email);
  if (!user) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  const passwordMatches = await bcrypt.compare(password, user.passwordHash);
  if (!passwordMatches) {
    res.status(401);
    throw new Error("Invalid email or password.");
  }

  if (user.role !== role) {
    res.status(403);
    throw new Error(`This account is registered as "${user.role}", not "${role}".`);
  }

  const token = generateToken({ id: user.id, role: user.role });

  res.status(200).json({
    token,
    user: userModel.toSafeUser(user),
  });
});

module.exports = { register, login };