import {
  CreateTableCommand,
  DynamoDBClient,
  ListTablesCommand,
  waitUntilTableExists
} from "@aws-sdk/client-dynamodb";
import { config } from "../utils/config.js";
import { tableDefinitions } from "./tables.js";

const client = new DynamoDBClient({
  region: config.awsRegion,
  endpoint: config.dynamoDbEndpoint
});

const existing = await client.send(new ListTablesCommand({}));
const names = new Set(existing.TableNames ?? []);

for (const definition of tableDefinitions) {
  if (!definition.TableName || names.has(definition.TableName)) {
    console.log(`Skipped existing table ${definition.TableName}`);
    continue;
  }

  await client.send(new CreateTableCommand(definition));
  await waitUntilTableExists(
    { client, maxWaitTime: 60 },
    { TableName: definition.TableName }
  );
  console.log(`Created table ${definition.TableName}`);
}
