"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.DynamoAppointmentRepository = void 0;
const awsClients_1 = require("../infra/awsClients");
const lib_dynamodb_1 = require("@aws-sdk/lib-dynamodb");
class DynamoAppointmentRepository {
    constructor(tableName) {
        this.table = tableName;
    }
    async savePending(appointment) {
        const params = {
            TableName: this.table,
            Item: appointment,
        };
        await awsClients_1.ddbDocClient.send(new lib_dynamodb_1.PutCommand(params));
    }
    async updateStatus(insuredId, scheduleId, status) {
        const params = {
            TableName: this.table,
            Key: {
                insuredId: insuredId,
                scheduleId: Number(scheduleId), // 🔑 asegúrate de forzarlo a número
            },
            UpdateExpression: 'SET #s = :status, updatedAt = :u',
            ExpressionAttributeNames: { '#s': 'status' },
            ExpressionAttributeValues: { ':status': status, ':u': new Date().toISOString() },
        };
        const result = await awsClients_1.ddbDocClient.send(new lib_dynamodb_1.UpdateCommand(params));
    }
    async findByInsuredId(insuredId) {
        const params = {
            TableName: this.table,
            KeyConditionExpression: 'insuredId = :i',
            ExpressionAttributeValues: { ':i': insuredId },
        };
        const res = await awsClients_1.ddbDocClient.send(new lib_dynamodb_1.QueryCommand(params));
        return res.Items || [];
    }
}
exports.DynamoAppointmentRepository = DynamoAppointmentRepository;
