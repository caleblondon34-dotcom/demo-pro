import {
  Calendar,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  MapPin,
  MessageCircle,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import {
  ATTENDANCE_MODALITIES,
  CLINIC_BRANCHES,
  PANAMA_INSURERS,
  TIME_SLOTS,
  type ClinicConfig,
  type ClinicService,
} from '../data/clinicData';
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  generateUpcomingDates,
  hasValidationErrors,
  validateBookingForm,
  type BookingFormState,
  type BookingValidationErrors,
  type ConfirmedAppointment,
} from '../utils/clinicLogic';

interface BookingSectionProps {
  clinic: ClinicConfig;
  services: ClinicService[];
  form: BookingFormState;
  todayIso: string;
  selectedDoctorNote?: string;
  recentAppointments: ConfirmedAppointment[];
  onFormChange: (patch: Partial<BookingFormState>) => void;
  onConfirmBooking: (appointment: ConfirmedAppointment) => void;
  onPreviewBooking: (appointment: ConfirmedAppointment) => void;
}

export function BookingSection({
  clinic,
  services,
  form,
  todayIso,
  selectedDoctorNote,
  recentAppointments,
  onFormChange,
  onConfirmBooking,
  onPreviewBooking,
}: BookingSectionProps) {
  const [errors, setErrors] = useState<BookingValidationErrors>({});
  const [showRawMessage, setShowRawMessage] = useState(false);

  const selectedService = useMemo(
    () => services.find((s) => s.id === form.serviceId) ?? services[0],
    [services, form.serviceId]
  );

  const selectedBranch = useMemo(
    () => CLINIC_BRANCHES.find((b) => b.id === form.branchId) ?? CLINIC_BRANCHES[0],
    [form.branchId]
  );

  const upcomingDates = useMemo(() => generateUpcomingDates(todayIso, 6), [todayIso]);

  const previewMessage = useMemo(
    () =>
      buildWhatsAppMessage(
        form,
        clinic.name,
        selectedService?.title ?? 'Evaluación general',
        selectedService?.priceLabel ?? '$35 USD',
        selectedBranch.name
      ),
    [form, clinic.name, selectedService, selectedBranch]
  );

  const urgencyWhatsAppUrl = buildWhatsAppUrl(
    clinic.whatsapp,
    `Hola ${clinic.name}, necesito consultar disponibilidad para una urgencia hoy en ${selectedBranch.name}.`
  );

  const handleFieldChange = (patch: Partial<BookingFormState>) => {
    onFormChange(patch);
    // Clear relevant error immediately on edit
    setErrors((prev) => {
      const next = { ...prev };
      if ('patientName' in patch) delete next.patientName;
      if ('patientPhone' in patch) delete next.patientPhone;
      if ('date' in patch) delete next.date;
      if ('timeSlot' in patch) delete next.timeSlot;
      if ('insurer' in patch || 'modality' in patch) delete next.insurer;
      return next;
    });
  };

  const buildAppointmentRecord = (codePrefix = 'VS'): ConfirmedAppointment => {
    const code = `${codePrefix}-${String(Date.now()).slice(-4)}`;
    const whatsappMessage = buildWhatsAppMessage(
      form,
      clinic.name,
      selectedService?.title ?? 'Evaluación general',
      selectedService?.priceLabel ?? '$35 USD',
      selectedBranch.name,
      code
    );

    return {
      code,
      createdAt: new Date().toISOString(),
      serviceTitle: selectedService?.title ?? 'Evaluación general',
      servicePrice: selectedService?.priceLabel ?? '$35 USD',
      branchName: selectedBranch.name,
      date: form.date,
      timeSlot: form.timeSlot,
      patientName: form.patientName.trim() || 'Paciente (Vista Previa)',
      patientPhone: form.patientPhone.trim() || 'Por confirmar',
      modality: form.modality,
      insurer: form.modality === 'Con Seguro Médico Privado' ? form.insurer : undefined,
      notes: form.notes.trim() || undefined,
      whatsappMessage,
      whatsappUrl: buildWhatsAppUrl(clinic.whatsapp, whatsappMessage),
    };
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateBookingForm(form, todayIso);
    if (hasValidationErrors(validation)) {
      setErrors(validation);
      return;
    }
    setErrors({});
    onConfirmBooking(buildAppointmentRecord('VS'));
  };

  const handlePreviewClick = () => {
    onPreviewBooking(buildAppointmentRecord('PREV'));
  };

  return (
    <section id="reservas" className="bg-[#F1F4F2] py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Left Column: Steps, Selected Branch Details, Recent Bookings */}
          <div className="flex flex-col justify-between rounded-2xl bg-[var(--clinic-primary)] p-7 text-white sm:p-9 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-emerald-200/90">
                Reserva Directa en Línea
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold leading-tight text-white"
                style={{ textWrap: 'balance' }}
              >
                Agenda tu cita en menos de 30 segundos
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-stone-200">
                Selecciona tu tratamiento, sucursal y horario disponible. Generamos tu comprobante
                al instante para confirmación inmediata por WhatsApp.
              </p>

              <ol className="mt-8 space-y-5">
                <li className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 font-mono text-xs font-semibold text-white">
                    1
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Elige especialidad y horario real
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-stone-300">
                      Sin llamadas en espera ni formularios interminables.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 font-mono text-xs font-semibold text-white">
                    2
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Envío estructurado a recepción
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-stone-300">
                      Los datos llegan completos por WhatsApp para bloquear tu cupo.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/15 font-mono text-xs font-semibold text-white">
                    3
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      Recordatorio 24h antes de tu cita
                    </p>
                    <p className="mt-0.5 text-xs leading-relaxed text-stone-300">
                      Descarga tu evento al calendario (.ics) al confirmar.
                    </p>
                  </div>
                </li>
              </ol>

              {/* Selected Branch Card */}
              <div className="mt-8 rounded-xl border border-white/15 bg-white/10 p-4">
                <div className="flex items-start gap-2.5">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-emerald-200" aria-hidden="true" />
                  <div>
                    <p className="text-xs font-semibold text-emerald-100">
                      Sede seleccionada: {selectedBranch.name}
                    </p>
                    <p className="mt-1 text-xs text-stone-200">{selectedBranch.address}</p>
                    <p className="mt-1 text-xs text-stone-300">{selectedBranch.parking}</p>
                    <p className="mt-2 font-mono text-[11px] text-stone-200 tabular-nums">
                      Lun–Vie {selectedBranch.hoursWeekday} · Sáb {selectedBranch.hoursSaturday}
                    </p>
                  </div>
                </div>
              </div>

              {recentAppointments.length > 0 && (
                <div className="mt-5 rounded-xl border border-white/15 bg-black/20 p-4">
                  <p className="text-xs font-semibold text-emerald-200">
                    Solicitudes registradas en esta sesión ({recentAppointments.length})
                  </p>
                  <ul className="mt-2 space-y-2">
                    {recentAppointments.slice(0, 2).map((item) => (
                      <li
                        key={item.code}
                        className="flex items-center justify-between gap-2 text-xs text-stone-200"
                      >
                        <span className="truncate">
                          <span className="font-mono text-emerald-200">{item.code}</span> ·{' '}
                          {item.patientName} ({item.timeSlot})
                        </span>
                        <button
                          type="button"
                          onClick={() => onPreviewBooking(item)}
                          className="shrink-0 font-semibold text-white underline underline-offset-2 hover:text-emerald-200"
                        >
                          Ver
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div className="mt-8 border-t border-white/15 pt-6">
              <p className="text-xs text-stone-300">
                ¿Dolor dental agudo o consulta médica urgente hoy?
              </p>
              <a
                href={urgencyWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--clinic-accent)] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--clinic-accent-hover)] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Consultar urgencia ahora</span>
              </a>
            </div>
          </div>

          {/* Right Column: Validated Interactive Form */}
          <form
            onSubmit={handleSubmit}
            noValidate
            className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 lg:col-span-7"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 pb-4">
                <div>
                  <h3 className="text-lg font-semibold text-[#111C18]">
                    Formulario de Solicitud de Cita
                  </h3>
                  <p className="text-xs text-[#52635D]">
                    Solo demostración: puedes usar datos de prueba para ver la experiencia completa.
                  </p>
                </div>
                {selectedDoctorNote && (
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--clinic-primary)]">
                    <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                    <span>Con {selectedDoctorNote}</span>
                  </span>
                )}
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Service Selector */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-service"
                    className="block text-xs font-semibold text-[#111C18]"
                  >
                    Servicio o especialidad
                  </label>
                  <select
                    id="booking-service"
                    value={selectedService?.id ?? ''}
                    onChange={(e) => handleFieldChange({ serviceId: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
                  >
                    {services.map((service) => (
                      <option key={service.id} value={service.id}>
                        {service.title} ({service.priceLabel})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Branch Selector */}
                <div>
                  <label
                    htmlFor="booking-branch"
                    className="block text-xs font-semibold text-[#111C18]"
                  >
                    Sucursal / Sede
                  </label>
                  <select
                    id="booking-branch"
                    value={form.branchId}
                    onChange={(e) => {
                      const nextBranch = CLINIC_BRANCHES.find((b) => b.id === e.target.value);
                      const slotOccupied = nextBranch?.occupiedSlots.includes(form.timeSlot);
                      handleFieldChange({
                        branchId: e.target.value,
                        timeSlot: slotOccupied ? '10:30 AM' : form.timeSlot,
                      });
                    }}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
                  >
                    {CLINIC_BRANCHES.map((branch) => (
                      <option key={branch.id} value={branch.id}>
                        {branch.name}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Exact Date Input */}
                <div>
                  <label
                    htmlFor="booking-date"
                    className="block text-xs font-semibold text-[#111C18]"
                  >
                    Fecha preferida
                  </label>
                  <input
                    id="booking-date"
                    type="date"
                    min={todayIso}
                    value={form.date}
                    onChange={(e) => handleFieldChange({ date: e.target.value })}
                    aria-invalid={Boolean(errors.date)}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 font-mono text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
                  />
                  {errors.date && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.date}
                    </p>
                  )}
                </div>

                {/* Quick 6-Day Date Strip */}
                <div className="sm:col-span-2">
                  <span className="block text-xs font-medium text-[#52635D]">
                    Próximos días hábiles con cupo disponible
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                    {upcomingDates.map((d) => {
                      const active = form.date === d.iso;
                      return (
                        <button
                          key={d.iso}
                          type="button"
                          onClick={() => handleFieldChange({ date: d.iso })}
                          aria-pressed={active}
                          className={`flex flex-col items-center rounded-xl border px-2 py-2 text-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)] ${
                            active
                              ? 'border-[var(--clinic-primary)] bg-[var(--clinic-primary)] text-white'
                              : 'border-stone-200 bg-[#F8F9F7] text-[#111C18] hover:border-stone-300'
                          }`}
                        >
                          <span className="text-[11px] font-medium opacity-80">{d.dayShort}</span>
                          <span className="font-mono text-sm font-semibold tabular-nums">
                            {d.dayNumber} {d.monthShort}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Time Slots */}
                <div className="sm:col-span-2">
                  <span className="block text-xs font-semibold text-[#111C18]">
                    Horario disponible en {selectedBranch.name}
                  </span>
                  <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3">
                    {TIME_SLOTS.map((slot) => {
                      const occupied = selectedBranch.occupiedSlots.includes(slot.time);
                      const active = form.timeSlot === slot.time && !occupied;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={occupied}
                          onClick={() => handleFieldChange({ timeSlot: slot.time })}
                          aria-pressed={active}
                          className={`flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)] ${
                            occupied
                              ? 'cursor-not-allowed border-stone-200 bg-stone-100 text-stone-400 line-through'
                              : active
                                ? 'border-[var(--clinic-primary)] bg-[var(--clinic-primary)] text-white'
                                : 'border-stone-200 bg-white text-[#111C18] hover:border-[var(--clinic-primary)]'
                          }`}
                        >
                          <span className="font-mono tabular-nums">{slot.time}</span>
                          <span className="text-[11px] font-normal opacity-80">
                            {occupied ? 'Ocupado' : slot.period}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.timeSlot}
                    </p>
                  )}
                </div>

                {/* Patient Name */}
                <div>
                  <label
                    htmlFor="booking-name"
                    className="block text-xs font-semibold text-[#111C18]"
                  >
                    Nombre del paciente <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-name"
                    type="text"
                    value={form.patientName}
                    onChange={(e) => handleFieldChange({ patientName: e.target.value })}
                    placeholder="Ej. María González"
                    aria-invalid={Boolean(errors.patientName)}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#111C18] placeholder:text-stone-400 focus:bg-white focus:outline-none ${
                      errors.patientName
                        ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                        : 'border-stone-300 bg-[#F8F9F7] focus:border-[var(--clinic-primary)]'
                    }`}
                  />
                  {errors.patientName && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.patientName}
                    </p>
                  )}
                </div>

                {/* Patient WhatsApp */}
                <div>
                  <label
                    htmlFor="booking-phone"
                    className="block text-xs font-semibold text-[#111C18]"
                  >
                    Teléfono / WhatsApp <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="booking-phone"
                    type="tel"
                    value={form.patientPhone}
                    onChange={(e) => handleFieldChange({ patientPhone: e.target.value })}
                    placeholder="Ej. 6123-4567"
                    aria-invalid={Boolean(errors.patientPhone)}
                    className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 font-mono text-sm text-[#111C18] placeholder:font-sans placeholder:text-stone-400 focus:bg-white focus:outline-none ${
                      errors.patientPhone
                        ? 'border-red-500 bg-red-50/40 focus:border-red-600'
                        : 'border-stone-300 bg-[#F8F9F7] focus:border-[var(--clinic-primary)]'
                    }`}
                  />
                  {errors.patientPhone && (
                    <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                      {errors.patientPhone}
                    </p>
                  )}
                </div>

                {/* Modality */}
                <div
                  className={
                    form.modality === 'Con Seguro Médico Privado' ? 'sm:col-span-1' : 'sm:col-span-2'
                  }
                >
                  <label
                    htmlFor="booking-modality"
                    className="block text-xs font-semibold text-[#111C18]"
                  >
                    Modalidad de atención
                  </label>
                  <select
                    id="booking-modality"
                    value={form.modality}
                    onChange={(e) => handleFieldChange({ modality: e.target.value })}
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
                  >
                    {ATTENDANCE_MODALITIES.map((mod) => (
                      <option key={mod} value={mod}>
                        {mod}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Conditional Panama Insurance Selector */}
                {form.modality === 'Con Seguro Médico Privado' && (
                  <div>
                    <label
                      htmlFor="booking-insurer"
                      className="block text-xs font-semibold text-[#111C18]"
                    >
                      Aseguradora en Panamá
                    </label>
                    <select
                      id="booking-insurer"
                      value={form.insurer}
                      onChange={(e) => handleFieldChange({ insurer: e.target.value })}
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
                    >
                      {PANAMA_INSURERS.map((ins) => (
                        <option key={ins} value={ins}>
                          {ins}
                        </option>
                      ))}
                    </select>
                    {errors.insurer && (
                      <p className="mt-1 text-xs font-medium text-red-700" role="alert">
                        {errors.insurer}
                      </p>
                    )}
                  </div>
                )}

                {/* Optional Notes */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold text-[#111C18]"
                  >
                    Motivo o notas adicionales (opcional)
                  </label>
                  <input
                    id="booking-notes"
                    type="text"
                    value={form.notes}
                    onChange={(e) => handleFieldChange({ notes: e.target.value })}
                    placeholder="Ej. Sensibilidad en molar derecho, necesito factura para reembolso"
                    className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111C18] placeholder:text-stone-400 focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>

              {/* Structured Summary Card instead of raw markdown dump */}
              <div className="mt-6 rounded-xl border border-stone-200 bg-[#F8F9F7] p-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#111C18]">
                    <Calendar className="h-4 w-4 text-[var(--clinic-primary)]" aria-hidden="true" />
                    <span>
                      Resumen: {selectedService?.title} ·{' '}
                      <span className="font-mono tabular-nums">{form.date}</span> a las{' '}
                      <span className="font-mono tabular-nums">{form.timeSlot}</span>
                    </span>
                  </div>
                  <span className="font-mono text-xs font-semibold text-[var(--clinic-primary)] tabular-nums">
                    {selectedService?.priceLabel}
                  </span>
                </div>

                <div className="mt-2.5 flex items-center justify-between border-t border-stone-200/80 pt-2.5">
                  <span className="inline-flex items-center gap-1.5 text-xs text-[#52635D]">
                    <ShieldCheck className="h-3.5 w-3.5 text-[var(--clinic-primary)]" aria-hidden="true" />
                    <span>Sin pago por adelantado · Confirmación en recepción</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setShowRawMessage((prev) => !prev)}
                    aria-expanded={showRawMessage}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--clinic-primary)] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{showRawMessage ? 'Ocultar texto WhatsApp' : 'Ver texto WhatsApp'}</span>
                    {showRawMessage ? (
                      <ChevronUp className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <ChevronDown className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                  </button>
                </div>

                {showRawMessage && (
                  <pre className="mt-3 whitespace-pre-wrap rounded-lg border border-stone-200 bg-white p-3 font-mono text-xs leading-relaxed text-[#34443E]">
                    {previewMessage}
                  </pre>
                )}
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[var(--clinic-accent)] px-5 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--clinic-accent-hover)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-accent)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Confirmar Reserva por WhatsApp</span>
              </button>

              <button
                type="button"
                onClick={handlePreviewClick}
                className="inline-flex items-center justify-center rounded-xl border border-stone-300 bg-white px-4 py-3.5 text-sm font-semibold text-[#111C18] transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)]"
              >
                Vista previa de confirmación
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
