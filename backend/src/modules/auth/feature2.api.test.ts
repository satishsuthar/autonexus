import { describe, expect, it } from "vitest";
import request from "supertest";

process.env.LOCAL_DEMO_MODE = "true";

const { createApp } = await import("../../app.js");

function uniqueEmail() {
  return `owner.${Date.now()}.${Math.random().toString(16).slice(2)}@autonexus.test`;
}

async function registerTenant() {
  const app = createApp();
  const agent = request.agent(app);
  const email = uniqueEmail();
  const response = await agent.post("/auth/register").send({
    companyName: "Feature 2 Dealer",
    fullName: "Feature Owner",
    email,
    mobile: "+1 555 222 3333",
    password: "Demo@12345",
    confirmPassword: "Demo@12345"
  });
  expect(response.status).toBe(201);
  return { app, agent, email, body: response.body };
}

describe("Phase 1 Feature 2 APIs", () => {
  it("registration creates tenant, user, owner role, permissions and allows login", async () => {
    const { agent, email, body } = await registerTenant();

    expect(body.tenant.name).toBe("Feature 2 Dealer");
    expect(body.user.email).toBe(email);
    expect(body.role.name).toBe("Owner/Admin");
    expect(body.permissions).toContain("roles.create");

    const me = await agent.get("/auth/me");
    expect(me.status).toBe(200);
    expect(me.body.permissions).toContain("users.update");

    const logout = await agent.post("/auth/logout");
    expect(logout.status).toBe(204);

    const login = await agent.post("/auth/login").send({ email, password: "Demo@12345" });
    expect(login.status).toBe(200);
    expect(login.body.permissions).toContain("dashboard.view");
  });

  it("rejects duplicate registration email", async () => {
    const { agent, email } = await registerTenant();
    const response = await agent.post("/auth/register").send({
      companyName: "Duplicate Dealer",
      fullName: "Duplicate Owner",
      email,
      mobile: "+1 555 444 5555",
      password: "Demo@12345",
      confirmPassword: "Demo@12345"
    });
    expect(response.status).toBe(409);
  });

  it("creates and updates roles, rejects invalid permissions, assigns user role, and denies missing permission", async () => {
    const { agent } = await registerTenant();

    const created = await agent.post("/roles").send({
      name: "Advisor",
      description: "Can view dashboard only",
      permissions: ["dashboard.view"]
    });
    expect(created.status).toBe(201);
    expect(created.body.role.name).toBe("Advisor");

    const updated = await agent.put(`/roles/${created.body.role.roleId}`).send({
      name: "Advisor",
      description: "Can view users",
      permissions: ["dashboard.view", "users.view"]
    });
    expect(updated.status).toBe(200);
    expect(updated.body.role.permissions).toContain("users.view");

    const invalid = await agent.post("/roles").send({
      name: "Bad Role",
      description: "Invalid",
      permissions: ["dashboard.view", "workshop.launch"]
    });
    expect(invalid.status).toBe(400);

    const users = await agent.get("/users");
    expect(users.status).toBe(200);
    const owner = users.body.users[0];

    const assigned = await agent.put(`/users/${owner.userId}`).send({
      fullName: owner.fullName,
      mobile: owner.mobile,
      roleId: created.body.role.roleId,
      status: "active"
    });
    expect(assigned.status).toBe(200);
    expect(assigned.body.user.roleId).toBe(created.body.role.roleId);

    const denied = await agent.post("/roles").send({
      name: "Should Fail",
      description: "No permission",
      permissions: ["dashboard.view"]
    });
    expect(denied.status).toBe(403);
  });

  it("does not allow a user to disable themselves", async () => {
    const { agent } = await registerTenant();
    const users = await agent.get("/users");
    const owner = users.body.users[0];
    const disabled = await agent.post(`/users/${owner.userId}/disable`);
    expect(disabled.status).toBe(400);
    expect(disabled.body.error.code).toBe("CANNOT_DISABLE_SELF");
  });
});
