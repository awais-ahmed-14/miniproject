/**
 * middleware/validateAuthInput.js
 * Server-side validation for register/login requests. The frontend already
 * validates before submitting, but the backend must never trust client
 * input — this is the real enforcement point.
 */

const VALID_ROLES = ["client", "lawyer", "admin"];
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateRegisterInput(req, res, next) {
  const { name, email, password, role } = req.body;
  const errors = [];

  if (!name || !String(name).trim()) errors.push("Name is required.");
  if (!email || !EMAIL_PATTERN.test(String(email))) errors.push("A valid email is required.");
  if (!password || String(password).length < 6) errors.push("Password must be at least 6 characters.");
  if (!role || !VALID_ROLES.includes(role)) errors.push("A valid role is required.");

  if (errors.length) {
    res.status(400);
    return next(new Error(errors.join(" ")));
  }
  next();
}

function validateLoginInput(req, res, next) {
  const { email, password, role } = req.body;
  const errors = [];

  if (!email) errors.push("Email is required.");
  if (!password) errors.push("Password is required.");
  if (!role || !VALID_ROLES.includes(role)) errors.push("A valid role is required.");

  if (errors.length) {
    res.status(400);
    return next(new Error(errors.join(" ")));
  }
  next();
}

module.exports = { validateRegisterInput, validateLoginInput };