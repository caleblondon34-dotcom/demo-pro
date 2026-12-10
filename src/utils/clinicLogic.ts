import type {
  ClinicConfig,
  ClinicMode,
  ClinicService,
  ClinicSpecialist,
  ServiceCategory,
} from '../data/clinicData';

export type CategoryFilter = 'Todos' | ServiceCategory;

export interface BookingFormState {
  serviceId: string;
  branchId: string;
  date: string;
  timeSlot: string;
  patientName: string;
  patientPhone: string;
  modality: string;
  insurer: string;
  notes: string;
}

export interface BookingValidationErrors {
  patientName?: string;
  patientPhone?: string;
  date?: string;
  timeSlot?: string;
  insurer?: string;
}

export interface ConfirmedAppointment {
  code: string;
  createdAt: string;
  serviceTitle: string;
  servicePrice: string;
  branchName: string;
  date: string;
  timeSlot: string;
  patientName: string;
  patientPhone: string;
  modality: string;
  insurer?: string;
  notes?: string;
  whatsappMessage: string;
  whatsappUrl: string;
}

export interface UpcomingDateOption {
  iso: string;
  dayShort: string;
  dayNumber: string;
  monthShort: string;
}

export function getClinicInitials(name: string): string {
  const cleaned = name
    .replace(/cl[ií]nica/gi, '')
    .trim()
    .split(/\s+/)
    .filter((w) => w.length > 0 && w !== '&' && w.toLowerCase() !== 'de' && w.toLowerCase() !== 'y');

  if (cleaned.length >= 2) {
    return (cleaned[0][0] + cleaned[1][0]).toUpperCase();
  }
  if (cleaned.length === 1 && cleaned[0].length >= 2) {
    return cleaned[0].slice(0, 2).toUpperCase();
  }
  return 'CV';
}

export function filterServices(
  services: ClinicService[],
  mode: ClinicMode,
  categoryFilter: CategoryFilter,
  searchQuery = ''
): ClinicService[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  return services.filter((service) => {
    const matchesMode = mode === 'all' || service.modes.includes(mode);
    if (!matchesMode) return false;

    const matchesCategory = categoryFilter === 'Todos' || service.category === categoryFilter;
    if (!matchesCategory) return false;

    if (!normalizedQuery) return true;
    return (
      service.title.toLowerCase().includes(normalizedQuery) ||
      service.description.toLowerCase().includes(normalizedQuery) ||
      service.category.toLowerCase().includes(normalizedQuery)
    );
  });
}

export function filterSpecialists(
  specialists: ClinicSpecialist[],
  mode: ClinicMode
): ClinicSpecialist[] {
  if (mode === 'all') return specialists;
  return specialists.filter((doc) => doc.modes.includes(mode));
}

export function getModeHeroCopy(mode: ClinicMode): {
  kicker: string;
  headline: string;
  subcopy: string;
  heroBadgeTitle: string;
  heroBadgePrice: string;
} {
  if (mode === 'dental') {
    return {
      kicker: 'Odontología Digital & Estética en Panamá',
      headline: 'Odontología de precisión y estética dental sin dolor',
      subcopy:
        'Escaneo intraoral 3D, limpiezas ultrasónicas, ortodoncia invisible e implantes con reserva inmediata por WhatsApp. Aceptamos Yappy, tarjetas y seguros dentales.',
      heroBadgeTitle: 'Evaluación dental + Plan digital 3D',
      heroBadgePrice: 'Confirmación vía WhatsApp · Desde $35 USD',
    };
  }
  if (mode === 'medical') {
    return {
      kicker: 'Medicina General, Preventiva & Pediatría en Panamá',
      headline: 'Consultas médicas puntuales, humanas y sin filas',
      subcopy:
        'Medicina general, chequeos preventivos ejecutivos, control pediátrico y certificados médicos en Ciudad de Panamá. Confirmación directa por WhatsApp y facturación para seguros.',
      heroBadgeTitle: 'Consulta médica integral el mismo día',
      heroBadgePrice: 'Atención sin esperas · Desde $35 USD',
    };
  }
  return {
    kicker: 'Odontología & Medicina Integral en Panamá',
    headline: 'Cuidamos tu sonrisa y tu salud con tecnología de vanguardia',
    subcopy:
      'Atención cálida, diagnósticos digitales precisos y reserva inmediata por WhatsApp. Aceptamos seguros privados, tarjetas y Yappy en nuestras sedes de Ciudad de Panamá.',
    heroBadgeTitle: 'Evaluación inicial + Plan de tratamiento',
    heroBadgePrice: 'Confirmación inmediata vía WhatsApp · Desde $35 USD',
  };
}

export function normalizePhoneDigits(phone: string): string {
  return phone.replace(/\D/g, '');
}

