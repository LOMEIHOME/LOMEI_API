const express = require("express");
const router = express.Router();

// GET /api/ordenes
router.get("/", (_req, res) => {
  res.json({ message: "Lista de órdenes" });
});

// GET /api/ordenes/:id
router.get("/:id", (req, res) => {
  res.json({ message: `Orden ${req.params.id}` });
});

// POST /api/ordenes
router.post("/", (_req, res) => {
  res.status(201).json({ message: "Orden creada" });
});

// PUT /api/ordenes/:id
router.put("/:id", (req, res) => {
  res.json({ message: `Orden ${req.params.id} actualizada` });
});

module.exports = router;
