import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";
import { apiKeyAuth } from "./middlewares/apiKeyAuth";
import { errorHandler } from "./middlewares/errorHandler";
import { lugaresRouter } from "./routes/lugares";
import { espaciosRouter } from "./routes/espacios";
import { reservasRouter } from "./routes/reservas";

export function buildApp() {
  const app = express();

  app.use(cors());
  app.use(helmet());
  app.use(morgan("dev"));
  app.use(express.json());

  // auth for all endpoints
  app.use(apiKeyAuth);

  app.get("/health", (_req, res) => res.json({ ok: true }));

  app.use("/lugares", lugaresRouter);
  app.use("/espacios", espaciosRouter);
  app.use("/reservas", reservasRouter);

  // error handler last
  app.use(errorHandler);

  return app;
}
