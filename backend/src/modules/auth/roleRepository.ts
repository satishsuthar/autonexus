import { DeleteCommand, GetCommand, PutCommand, QueryCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { db } from "../../common/db/client.js";
import { tableNames } from "../../common/db/tables.js";
import type { RoleRecord } from "./types.js";

export const roleRepository = {
  async findById(roleId: string) {
    const result = await db.send(
      new GetCommand({
        TableName: tableNames.roles,
        Key: { roleId }
      })
    );

    return result.Item as RoleRecord | undefined;
  },

  async listByTenant(tenantId: string) {
    const result = await db.send(
      new QueryCommand({
        TableName: tableNames.roles,
        IndexName: "tenantId-index",
        KeyConditionExpression: "tenantId = :tenantId",
        ExpressionAttributeValues: {
          ":tenantId": tenantId
        }
      })
    );

    return (result.Items ?? []) as RoleRecord[];
  },

  async put(role: RoleRecord) {
    await db.send(
      new PutCommand({
        TableName: tableNames.roles,
        Item: role
      })
    );
  },

  async update(roleId: string, updates: Partial<RoleRecord>) {
    const entries = Object.entries(updates).filter(([, value]) => value !== undefined);
    if (!entries.length) {
      return;
    }

    const names: Record<string, string> = {};
    const values: Record<string, unknown> = {};
    const expressions = entries.map(([key, value]) => {
      names[`#${key}`] = key;
      values[`:${key}`] = value;
      return `#${key} = :${key}`;
    });

    await db.send(
      new UpdateCommand({
        TableName: tableNames.roles,
        Key: { roleId },
        UpdateExpression: `SET ${expressions.join(", ")}`,
        ExpressionAttributeNames: names,
        ExpressionAttributeValues: values
      })
    );
  },

  async delete(roleId: string) {
    await db.send(
      new DeleteCommand({
        TableName: tableNames.roles,
        Key: { roleId }
      })
    );
  }
};
