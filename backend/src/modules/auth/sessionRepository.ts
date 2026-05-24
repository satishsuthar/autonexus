import { GetCommand, PutCommand, UpdateCommand } from "@aws-sdk/lib-dynamodb";
import { db } from "../../common/db/client.js";
import { tableNames } from "../../common/db/tables.js";
import type { SessionRecord } from "./types.js";

export const sessionRepository = {
  async create(session: SessionRecord) {
    await db.send(
      new PutCommand({
        TableName: tableNames.sessions,
        Item: session
      })
    );
  },

  async findActiveById(sessionId: string) {
    const result = await db.send(
      new GetCommand({
        TableName: tableNames.sessions,
        Key: { sessionId }
      })
    );

    const session = result.Item as SessionRecord | undefined;
    if (!session || session.status !== "active" || new Date(session.expiresAt) <= new Date()) {
      return undefined;
    }

    return session;
  },

  async revoke(sessionId: string) {
    await db.send(
      new UpdateCommand({
        TableName: tableNames.sessions,
        Key: { sessionId },
        UpdateExpression: "SET #status = :status",
        ExpressionAttributeNames: {
          "#status": "status"
        },
        ExpressionAttributeValues: {
          ":status": "revoked"
        }
      })
    );
  }
};
