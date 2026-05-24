import { PutCommand } from "@aws-sdk/lib-dynamodb";
import { db } from "../../common/db/client.js";
import { tableNames } from "../../common/db/tables.js";
import { config } from "../../common/utils/config.js";
import type { AuditLogRecord } from "./types.js";

export const auditRepository = {
  async create(auditLog: AuditLogRecord) {
    if (config.localDemoMode) {
      return;
    }

    await db.send(
      new PutCommand({
        TableName: tableNames.auditLogs,
        Item: auditLog
      })
    );
  }
};
