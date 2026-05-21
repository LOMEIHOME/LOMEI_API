const express = require("express");
const router = express.Router();

// GET /api/productos
router.get("/", (_req, res) => {
  res.json({ message: "Lista de productos" });
});

// GET /api/productos/:id
router.get("/:id", (req, res) => {
  res.json({ message: `Producto ${req.params.id}` });
});

// POST /api/productos
router.post("/", (_req, res) => {
  res.status(201).json({ message: "Producto creado" });
});

// PUT /api/productos/:id
router.put("/:id", (req, res) => {
  res.json({ message: `Producto ${req.params.id} actualizado` });
});

// DELETE /api/productos/:id
router.delete("/:id", (req, res) => {
  res.json({ message: `Producto ${req.params.id} eliminado` });
});

module.exports = router;
