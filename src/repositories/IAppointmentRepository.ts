import { Appointment } from '../models/Appointment';

export interface IAppointmentRepository {
  savePending(appointment: Appointment): Promise<void>;
  updateStatus(insuredId: string, scheduleId: number, status: string): Promise<void>;
  findByInsuredId(insuredId: string): Promise<Appointment[]>;
}
