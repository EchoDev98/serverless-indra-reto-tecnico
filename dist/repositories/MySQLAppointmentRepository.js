"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MySQLAppointmentRepository = void 0;
class MySQLAppointmentRepository {
    async saveFinal(appointment) {
        const { insuredId, scheduleId, countryISO, payload, appointmentId } = appointment;
        // Implementación específica para guardar en MySQL
        // Esta es una simulación
        await new Promise(resolve => setTimeout(resolve, 1000));
        console.log(`Appointment ${appointmentId} proceso para ${countryISO == 'PE' ? 'PERU' : 'CHILE'}`);
    }
}
exports.MySQLAppointmentRepository = MySQLAppointmentRepository;
