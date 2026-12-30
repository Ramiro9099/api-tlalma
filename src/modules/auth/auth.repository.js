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

export async function updateLastSeen(userId) {
  await pool.execute(
    "UPDATE usuarios SET last_seen = NOW() WHERE id = ?",
    [userId]
  );
}

export async function findAllUsersStatus() {
  const [rows] = await pool.execute(
    "SELECT id, usuario, (last_seen IS NOT NULL AND last_seen >= NOW() - INTERVAL 45 SECOND) AS en_linea FROM usuarios ORDER BY en_linea DESC, usuario ASC"
  );
  return rows.map((row) => ({
    id: row.id,
    usuario: row.usuario,
    en_linea: Boolean(row.en_linea),
  }));
}