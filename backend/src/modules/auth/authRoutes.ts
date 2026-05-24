import { Router } from "express";
import { authMiddleware } from "../../common/middleware/authMiddleware.js";
import { tenantContextMiddleware } from "../../common/middleware/tenantContextMiddleware.js";
import { validateBody } from "../../common/validation/validate.js";
import { authController } from "./authController.js";
import { loginSchema, registerSchema } from "./authSchemas.js";

export const authRouter = Router();

authRouter.post("/login", validateBody(loginSchema), (req, res, next) => {
  authController.login(req, res).catch(next);
});

authRouter.post("/demo-login", (req, res, next) => {
  authController.demoLogin(req, res).catch(next);
});

authRouter.post("/register", validateBody(registerSchema), (req, res, next) => {
  authController.register(req, res).catch(next);
});

authRouter.get("/me", authMiddleware, tenantContextMiddleware, (req, res, next) => {
  authController.me(req, res).catch(next);
});

authRouter.post("/logout", authMiddleware, tenantContextMiddleware, (req, res, next) => {
  authController.logout(req, res).catch(next);
});
