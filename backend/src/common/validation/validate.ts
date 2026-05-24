import type { NextFunction, Request, Response } from "express";
import type { ZodSchema } from "zod";
import { AppError } from "../errors/AppError.js";

export function validateBody(schema: ZodSchema) {
  return (req: Request, _res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);

    if (!result.success) {
      return next(new AppError(400, "VALIDATION_ERROR", result.error.issues[0]?.message ?? "Invalid request."));
    }

    req.body = result.data;
    return next();
  };
}
