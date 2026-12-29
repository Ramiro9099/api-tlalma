import * as authService from "./auth.service.js";

export async function register(req, res) {
  const result = await authService.register(req.body);
  return res.status(201).json(result);
}

export async function login(req, res) {
  const result = await authService.login(req.body);
  return res.status(200).json(result);
}