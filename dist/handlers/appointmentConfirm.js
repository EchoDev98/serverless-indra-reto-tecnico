"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.handler = void 0;
const DynamoAppointmentRepository_1 = require("../repositories/DynamoAppointmentRepository");
const table = process.env.DYNAMO_TABLE || '';
const repo = new DynamoAppointmentRepository_1.DynamoAppointmentRepository(table);
//Función Lambda final que actualiza el status de la cita medica a "completado"
const handler = async (event) => {
    for (const record of event.Records) {
        let body;
        try {
            body = JSON.parse(record.body);
        }
        catch (err) {
            body = record.body;
        }
        const detail = body.detail ? body.detail : body;
        if (detail && detail.insuredId) {
            await repo.updateStatus(detail.insuredId, detail.scheduleId, detail.status || 'completed');
        }
    }
};
exports.handler = handler;
