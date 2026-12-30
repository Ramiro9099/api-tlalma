import * as authService from "./auth.service.js";

export async function register(req, res) {
  const result = await authService.register(req.body);
  return res.status(201).json(result);
}

export async function login(req, res) {
  const result = await authService.login(req.body);
  return res.status(200).json(result);
}

export async function heartbeatController(req, res, next) {
  try {
    const result = await authService.heartbeat(req.userId);
    return res.status(200).json(result);
  } catch (err) {
    return next(err);
  }
}

export async function statusController(req, res, next) {
  try {
    const usuarios = await authService.getUsersStatus();
    return res.status(200).json({ usuarios });
  } catch (err) {
    return next(err);
  }
}