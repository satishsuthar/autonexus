import type { NextFunction, Request, Response } from "express";
import { AppError } from "../errors/AppError.js";
import { config } from "../utils/config.js";
import { tenantRepository, type TenantRecord } from "../../modules/tenants/tenantRepository.js";

declare global {
  namespace Express {
    interface Request {
      tenant?: TenantRecord;
    }
  }
}

export async function tenantContextMiddleware(req: Request, _res: Response, next: NextFunction) {
  try {
    if (!req.auth?.tenantId) {
      throw new AppError(401, "TENANT_CONTEXT_MISSING", "Tenant context is missing.");
    }

    if (config.localDemoMode) {
      req.tenant = {
        tenantId: "tenant_demo_autonexus",
        name: "AutoNexus Demo Dealer",
        plan: "demo",
        status: "active",
        createdAt: new Date().toISOString()
      };
      return next();
    }

    const tenant = await tenantRepository.findById(req.auth.tenantId);
    if (!tenant || tenant.status !== "active") {
      throw new AppError(403, "TENANT_INACTIVE", "Tenant is not available.");
    }

    req.tenant = tenant;
    next();
  } catch (error) {
    next(error);
  }
}
