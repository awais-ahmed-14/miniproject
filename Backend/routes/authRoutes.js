/**
 * routes/authRoutes.js
 * Defines the /api/auth/* endpoints used by Frontend/js/api.js.
 */

const express = require("express");
const { register, login } = require("../controllers/authController");
const { validateRegisterInput, validateLoginInput } = require("../middleware/validateAuthInput");

const router = express.Router();

router.post("/register", validateRegisterInput, register);
router.post("/login", validateLoginInput, login);

module.exports = router;