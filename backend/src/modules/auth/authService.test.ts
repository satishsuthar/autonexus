import { describe, expect, it, vi, beforeEach } from "vitest";
import { hashPassword } from "../../common/auth/password.js";

process.env.LOCAL_DEMO_MODE = "false";

vi.mock("./userRepository.js", () => ({ userRepository: { findByEmail: vi.fn(), findById: vi.fn(), update: vi.fn() } }));
vi.mock("./roleRepository.js", () => ({ roleRepository: { findById: vi.fn() } }));
vi.mock("./sessionRepository.js", () => ({ sessionRepository: { create: vi.fn(), revoke: vi.fn() } }));
vi.mock("./auditRepository.js", () => ({ auditRepository: { create: vi.fn() } }));
vi.mock("../tenants/tenantRepository.js", () => ({ tenantRepository: { findById: vi.fn() } }));

const { authService } = await import("./authService.js");
const { userRepository } = await import("./userRepository.js");
const { tenantRepository } = await import("../tenants/tenantRepository.js");
const { roleRepository } = await import("./roleRepository.js");

describe("authService", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("logs in the seeded demo user and returns tenant context", async () => {
    vi.mocked(userRepository.findByEmail).mockResolvedValue({
      userId: "user_demo_admin",
      tenantId: "tenant_demo_autonexus",
      roleId: "role_demo_owner_admin",
      email: "admin@autonexus.demo",
      name: "Demo Admin",
      passwordHash: await hashPassword("Demo@12345"),
      status: "active",
      createdAt: new Date().toISOString()
    });
    vi.mocked(tenantRepository.findById).mockResolvedValue({
      tenantId: "tenant_demo_autonexus",
      name: "AutoNexus Demo Dealer",
      plan: "demo",
      status: "active",
      createdAt: new Date().toISOString()
    });
    vi.mocked(roleRepository.findById).mockResolvedValue({
      roleId: "role_demo_owner_admin",
      tenantId: "tenant_demo_autonexus",
      name: "Owner/Admin",
      description: "Full tenant administration",
      permissions: ["dashboard.view", "users.view"],
      isSystemRole: true,
      createdAt: new Date().toISOString()
    });

    const result = await authService.login({
      email: "admin@autonexus.demo",
      password: "Demo@12345"
    });

    expect(result.user?.email).toBe("admin@autonexus.demo");
    expect(result.user?.roleName).toBe("Owner/Admin");
    expect(result.tenant.name).toBe("AutoNexus Demo Dealer");
    expect(result.token).toEqual(expect.any(String));
  });

  it("rejects invalid credentials", async () => {
    vi.mocked(userRepository.findByEmail).mockResolvedValue(undefined);

    await expect(
      authService.login({ email: "admin@autonexus.demo", password: "wrong-password" })
    ).rejects.toMatchObject({ statusCode: 401, code: "INVALID_CREDENTIALS" });
  });
});
