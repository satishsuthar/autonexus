import { GetCommand, PutCommand, QueryCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { db } from "../../common/db/client.js";
import { tableNames } from "../../common/db/tables.js";
import type { UserRecord } from "./types.js";

export const userRepository = {
  async findByEmail(email: string) {
    const result = await db.send(
      new QueryCommand({
        TableName: tableNames.users,
        IndexName: "email-index",
        KeyConditionExpression: "email = :email",
        ExpressionAttributeValues: {
          ":email": email.toLowerCase()
        },
        Limit: 1
      })
    );

    return result.Items?.[0] as UserRecord | undefined;
  },

  async findById(userId: string) {
    const result = await db.send(
      new GetCommand({
        TableName: tableNames.users,
        Key: { userId }
      })
    );

    return result.Item as UserRecord | undefined;
  },

  async listByTenant(tenantId: string) {
    const result = await db.send(
      new QueryCommand({
        TableName: tableNames.users,
        IndexName: "tenantId-index",
        KeyConditionExpression: "tenantId = :tenantId",
        ExpressionAttributeValues: {
          ":tenantId": tenantId
        }
      })
    );

    return (result.Items ?? []) as UserRecord[];
  },

  async put(user: UserRecord) {
    await db.send(
      new PutCommand({
        TableName: tableNames.users,
        Item: { ...user, email: user.email.toLowerCase() }
      })
    );
  },

  async update(userId: string, updates: Partial<UserRecord>) {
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
        TableName: tableNames.users,
        Key: { userId },
        UpdateExpression: `SET ${expressions.join(", ")}`,
        ExpressionAttributeNames: names,
        ExpressionAttributeValues: values
      })
    );
  }
};
