import { app } from "./app.js";
import { assertDatabaseConnection } from "./config/db.js";
import { env } from "./config/env.js";

async function start() {
  try {
    await assertDatabaseConnection();
    app.listen(env.port, () => {
      console.log(`API listening on port ${env.port}`);
    });
  } catch (err) {
    console.error("Failed to start server:", err.message);
    process.exit(1);
  }
}

start();