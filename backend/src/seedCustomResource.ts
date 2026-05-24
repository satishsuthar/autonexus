import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient, PutCommand } from "@aws-sdk/lib-dynamodb";
import bcrypt from "bcryptjs";
import https from "node:https";
import { managerPermissions, ownerAdminPermissions, staffPermissions } from "./common/auth/permissions.js";

const db = DynamoDBDocumentClient.from(new DynamoDBClient({}));

type CloudFormationEvent = {
  RequestType: "Create" | "Update" | "Delete";
  ResponseURL: string;
  StackId: string;
  RequestId: string;
  LogicalResourceId: string;
};

async function sendResponse(event: CloudFormationEvent, status: "SUCCESS" | "FAILED", reason = "OK") {
  const body = JSON.stringify({
    Status: status,
    Reason: reason,
    PhysicalResourceId: "autonexus-dev-demo-seed",
    StackId: event.StackId,
    RequestId: event.RequestId,
    LogicalResourceId: event.LogicalResourceId,
    Data: {}
  });

  await new Promise<void>((resolve, reject) => {
    const request = https.request(event.ResponseURL, {
      method: "PUT",
      headers: {
        "content-type": "",
        "content-length": Buffer.byteLength(body)
      }
    }, (response) => {
      response.resume();
      response.on("end", resolve);
    });
    request.on("error", reject);
    request.write(body);
    request.end();
  });
}

async function seedDemoData() {
  const now = new Date().toISOString();
  const tenantId = "tenant_demo_autonexus";

  await db.send(new PutCommand({
    TableName: "AutoNexusTenants",
    Item: {
      tenantId,
      id: tenantId,
      name: "AutoNexus Demo Dealer",
      companyName: "AutoNexus Demo Dealer",
      plan: "demo",
      status: "active",
      createdAt: now,
      updatedAt: now
    }
  }));

  const roles = [
    {
      roleId: "role_demo_owner_admin",
      name: "Owner/Admin",
      description: "Full tenant administration",
      permissions: ownerAdminPermissions
    },
    {
      roleId: "role_demo_manager",
      name: "Manager",
      description: "Read users and settings",
      permissions: managerPermissions
    },
    {
      roleId: "role_demo_staff",
      name: "Staff",
      description: "Dashboard access only",
      permissions: staffPermissions
    }
  ];

  await Promise.all(roles.map((role) => db.send(new PutCommand({
    TableName: "AutoNexusRoles",
    Item: {
      ...role,
      id: role.roleId,
      tenantId,
      isSystemRole: true,
      createdAt: now,
      updatedAt: now
    }
  }))));

  await db.send(new PutCommand({
    TableName: "AutoNexusUsers",
    Item: {
      userId: "user_demo_admin",
      id: "user_demo_admin",
      tenantId,
      roleId: "role_demo_owner_admin",
      email: "admin@autonexus.demo",
      name: "Demo Admin",
      fullName: "Demo Admin",
      mobile: "+61 400 000 001",
      passwordHash: bcrypt.hashSync("Demo@12345", 12),
      status: "active",
      createdAt: now,
      updatedAt: now
    }
  }));
}

export async function handler(event: CloudFormationEvent) {
  try {
    if (event.RequestType !== "Delete") {
      await seedDemoData();
    }
    await sendResponse(event, "SUCCESS");
  } catch (error) {
    console.error(error);
    await sendResponse(event, "FAILED", error instanceof Error ? error.message : "Seed failed");
  }
}
