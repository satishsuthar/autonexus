import { Router } from "express";
import { permissionGroups } from "../../common/auth/permissions.js";
import { authMiddleware } from "../../common/middleware/authMiddleware.js";
import { tenantContextMiddleware } from "../../common/middleware/tenantContextMiddleware.js";

export const permissionRouter = Router();

permissionRouter.get("/", authMiddleware, tenantContextMiddleware, (_req, res) => {
  res.json({ groups: permissionGroups });
});
