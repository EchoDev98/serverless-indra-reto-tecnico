import { SQSEvent } from 'aws-lambda';
import { DynamoAppointmentRepository } from '../repositories/DynamoAppointmentRepository';

const table = process.env.DYNAMO_TABLE || '';
const repo = new DynamoAppointmentRepository(table);

//Función Lambda final que actualiza el status de la cita medica a "completado"
export const handler = async (event: SQSEvent) => {
  for (const record of event.Records) {
    let body: any;
    try {
      body = JSON.parse(record.body);
    } catch (err) {
      body = record.body;
    }
    const detail = body.detail ? body.detail : body;
    if (detail && detail.insuredId) {
      await repo.updateStatus(detail.insuredId, detail.scheduleId, detail.status || 'completed');
    }
  }
};
