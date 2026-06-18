import cors from "cors";
import express from "express";
import { env } from "./config/env.js";
import { pingDatabase } from "./config/database.js";

export const app = express();

app.use(
  cors({
    origin: env.corsOrigin,
  }),
);
app.use(express.json());

app.get("/api/health", async (_request, response) => {
  let database = "connected";

  try {
    await pingDatabase();
  } catch {
    database = "disconnected";
  }

  response.json({
    status: "ok",
    database,
    timestamp: new Date().toISOString(),
  });
});
