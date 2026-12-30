import { Router } from "express";
import * as authController from "./auth.controller.js";
import { loginSchema, registerSchema, validate } from "./auth.schema.js";
import { requireAuth } from "../../shared/middleware/authMiddleware.js";

const router = Router();

const asyncHandler = (fn) => (req, res, next) =>
  Promise.resolve(fn(req, res, next)).catch(next);

router.post("/register", validate(registerSchema), asyncHandler(authController.register));
router.post("/login", validate(loginSchema), asyncHandler(authController.login));
router.post("/heartbeat", requireAuth, authController.heartbeatController);
router.get("/estado", authController.statusController);

export default router;