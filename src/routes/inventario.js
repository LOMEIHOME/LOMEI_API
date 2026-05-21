const express = require("express");
const router = express.Router();

// GET /api/inventario
router.get("/", (_req, res) => {
  res.json({ message: "Estado del inventario" });
});

// PUT /api/inventario/:productoId
router.put("/:productoId", (req, res) => {
  res.json({ message: `Inventario del producto ${req.params.productoId} actualizado` });
});

module.exports = router;
