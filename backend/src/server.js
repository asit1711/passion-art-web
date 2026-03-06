import app from "./app.js";
import { closePool, testConnection } from "./config/db.js";
import { env } from "./config/env.js";

const startServer = async () => {
  try {
    await testConnection();
    // eslint-disable-next-line no-console
    console.log("[db] Connected to PostgreSQL");
  } catch (error) {
    // eslint-disable-next-line no-console
    console.error("[db] Failed to connect:", error.message);
    process.exit(1);
  }

  app.listen(env.port, () => {
    // eslint-disable-next-line no-console
    console.log(`[server] Listening at http://localhost:${env.port}`);
  });
};

startServer();

process.on("SIGINT", async () => {
  await closePool();
  process.exit(0);
});
