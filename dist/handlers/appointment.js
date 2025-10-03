"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const DynamoAppointmentRepository_1 = require("../repositories/DynamoAppointmentRepository");
const AppointmentService_1 = require("../services/AppointmentService");
const table = process.env.DYNAMO_TABLE || '';
const topicArn = process.env.SNS_TOPIC_ARN || '';
const repo = new DynamoAppointmentRepository_1.DynamoAppointmentRepository(table);
const service = new AppointmentService_1.AppointmentService(repo, topicArn);
//Función Lambda para registrar una cita médica
const handler = async (event) => {
    try {
        // Metodo POST para registrar una cita medica
        if (event.httpMethod === 'POST') {
            const body = JSON.parse(event.body || '{}');
            let appointment = await service.createAppointment(body);
            return {
                statusCode: 202,
                body: JSON.stringify({
                    appointment: {
                        appointmentId: appointment.appointmentId,
                        insuredId: appointment.insuredId,
                        scheduleId: appointment.scheduleId,
                        countryISO: appointment.countryISO,
                        status: appointment.status,
                    },
                    message: 'Agendamiento en proceso'
                })
            };
        }
        // Metodo GET para obtener la información de una cita medica junto con el estado
        if (event.httpMethod === 'GET') {
            const insuredId = event.pathParameters?.insuredId;
            if (!insuredId)
                return { statusCode: 400, body: 'insuredId es requerido' };
            const items = await repo.findByInsuredId(insuredId);
            return { statusCode: 200, body: JSON.stringify(items) };
        }
        return { statusCode: 405, body: 'Método no permitido' };
    }
    catch (err) {
        return { statusCode: 500, body: JSON.stringify({ message: err.message }) };
    }
};
exports.handler = handler;
