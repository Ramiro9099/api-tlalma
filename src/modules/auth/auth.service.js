import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { env } from "../../config/env.js";
import { AppError } from "../../shared/errors/AppError.js";
import * as authRepository from "./auth.repository.js";

const BCRYPT_COST = 10;

function signToken(user) {
  return jwt.sign(
    { sub: user.id, usuario: user.usuario },
    env.jwt.secret,
    { expiresIn: env.jwt.expiresIn }
  );
}

function publicUser(user) {
  return { id: user.id, usuario: user.usuario };
}

export async function register({ usuario, password }) {
  const existing = await authRepository.buscarPorUsuario(usuario);
  if (existing) {
    throw new AppError("El usuario ya existe", 409);
  }

  const passwordHash = await bcrypt.hash(password, BCRYPT_COST);

  let created;
  try {
    created = await authRepository.crearUsuario({ usuario, passwordHash });
  } catch (err) {
    if (err && err.code === "ER_DUP_ENTRY") {
      throw new AppError("El usuario ya existe", 409);
    }
    throw err;
  }

  const token = signToken(created);
  return { token, user: publicUser(created) };
}

export async function login({ usuario, password }) {
  const user = await authRepository.buscarPorUsuario(usuario);
  if (!user) {
    throw new AppError("Credenciales inválidas", 401);
  }

  const ok = await bcrypt.compare(password, user.password_hash);
  if (!ok) {
    throw new AppError("Credenciales inválidas", 401);
  }

  await authRepository.updateLastSeen(user.id);

  const token = signToken(user);
  return { token, user: publicUser(user) };
}

export async function heartbeat(userId) {
  await authRepository.updateLastSeen(userId);
  return { ok: true };
}

export async function getUsersStatus() {
  return authRepository.findAllUsersStatus();
}