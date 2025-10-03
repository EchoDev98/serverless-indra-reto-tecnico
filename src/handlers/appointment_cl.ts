import { SQSEvent } from 'aws-lambda';
import { MySQLAppointmentRepository } from '../repositories/MySQLAppointmentRepository';
import { eventBridgeClient, PutEventsCommand } from '../infra/awsClients';

const repo = new MySQLAppointmentRepository();
const busName = process.env.APPOINTMENTS_BUS_NAME;

//Función Lambda para procesar la información de la cita en Chile
export const handler = async (event: SQSEvent) => {
  for (const record of event.Records) {
    // 1. Parsear el body del mensaje SNS
    const body = JSON.parse(record.body);

    // 2. Extraer y parsear el Message real
    const message = JSON.parse(body.Message);

    // 3.- Guardar a RDS
    await repo.saveFinal(message);

    // 4.- Enviar confirmación a EventBridge
    await eventBridgeClient.send(new PutEventsCommand({
      Entries: [{
        Source: 'appointments.service',
        DetailType: 'appointment.confirmation',
        Detail: JSON.stringify({ insuredId: message.insuredId, scheduleId: message.scheduleId, status: 'completed', countryISO: message.countryISO }),
        EventBusName: busName
      }]
    }));
  }
};
