import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError.js";
import { config } from "../utils/config.js";
import { verifyAuthToken } from "../auth/jwt.js";
import { localDemoAuthStore } from "../../modules/auth/localDemoAuthStore.js";
import { sessionRepository } from "../../modules/auth/sessionRepository.js";

declare global {
  namespace Express {
    interface Request {
      auth?: {
        userId: string;
        tenantId: string;
      };
    }
  }
}

export async function authMiddleware(req: Request, _res: Response, next: NextFunction) {
  try {
    const headerToken = req.header("authorization")?.replace(/^Bearer\s+/i, "");
    const cookieToken = req.cookies?.[config.cookieName];
    const token = headerToken || cookieToken;

    if (!token) {
      throw new AppError(401, "UNAUTHENTICATED", "Please log in to continue.");
    }

    const payload = verifyAuthToken(token);
    if (config.localDemoMode) {
      const hasLocalSession = await localDemoAuthStore.hasUser(payload.userId, payload.tenantId);
      if (!hasLocalSession) {
        throw new AppError(401, "SESSION_EXPIRED", "Your session is no longer active.");
      }

      req.auth = payload;
      return next();
    }

    req.auth = payload;
    next();
  } catch (error) {
    next(error instanceof AppError ? error : new AppError(401, "UNAUTHENTICATED", "Please log in to continue."));
  }
}
