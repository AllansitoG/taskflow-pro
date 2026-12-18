import express from "express";
import cors from "cors";
import taskRoutes from "./routes/task.routes.js";

const app = express();

app.use(cors());
app.use(express.json());

app.get("/api/v1/health", (_req, res) => {
  res.status(200).json({ ok: true, status: "healthy" });
});

app.use("/api/v1/tasks", taskRoutes);

app.use((_req, res) => {
  res.status(404).json({ ok: false, error: "Ruta de API no encontrada" });
});

app.use((err, _req, res, _next) => {
  console.error(err);
  res.status(500).json({ ok: false, error: "Error interno del servidor" });
});

export default app;