export function validateBookingForm(
  form: BookingFormState,
  todayIso: string
): BookingValidationErrors {
  const errors: BookingValidationErrors = {};

  const trimmedName = form.patientName.trim();
  if (trimmedName.length < 2) {
    errors.patientName = 'Por favor ingresa el nombre completo del paciente.';
  }

  const digits = normalizePhoneDigits(form.patientPhone);
  if (digits.length < 7 || digits.length > 15) {
    errors.patientPhone = 'Ingresa un teléfono o WhatsApp válido (ej. 6123-4567).';
  }

  if (!form.date || form.date < todayIso) {
    errors.date = 'Selecciona una fecha igual o posterior a hoy.';
  }

  if (!form.timeSlot) {
    errors.timeSlot = 'Selecciona un horario disponible.';
  }

  if (form.modality === 'Con Seguro Médico Privado' && !form.insurer.trim()) {
    errors.insurer = 'Selecciona tu aseguradora.';
  }

  return errors;
}

export function hasValidationErrors(errors: BookingValidationErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildWhatsAppMessage(
  form: BookingFormState,
  clinicName: string,
  serviceTitle: string,
  servicePrice: string,
  branchName: string,
  bookingCode?: string
): string {
  const lines = [
    `Hola *${clinicName}*, me gustaría confirmar mi solicitud de cita${bookingCode ? ` (*Código ${bookingCode}*)` : ''}:`,
    `• *Servicio:* ${serviceTitle} (${servicePrice})`,
    `• *Sucursal:* ${branchName}`,
    `• *Fecha:* ${form.date}`,
    `• *Horario:* ${form.timeSlot}`,
    `• *Paciente:* ${form.patientName.trim() || 'Por confirmar'}`,
    `• *Teléfono:* ${form.patientPhone.trim() || 'Por confirmar'}`,
    `• *Modalidad:* ${form.modality}${form.modality === 'Con Seguro Médico Privado' && form.insurer ? ` (${form.insurer})` : ''}`,
  ];

  if (form.notes.trim()) {
    lines.push(`• *Notas:* ${form.notes.trim()}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(whatsappDigits: string, message: string): string {
  const cleanDigits = normalizePhoneDigits(whatsappDigits) || '50760000000';
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}

export function generateBookingCode(seedDate = new Date()): string {
  const suffix = String(seedDate.getTime()).slice(-4);
  return `VS-${suffix}`;
}

export function generateUpcomingDates(startDateIso: string, count = 6): UpcomingDateOption[] {
  const dayNames = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
  const monthNames = ['Ene', 'Feb', 'Mar', 'Abr', 'May', 'Jun', 'Jul', 'Ago', 'Sep', 'Oct', 'Nov', 'Dic'];

  const [y, m, d] = startDateIso.split('-').map(Number);
  const cursor = new Date(y, m - 1, d);
  const result: UpcomingDateOption[] = [];

  while (result.length < count) {
    const dayOfWeek = cursor.getDay();
    if (dayOfWeek !== 0) {
      const yyyy = cursor.getFullYear();
      const mm = String(cursor.getMonth() + 1).padStart(2, '0');
      const dd = String(cursor.getDate()).padStart(2, '0');
      result.push({
        iso: `${yyyy}-${mm}-${dd}`,
        dayShort: dayNames[dayOfWeek],
        dayNumber: dd,
        monthShort: monthNames[cursor.getMonth()],
      });
    }
    cursor.setDate(cursor.getDate() + 1);
  }

  return result;
}

export function parseSlotTo24Hour(timeSlot: string): { hour: number; minute: number } {
  const match = timeSlot.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return { hour: 9, minute: 0 };

  let hour = parseInt(match[1], 10);
  const minute = parseInt(match[2], 10);
  const period = match[3].toUpperCase();

  if (period === 'PM' && hour !== 12) hour += 12;
  if (period === 'AM' && hour === 12) hour = 0;

  return { hour, minute };
}

export function buildCalendarIcsContent(
  appointment: ConfirmedAppointment,
  clinic: ClinicConfig
): string {
  const [year, month, day] = appointment.date.split('-');
  const { hour, minute } = parseSlotTo24Hour(appointment.timeSlot);
  const startHour = String(hour).padStart(2, '0');
  const startMin = String(minute).padStart(2, '0');
  const endHour = String((hour + 1) % 24).padStart(2, '0');

  const dtStart = `${year}${month}${day}T${startHour}${startMin}00`;
  const dtEnd = `${year}${month}${day}T${endHour}${startMin}00`;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Clinica Demo Panama//Reservas//ES',
    'BEGIN:VEVENT',
    `UID:${appointment.code}@clinicapanama.demo`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:Cita ${clinic.name} — ${appointment.serviceTitle}`,
    `LOCATION:${appointment.branchName}, ${clinic.location}`,
    `DESCRIPTION:Paciente: ${appointment.patientName}\\nModalidad: ${appointment.modality}\\nCódigo: ${appointment.code}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}
