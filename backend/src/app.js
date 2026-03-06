import fs from "node:fs";
import path from "node:path";
import cors from "cors";
import express from "express";
import helmet from "helmet";
import morgan from "morgan";
import { env } from "./config/env.js";
import { uploadsDir } from "./config/paths.js";
import { errorHandler, notFoundHandler } from "./middleware/errorHandler.js";
import routes from "./routes/index.js";

fs.mkdirSync(uploadsDir, { recursive: true });

const app = express();

app.use(helmet());
app.use(
  cors({
    origin: [env.frontendUrl],
    credentials: true
  })
);
app.use(morgan("dev"));
app.use(express.json({ limit: "5mb" }));
app.use(express.urlencoded({ extended: true }));
app.use("/uploads", express.static(path.resolve(uploadsDir)));

app.use("/api", routes);
app.use(notFoundHandler);
app.use(errorHandler);

export default app;
