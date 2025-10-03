export type CountryISO = 'PE' | 'CL';

export interface AppointmentRequest {
  insuredId: string; // 5 digits
  scheduleId: number;
  countryISO: CountryISO;
  payload?: {
    centerId?: number;
    specialtyId?: number;
    medicId?: number;
    date?: string;
  };
}
