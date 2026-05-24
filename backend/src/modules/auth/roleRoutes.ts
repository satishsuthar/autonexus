import { Router } from "express";
import { nanoid } from "nanoid";
import { authMiddleware } from "../../common/middleware/authMiddleware.js";
import { tenantContextMiddleware } from "../../common/middleware/tenantContextMiddleware.js";
import { requirePermission } from "../../common/middleware/permissionMiddleware.js";
import { validateBody } from "../../common/validation/validate.js";
import { roleWriteSchema } from "./authSchemas.js";
import { auditRepository } from "./auditRepository.js";
import { roleService } from "./roleService.js";

export const roleRouter = Router();

roleRouter.use(authMiddleware, tenantContextMiddleware);

roleRouter.get("/", requirePermission("roles.view"), (req, res, next) => {
  roleService.list(req.auth!.tenantId).then((roles) => res.json({ roles })).catch(next);
});

roleRouter.get("/:id", requirePermission("roles.view"), (req, res, next) => {
  roleService.get(req.auth!.tenantId, String(req.params.id)).then((role) => res.json({ role })).catch(next);
});

roleRouter.post("/", requirePermission("roles.create"), validateBody(roleWriteSchema), (req, res, next) => {
  roleService
    .create(req.auth!.tenantId, req.body)
    .then(async (role) => {
      await auditRepository.create({
        auditLogId: `audit_${nanoid(16)}`,
        tenantId: req.auth!.tenantId,
        userId: req.auth!.userId,
        action: "roles.create",
        entityType: "role",
        entityId: role.roleId,
        createdAt: new Date().toISOString()
      });
      res.status(201).json({ role });
    })
    .catch(next);
});

roleRouter.put("/:id", requirePermission("roles.update"), validateBody(roleWriteSchema), (req, res, next) => {
  roleService
    .update(req.auth!.tenantId, String(req.params.id), req.body)
    .then(async (role) => {
      await auditRepository.create({
        auditLogId: `audit_${nanoid(16)}`,
        tenantId: req.auth!.tenantId,
        userId: req.auth!.userId,
        action: "roles.update",
        entityType: "role",
        entityId: role.roleId,
        createdAt: new Date().toISOString()
      });
      res.json({ role });
    })
    .catch(next);
});

roleRouter.delete("/:id", requirePermission("roles.delete"), (req, res, next) => {
  roleService
    .delete(req.auth!.tenantId, String(req.params.id))
    .then(async () => {
      await auditRepository.create({
        auditLogId: `audit_${nanoid(16)}`,
        tenantId: req.auth!.tenantId,
        userId: req.auth!.userId,
        action: "roles.delete",
        entityType: "role",
        entityId: String(req.params.id),
        createdAt: new Date().toISOString()
      });
      res.status(204).send();
    })
    .catch(next);
});
