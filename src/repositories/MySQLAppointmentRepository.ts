import { Appointment } from '../models/Appointment';

export class MySQLAppointmentRepository {
  async saveFinal(appointment: Appointment): Promise<void> {
    const { insuredId, scheduleId, countryISO, payload, appointmentId } = appointment;
     // Implementación específica para guardar en MySQL
    // Esta es una simulación
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log(`Appointment ${appointmentId} proceso para ${countryISO == 'PE' ? 'PERU' : 'CHILE'}`);

  }
}
