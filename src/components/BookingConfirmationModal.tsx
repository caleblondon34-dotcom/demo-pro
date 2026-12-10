import { CalendarPlus, Check, Copy, ExternalLink, X } from 'lucide-react';
import { useState } from 'react';
import type { ClinicConfig } from '../data/clinicData';
import { buildCalendarIcsContent, type ConfirmedAppointment } from '../utils/clinicLogic';

interface BookingConfirmationModalProps {
  appointment: ConfirmedAppointment | null;
  clinic: ClinicConfig;
  onClose: () => void;
}

export function BookingConfirmationModal({
  appointment,
  clinic,
  onClose,
}: BookingConfirmationModalProps) {
  const [copied, setCopied] = useState(false);

  if (!appointment) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(appointment.whatsappMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard permission unavailable
    }
  };

  const handleDownloadIcs = () => {
    const ics = buildCalendarIcsContent(appointment, clinic);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `cita-${appointment.code.toLowerCase()}.ics`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="confirm-modal-title"
    >
      <div className="w-full max-w-lg overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl">
        <div className="flex items-start justify-between border-b border-stone-200 bg-[var(--clinic-primary)] px-6 py-5 text-white">
          <div>
            <p className="font-mono text-xs font-medium text-emerald-200">
              COMPROBANTE · {appointment.code}
            </p>
            <h3 id="confirm-modal-title" className="mt-1 font-display text-2xl font-semibold">
              Solicitud de Cita Lista
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar comprobante de cita"
            className="rounded-lg p-1.5 text-stone-200 transition-colors hover:bg-white/15 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6">
          <dl className="grid grid-cols-1 gap-3 rounded-xl border border-stone-200 bg-[#F8F9F7] p-4 text-sm sm:grid-cols-2">
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#52635D]">Tratamiento o consulta</dt>
              <dd className="mt-0.5 font-semibold text-[#111C18]">
                {appointment.serviceTitle} ({appointment.servicePrice})
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#52635D]">Sucursal</dt>
              <dd className="mt-0.5 font-medium text-[#111C18]">{appointment.branchName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#52635D]">Fecha y hora</dt>
              <dd className="mt-0.5 font-mono font-medium text-[#111C18] tabular-nums">
                {appointment.date} · {appointment.timeSlot}
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#52635D]">Paciente</dt>
              <dd className="mt-0.5 font-medium text-[#111C18]">{appointment.patientName}</dd>
            </div>
            <div>
              <dt className="text-xs text-[#52635D]">WhatsApp</dt>
              <dd className="mt-0.5 font-mono font-medium text-[#111C18] tabular-nums">
                {appointment.patientPhone}
              </dd>
            </div>
            <div className="sm:col-span-2">
              <dt className="text-xs text-[#52635D]">Modalidad</dt>
              <dd className="mt-0.5 font-medium text-[#111C18]">
                {appointment.modality}
                {appointment.insurer ? ` (${appointment.insurer})` : ''}
              </dd>
            </div>
          </dl>

          <p className="mt-4 text-xs leading-relaxed text-[#52635D]">
            Presiona <strong>Enviar por WhatsApp</strong> para abrir el chat directo con{' '}
            {clinic.name} y confirmar tu espacio en recepción, o descarga el recordatorio para tu
            calendario.
          </p>

          <div className="mt-6 flex flex-col gap-2.5">
            <a
              href={appointment.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[var(--clinic-accent)] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--clinic-accent-hover)]"
            >
              <span>Enviar confirmación por WhatsApp</span>
              <ExternalLink className="h-4 w-4" aria-hidden="true" />
            </a>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <button
                type="button"
                onClick={handleDownloadIcs}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#111C18] transition-colors hover:bg-stone-50"
              >
                <CalendarPlus className="h-4 w-4 text-[var(--clinic-primary)]" aria-hidden="true" />
                <span>Guardar en calendario (.ics)</span>
              </button>

              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-stone-300 bg-white px-4 py-2.5 text-xs font-semibold text-[#111C18] transition-colors hover:bg-stone-50"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 text-[var(--clinic-accent)]" aria-hidden="true" />
                    <span>Resumen copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-[#52635D]" aria-hidden="true" />
                    <span>Copiar detalle</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
