import { Router } from "express";
import { nanoid } from "nanoid";
import { authMiddleware } from "../../common/middleware/authMiddleware.js";
import { tenantContextMiddleware } from "../../common/middleware/tenantContextMiddleware.js";
import { requirePermission } from "../../common/middleware/permissionMiddleware.js";
import { validateBody } from "../../common/validation/validate.js";
import { userUpdateSchema } from "./authSchemas.js";
import { auditRepository } from "./auditRepository.js";
import { userService } from "./userService.js";

export const userRouter = Router();

userRouter.use(authMiddleware, tenantContextMiddleware);

userRouter.get("/", requirePermission("users.view"), (req, res, next) => {
  userService.list(req.auth!.tenantId).then((users) => res.json({ users })).catch(next);
});

userRouter.get("/:id", requirePermission("users.view"), (req, res, next) => {
  userService.get(req.auth!.tenantId, String(req.params.id)).then((user) => res.json({ user })).catch(next);
});

userRouter.put("/:id", requirePermission("users.update"), validateBody(userUpdateSchema), (req, res, next) => {
  userService
    .update(req.auth!.tenantId, String(req.params.id), req.body)
    .then(async (user) => {
      await auditRepository.create({
        auditLogId: `audit_${nanoid(16)}`,
        tenantId: req.auth!.tenantId,
        userId: req.auth!.userId,
        action: "users.update",
        entityType: "user",
        entityId: user.userId,
        createdAt: new Date().toISOString()
      });
      res.json({ user });
    })
    .catch(next);
});

userRouter.post("/:id/disable", requirePermission("users.disable"), (req, res, next) => {
  userService
    .setStatus(req.auth!.tenantId, req.auth!.userId, String(req.params.id), "disabled")
    .then(async (user) => {
      await auditRepository.create({
        auditLogId: `audit_${nanoid(16)}`,
        tenantId: req.auth!.tenantId,
        userId: req.auth!.userId,
        action: "users.disable",
        entityType: "user",
        entityId: user.userId,
        createdAt: new Date().toISOString()
      });
      res.json({ user });
    })
    .catch(next);
});

userRouter.post("/:id/enable", requirePermission("users.disable"), (req, res, next) => {
  userService
    .setStatus(req.auth!.tenantId, req.auth!.userId, String(req.params.id), "active")
    .then(async (user) => {
      await auditRepository.create({
        auditLogId: `audit_${nanoid(16)}`,
        tenantId: req.auth!.tenantId,
        userId: req.auth!.userId,
        action: "users.enable",
        entityType: "user",
        entityId: user.userId,
        createdAt: new Date().toISOString()
      });
      res.json({ user });
    })
    .catch(next);
});
