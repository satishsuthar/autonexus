import type { Request, Response } from "express";
import { config } from "../../common/utils/config.js";
import { authService } from "./authService.js";

const demoCredentials = {
  email: "admin@autonexus.demo",
  password: "Demo@12345"
};

function setSessionCookie(res: Response, token: string) {
  res.cookie(config.cookieName, token, {
    httpOnly: true,
    secure: config.isProduction,
    sameSite: config.isProduction ? "none" : "lax",
    maxAge: 1000 * 60 * 60 * 8,
    path: "/"
  });
}

export const authController = {
  async login(req: Request, res: Response) {
    const result = await authService.login(req.body);
    setSessionCookie(res, result.token);
    res.json(result);
  },

  async demoLogin(_req: Request, res: Response) {
    const result = await authService.login(demoCredentials);
    setSessionCookie(res, result.token);
    res.json(result);
  },

  async me(req: Request, res: Response) {
    const auth = req.auth!;
    const result = await authService.me(auth.userId, auth.tenantId);
    res.json(result);
  },

  async logout(req: Request, res: Response) {
    const auth = req.auth!;
    await authService.logout(auth.userId, auth.tenantId);
    res.clearCookie(config.cookieName, { path: "/" });
    res.status(204).send();
  },

  async register(req: Request, res: Response) {
    const result = await authService.register(req.body);
    setSessionCookie(res, result.token);
    res.status(201).json(result);
  }
};
