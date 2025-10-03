import { IAppointmentRepository } from '../repositories/IAppointmentRepository';
import { snsClient, PublishCommand } from '../infra/awsClients';
import { Appointment } from '../models/Appointment';

export class AppointmentService {
  private repo: IAppointmentRepository;
  private snsTopicArn: string;

  constructor(repo: IAppointmentRepository, snsTopicArn: string) {
    this.repo = repo;
    this.snsTopicArn = snsTopicArn;
  }

  validateRequest(body: any) {
    if (!body || !body.insuredId || !/^\d{5}$/.test(body.insuredId.toString())) throw new Error('insuredId debe tener 5 digitos');
    if (typeof body.scheduleId !== 'number') throw new Error('scheduleId debe ser un numero');
    if (!['PE', 'CL'].includes(body.countryISO)) throw new Error('countryISO debe ser PE o CL');
  }

  async createAppointment(body: any) {
    
    this.validateRequest(body);
    const now = new Date().toISOString();
    const appointment: Appointment = {
      appointmentId: `apt_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      insuredId: body.insuredId,
      scheduleId: body.scheduleId,
      countryISO: body.countryISO,
      status: 'pending',
      createdAt: now,
      payload: body.payload || {},
    };

    await this.repo.savePending(appointment);

    const publish = new PublishCommand({
      TopicArn: this.snsTopicArn,
      Message: JSON.stringify(appointment),
      MessageAttributes: {
        countryISO: { DataType: 'String', StringValue: appointment.countryISO },
      },
    });

    await snsClient.send(publish);

    return appointment;
  }
}
