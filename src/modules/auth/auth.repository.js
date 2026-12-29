import { pool } from "../../config/db.js";

export async function buscarPorUsuario(usuario) {
  const [rows] = await pool.execute(
    "SELECT id, usuario, password_hash, created_at FROM usuarios WHERE usuario = ? LIMIT 1",
    [usuario]
  );
  return rows[0] ?? null;
}

export async function crearUsuario({ usuario, passwordHash }) {
  const [result] = await pool.execute(
    "INSERT INTO usuarios (usuario, password_hash) VALUES (?, ?)",
    [usuario, passwordHash]
  );
  return { id: result.insertId, usuario };
}