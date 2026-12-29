import "dotenv/config";

const required = ["DB_HOST", "DB_PORT", "DB_USER", "DB_NAME", "JWT_SECRET"];

for (const key of required) {
  if (process.env[key] === undefined || process.env[key] === "") {
    throw new Error(`Missing required environment variable: ${key}`);
  }
}

export const env = {
  port: Number(process.env.PORT ?? 3000),
  db: {
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD ?? "",
    name: process.env.DB_NAME,
  },
  jwt: {
    secret: process.env.JWT_SECRET,
    expiresIn: process.env.JWT_EXPIRES_IN ?? "7d",
  },
};
