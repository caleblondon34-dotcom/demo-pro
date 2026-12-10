import test from 'node:test';
import assert from 'node:assert/strict';
import { CLINIC_SERVICES, CLINIC_SPECIALISTS, DEFAULT_CLINIC_CONFIG } from '../data/clinicData';
import {
  buildCalendarIcsContent,
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  filterServices,
  filterSpecialists,
  generateUpcomingDates,
  getClinicInitials,
  hasValidationErrors,
  parseSlotTo24Hour,
  validateBookingForm,
  type BookingFormState,
} from './clinicLogic';

test('getClinicInitials extracts two clean initials from clinic names', () => {
  assert.equal(getClinicInitials('Clínica Vida & Sonrisa'), 'VS');
  assert.equal(getClinicInitials('Clínica Dental Pacífica'), 'DP');
  assert.equal(getClinicInitials('Odontología Integral'), 'OI');
});

test('filterServices filters accurately by mode, category, and search query', () => {
  const dentalOnly = filterServices(CLINIC_SERVICES, 'dental', 'Todos');
  assert.ok(dentalOnly.every((s) => s.modes.includes('dental')));
  assert.equal(
    dentalOnly.some((s) => s.id === 'medicina-general'),
    false
  );

  const medicalOnly = filterServices(CLINIC_SERVICES, 'medical', 'Todos');
  assert.ok(medicalOnly.every((s) => s.modes.includes('medical')));
  assert.equal(
    medicalOnly.some((s) => s.id === 'blanqueamiento-led'),
    false
  );

  const searchResult = filterServices(CLINIC_SERVICES, 'all', 'Todos', 'implantes');
  assert.equal(searchResult.length, 1);
  assert.equal(searchResult[0].id, 'implantes-coronas');
});

test('filterSpecialists returns only specialists matching clinic mode', () => {
  const dentalDocs = filterSpecialists(CLINIC_SPECIALISTS, 'dental');
  assert.equal(dentalDocs.length, 2);
  assert.ok(dentalDocs.every((d) => d.modes.includes('dental')));
});

test('validateBookingForm catches missing name, invalid Panama phone, and past dates', () => {
  const invalidForm: BookingFormState = {
    serviceId: 'limpieza-ultrasonica',
    branchId: 'obarrio',
    date: '2026-12-01',
    timeSlot: '',
    patientName: 'A',
    patientPhone: '123',
    modality: 'Con Seguro Médico Privado',
    insurer: '',
    notes: '',
  };

  const errors = validateBookingForm(invalidForm, '2026-12-10');
  assert.equal(hasValidationErrors(errors), true);
  assert.ok(errors.patientName);
  assert.ok(errors.patientPhone);
  assert.ok(errors.date);
  assert.ok(errors.timeSlot);
  assert.ok(errors.insurer);

  const validForm: BookingFormState = {
    serviceId: 'limpieza-ultrasonica',
    branchId: 'obarrio',
    date: '2026-12-12',
    timeSlot: '10:30 AM',
    patientName: 'Sofía Mendoza',
    patientPhone: '6452-8810',
    modality: 'Con Seguro Médico Privado',
    insurer: 'ASSA Compañía de Seguros',
    notes: 'Primera limpieza del año',
  };

  const noErrors = validateBookingForm(validForm, '2026-12-10');
  assert.equal(hasValidationErrors(noErrors), false);
});

test('buildWhatsAppMessage and buildWhatsAppUrl format clean wa.me link', () => {
  const form: BookingFormState = {
    serviceId: 'blanqueamiento-led',
    branchId: 'costa-del-este',
    date: '2026-12-12',
    timeSlot: '02:00 PM',
    patientName: 'Carlos Ruiz',
    patientPhone: '6123-4567',
    modality: 'Paciente Particular (Yappy / Tarjeta / Efectivo)',
    insurer: '',
    notes: '',
  };

  const msg = buildWhatsAppMessage(
    form,
    'Clínica Vida & Sonrisa',
    'Blanqueamiento Dental LED Clínico',
    '$180 USD',
    'Costa del Este',
    'VS-4821'
  );
  assert.match(msg, /VS-4821/);
  assert.match(msg, /Carlos Ruiz/);
  assert.match(msg, /Costa del Este/);

  const url = buildWhatsAppUrl('+507 6999-1122', msg);
  assert.ok(url.startsWith('https://wa.me/50769991122?text='));
});

test('generateUpcomingDates skips Sundays and returns requested count', () => {
  // 2026-12-11 is a Friday -> Sat 12, Mon 14, Tue 15, Wed 16, Thu 17
  const dates = generateUpcomingDates('2026-12-11', 6);
  assert.equal(dates.length, 6);
  assert.equal(dates[0].iso, '2026-12-11');
  assert.equal(dates[1].iso, '2026-12-12');
  assert.equal(dates[2].iso, '2026-12-14'); // Sunday Dec 13 skipped!
});

test('parseSlotTo24Hour and buildCalendarIcsContent generate valid ICS event', () => {
  assert.deepEqual(parseSlotTo24Hour('02:30 PM'), { hour: 14, minute: 30 });
  assert.deepEqual(parseSlotTo24Hour('09:00 AM'), { hour: 9, minute: 0 });

  const ics = buildCalendarIcsContent(
    {
      code: 'VS-1042',
      createdAt: '2026-12-10T12:00:00Z',
      serviceTitle: 'Limpieza Dental Ultrasónica',
      servicePrice: '$45 USD',
      branchName: 'Obarrio — Calle 50',
      date: '2026-12-14',
      timeSlot: '10:30 AM',
      patientName: 'Sofía Mendoza',
      patientPhone: '6452-8810',
      modality: 'Paciente Particular',
      whatsappMessage: 'Hola',
      whatsappUrl: 'https://wa.me/50760000000',
    },
    DEFAULT_CLINIC_CONFIG
  );

  assert.match(ics, /BEGIN:VCALENDAR/);
  assert.match(ics, /DTSTART:20261214T103000/);
  assert.match(ics, /SUMMARY:Cita Clínica Vida & Sonrisa/);
});
