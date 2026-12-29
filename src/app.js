import cors from "cors";
import express from "express";
import authRoutes from "./modules/auth/auth.routes.js";
import { errorHandler } from "./shared/middleware/errorHandler.js";

export const app = express();

app.disable("x-powered-by");
app.use(cors());
app.use(express.json());

app.get("/health", (_req, res) => {
  res.status(200).json({ status: "ok" });
});

app.use("/auth", authRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "NotFound", message: `Ruta no encontrada: ${req.method} ${req.path}` });
});

app.use(errorHandler);