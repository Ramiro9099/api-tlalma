import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { AppError } from "../errors/AppError.js";

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  const match = typeof authHeader === "string" ? /^Bearer\s+(.+)$/i.exec(authHeader.trim()) : null;

  if (!match) {
    return next(new AppError("Token de autenticación requerido o inválido", 401));
  }

  try {
    const payload = jwt.verify(match[1], env.jwt.secret);
    const userId = payload.sub ?? payload.id;

    if (userId === undefined || userId === null) {
      return next(new AppError("Token inválido o expirado", 401));
    }

    req.userId = userId;
    return next();
  } catch {
    return next(new AppError("Token inválido o expirado", 401));
  }
}
