import { GetCommand, PutCommand } from "@aws-sdk/lib-dynamodb";
import { db } from "../../common/db/client.js";
import { tableNames } from "../../common/db/tables.js";

export type TenantRecord = {
  tenantId: string;
  id?: string;
  name: string;
  companyName?: string;
  plan: "demo" | "standard";
  status: "active" | "inactive";
  createdAt: string;
  updatedAt?: string;
};

export const tenantRepository = {
  async findById(tenantId: string) {
    const result = await db.send(
      new GetCommand({
        TableName: tableNames.tenants,
        Key: { tenantId }
      })
    );

    return result.Item as TenantRecord | undefined;
  },

  async put(tenant: TenantRecord) {
    await db.send(
      new PutCommand({
        TableName: tableNames.tenants,
        Item: tenant
      })
    );
  }
};
