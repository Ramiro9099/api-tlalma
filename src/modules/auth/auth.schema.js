import { z } from "zod";

const usuarioSchema = z
  .string()
  .trim()
  .min(3, "El usuario debe tener al menos 3 caracteres")
  .max(50, "El usuario no puede exceder 50 caracteres")
  .regex(/^[a-zA-Z0-9_]+$/, "El usuario solo puede contener letras, números y guion bajo");

const passwordSchema = z
  .string()
  .min(6, "La contraseña debe tener al menos 6 caracteres")
  .max(100, "La contraseña no puede exceder 100 caracteres");

export const registerSchema = z.object({
  usuario: usuarioSchema,
  password: passwordSchema,
});

export const loginSchema = z.object({
  usuario: usuarioSchema,
  password: z.string().min(1, "La contraseña es requerida").max(100),
});

export function validate(schema) {
  return (req, _res, next) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return next(result.error);
    }
    req.body = result.data;
    next();
  };
}