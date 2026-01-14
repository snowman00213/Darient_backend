import { NextFunction, Request, Response } from "express";
import { ENV } from "../config/env";

export function apiKeyAuth(req: Request, res: Response, next: NextFunction) {
  const key = req.header("x-api-key");
  if (!key || key !== ENV.API_KEY) {
    return res.status(401).json({ error: "Unauthorized" });
  }
  next();
}
