import { DynamoDBClient } from "@aws-sdk/client-dynamodb";
import { DynamoDBDocumentClient } from "@aws-sdk/lib-dynamodb";
import { config } from "../utils/config.js";

export const dynamoClient = new DynamoDBClient({
  region: config.awsRegion,
  endpoint: config.dynamoDbEndpoint
});

export const db = DynamoDBDocumentClient.from(dynamoClient, {
  marshallOptions: {
    removeUndefinedValues: true
  }
});
