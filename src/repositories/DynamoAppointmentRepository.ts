import { IAppointmentRepository } from './IAppointmentRepository';
import { Appointment } from '../models/Appointment';
import { ddbDocClient } from '../infra/awsClients';
import { PutCommand, UpdateCommand, QueryCommand } from '@aws-sdk/lib-dynamodb';

export class DynamoAppointmentRepository implements IAppointmentRepository {
  private table: string;
  constructor(tableName: string) {
    this.table = tableName;
  }

  async savePending(appointment: Appointment): Promise<void> {
    const params = {
      TableName: this.table,
      Item: appointment,
    };
    await ddbDocClient.send(new PutCommand(params));
  }

  async updateStatus(insuredId: string, scheduleId: number, status: string): Promise<void> {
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
    const result = await ddbDocClient.send(new UpdateCommand(params));
  }

  async findByInsuredId(insuredId: string): Promise<Appointment[]> {
    const params = {
      TableName: this.table,
      KeyConditionExpression: 'insuredId = :i',
      ExpressionAttributeValues: { ':i': insuredId },
    };
    const res = await ddbDocClient.send(new QueryCommand(params));
    return (res.Items as Appointment[]) || [];
  }
}
