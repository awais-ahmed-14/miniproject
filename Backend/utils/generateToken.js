/**
 * utils/generateToken.js
 * Signs a JWT for an authenticated user session.
 */

const jwt = require("jsonwebtoken");
const { jwtSecret, jwtExpiresIn } = require("../config/env");

function generateToken(payload) {
  return jwt.sign(payload, jwtSecret, { expiresIn: jwtExpiresIn });
}

module.exports = generateToken;