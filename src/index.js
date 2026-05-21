const express = require("express");
const cors = require("cors");
require("dotenv").config();

const productosRouter = require("./routes/productos");
const ordenesRouter = require("./routes/ordenes");
const inventarioRouter = require("./routes/inventario");
const authRouter = require("./routes/auth");

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/productos", productosRouter);
app.use("/api/ordenes", ordenesRouter);
app.use("/api/inventario", inventarioRouter);
app.use("/api/auth", authRouter);

// Health check
app.get("/api/health", (_req, res) => {
  res.json({ status: "ok" });
});

app.listen(PORT, () => {
  console.log(`LOMEI API corriendo en http://localhost:${PORT}`);
});
