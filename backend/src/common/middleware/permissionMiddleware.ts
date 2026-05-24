import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError.js";
import { authService } from "../../modules/auth/authService.js";

export function requirePermission(permission: string) {
  return async (req: Request, _res: Response, next: NextFunction) => {
    try {
      if (!req.auth) {
        throw new AppError(401, "UNAUTHENTICATED", "Please log in to continue.");
      }

      const session = await authService.me(req.auth.userId, req.auth.tenantId);
      if (!session.permissions.includes(permission)) {
        throw new AppError(403, "ACCESS_DENIED", "You do not have permission to access this resource.");
      }

      next();
    } catch (error) {
      next(error);
    }
  };
}
