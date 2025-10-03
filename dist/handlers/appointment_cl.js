"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const MySQLAppointmentRepository_1 = require("../repositories/MySQLAppointmentRepository");
const awsClients_1 = require("../infra/awsClients");
const repo = new MySQLAppointmentRepository_1.MySQLAppointmentRepository();
const busName = process.env.APPOINTMENTS_BUS_NAME;
//Función Lambda para procesar la información de la cita en Chile
const handler = async (event) => {
    for (const record of event.Records) {
        // 1. Parsear el body del mensaje SNS
        const body = JSON.parse(record.body);
        // 2. Extraer y parsear el Message real
        const message = JSON.parse(body.Message);
        // 3.- Guardar a RDS
        await repo.saveFinal(message);
        // 4.- Enviar confirmación a EventBridge
        await awsClients_1.eventBridgeClient.send(new awsClients_1.PutEventsCommand({
            Entries: [{
                    Source: 'appointments.service',
                    DetailType: 'appointment.confirmation',
                    Detail: JSON.stringify({ insuredId: message.insuredId, scheduleId: message.scheduleId, status: 'completed', countryISO: message.countryISO }),
                    EventBusName: busName
                }]
        }));
    }
};
exports.handler = handler;
