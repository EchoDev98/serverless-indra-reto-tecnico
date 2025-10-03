import { SNSClient, PublishCommand } from '@aws-sdk/client-sns';
import { DynamoDBClient } from '@aws-sdk/client-dynamodb';
import { DynamoDBDocumentClient } from '@aws-sdk/lib-dynamodb';
import { SQSClient } from '@aws-sdk/client-sqs';
import { EventBridgeClient, PutEventsCommand } from '@aws-sdk/client-eventbridge';

export const snsClient = new SNSClient({});
export const dynamoClient = new DynamoDBClient({});
export const ddbDocClient = DynamoDBDocumentClient.from(dynamoClient);
export const sqsClient = new SQSClient({});
export const eventBridgeClient = new EventBridgeClient({});

export { PublishCommand, PutEventsCommand };
