"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppointmentService = void 0;
const awsClients_1 = require("../infra/awsClients");
class AppointmentService {
    constructor(repo, snsTopicArn) {
        this.repo = repo;
        this.snsTopicArn = snsTopicArn;
    }
    validateRequest(body) {
        if (!body || !body.insuredId || !/^\d{5}$/.test(body.insuredId.toString()))
            throw new Error('insuredId debe tener 5 digitos');
        if (typeof body.scheduleId !== 'number')
            throw new Error('scheduleId debe ser un numero');
        if (!['PE', 'CL'].includes(body.countryISO))
            throw new Error('countryISO debe ser PE o CL');
    }
    async createAppointment(body) {
        this.validateRequest(body);
        const now = new Date().toISOString();
        const appointment = {
            appointmentId: `apt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
            insuredId: body.insuredId,
            scheduleId: body.scheduleId,
            countryISO: body.countryISO,
            status: 'pending',
            createdAt: now,
            payload: body.payload || {},
        };
        await this.repo.savePending(appointment);
        const publish = new awsClients_1.PublishCommand({
            TopicArn: this.snsTopicArn,
            Message: JSON.stringify(appointment),
            MessageAttributes: {
                countryISO: { DataType: 'String', StringValue: appointment.countryISO },
            },
        });
        await awsClients_1.snsClient.send(publish);
        return appointment;
    }
}
exports.AppointmentService = AppointmentService;
