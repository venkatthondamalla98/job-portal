const express = require("express");
const { register, login } = require("../controller/authController");
const validate = require("../middleware/validate");
const authMiddleware = require("../middleware/authMiddleware");

const { registerSchema, loginSchema } = require("../middleware/authValidation");

const router = express.Router();

router.post("/register", validate(registerSchema), register);
router.post("/login", validate(loginSchema), login);

router.get("/me", authMiddleware, (req, res) => {
  res.json({ message: "Token valid", user: req.user });
});

module.exports = router;
