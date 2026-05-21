const express = require("express");
const router = express.Router();

// POST /api/auth/login
router.post("/login", (_req, res) => {
  res.json({ message: "Login exitoso" });
});

// POST /api/auth/register
router.post("/register", (_req, res) => {
  res.status(201).json({ message: "Usuario registrado" });
});

module.exports = router;
