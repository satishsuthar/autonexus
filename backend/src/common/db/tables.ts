import type { CreateTableCommandInput } from "@aws-sdk/client-dynamodb";

export const tableNames = {
  tenants: "AutoNexusTenants",
  users: "AutoNexusUsers",
  roles: "AutoNexusRoles",
  sessions: "AutoNexusSessions",
  auditLogs: "AutoNexusAuditLogs"
} as const;

export const tableDefinitions: CreateTableCommandInput[] = [
  {
    TableName: tableNames.tenants,
    BillingMode: "PAY_PER_REQUEST",
    AttributeDefinitions: [{ AttributeName: "tenantId", AttributeType: "S" }],
    KeySchema: [{ AttributeName: "tenantId", KeyType: "HASH" }]
  },
  {
    TableName: tableNames.users,
    BillingMode: "PAY_PER_REQUEST",
    AttributeDefinitions: [
      { AttributeName: "userId", AttributeType: "S" },
      { AttributeName: "email", AttributeType: "S" },
      { AttributeName: "tenantId", AttributeType: "S" }
    ],
    KeySchema: [{ AttributeName: "userId", KeyType: "HASH" }],
    GlobalSecondaryIndexes: [
      {
        IndexName: "email-index",
        KeySchema: [{ AttributeName: "email", KeyType: "HASH" }],
        Projection: { ProjectionType: "ALL" }
      },
      {
        IndexName: "tenantId-index",
        KeySchema: [{ AttributeName: "tenantId", KeyType: "HASH" }],
        Projection: { ProjectionType: "ALL" }
      }
    ]
  },
  {
    TableName: tableNames.roles,
    BillingMode: "PAY_PER_REQUEST",
    AttributeDefinitions: [
      { AttributeName: "roleId", AttributeType: "S" },
      { AttributeName: "tenantId", AttributeType: "S" }
    ],
    KeySchema: [{ AttributeName: "roleId", KeyType: "HASH" }]
    ,
    GlobalSecondaryIndexes: [
      {
        IndexName: "tenantId-index",
        KeySchema: [{ AttributeName: "tenantId", KeyType: "HASH" }],
        Projection: { ProjectionType: "ALL" }
      }
    ]
  },
  {
    TableName: tableNames.sessions,
    BillingMode: "PAY_PER_REQUEST",
    AttributeDefinitions: [
      { AttributeName: "sessionId", AttributeType: "S" },
      { AttributeName: "userId", AttributeType: "S" }
    ],
    KeySchema: [{ AttributeName: "sessionId", KeyType: "HASH" }],
    GlobalSecondaryIndexes: [
      {
        IndexName: "userId-index",
        KeySchema: [{ AttributeName: "userId", KeyType: "HASH" }],
        Projection: { ProjectionType: "ALL" }
      }
    ]
  },
  {
    TableName: tableNames.auditLogs,
    BillingMode: "PAY_PER_REQUEST",
    AttributeDefinitions: [
      { AttributeName: "auditLogId", AttributeType: "S" },
      { AttributeName: "tenantId", AttributeType: "S" }
    ],
    KeySchema: [{ AttributeName: "auditLogId", KeyType: "HASH" }],
    GlobalSecondaryIndexes: [
      {
        IndexName: "tenantId-index",
        KeySchema: [{ AttributeName: "tenantId", KeyType: "HASH" }],
        Projection: { ProjectionType: "ALL" }
      }
    ]
  }
];
