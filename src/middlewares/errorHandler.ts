import { NextFunction, Request, Response } from "express";
import { HttpError } from "../utils/httpError";

export function errorHandler(
  err: any,
  _req: Request,
  res: Response,
  _next: NextFunction
) {
  const status = err instanceof HttpError ? err.status : 500;
  const message = err?.message ?? "Internal Server Error";

  res.status(status).json({
    error: message,
    details: err instanceof HttpError ? err.details : undefined,
  });
}
