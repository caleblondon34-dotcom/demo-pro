import { MessageCircle } from 'lucide-react';
import type { ClinicConfig } from '../data/clinicData';
import { buildWhatsAppUrl } from '../utils/clinicLogic';

interface FooterProps {
  clinic: ClinicConfig;
}

export function Footer({ clinic }: FooterProps) {
  const whatsappUrl = buildWhatsAppUrl(
    clinic.whatsapp,
    `Hola ${clinic.name}, me gustaría información sobre citas y horarios.`
  );

  return (
    <footer className="border-t border-stone-200 bg-[var(--clinic-dark-bar)] text-stone-200">
      <div className="mx-auto max-w-[1200px] px-4 py-12 sm:px-6">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <h4 className="font-display text-xl font-semibold text-white">{clinic.name}</h4>
            <p className="mt-1 text-xs font-medium text-emerald-200">{clinic.location}</p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-stone-300">
              Atención odontológica digital y medicina integral con confirmación ágil de citas por
              WhatsApp.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Horarios de Atención</h4>
            <ul className="mt-3 space-y-2 text-sm text-stone-300">
              <li>Lunes a Viernes: 8:00 AM – 6:30 PM</li>
              <li>Sábados: 8:30 AM – 3:00 PM</li>
              <li>Urgencias dentales y médicas: previa coordinación</li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold text-white">Contacto Directo</h4>
            <ul className="mt-3 space-y-2 text-sm text-stone-300">
              <li className="font-mono tabular-nums">WhatsApp: +{clinic.whatsapp}</li>
              <li>Pagos: Yappy · Visa · Mastercard · ACH</li>
              <li>Moneda: USD ($) · Factura fiscal disponible</li>
            </ul>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[var(--clinic-accent)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--clinic-accent-hover)]"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Escribir por WhatsApp</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col justify-between gap-2 border-t border-white/10 pt-6 text-xs text-stone-400 sm:flex-row">
          <p>© 2026 {clinic.name} — Sitio Demo Interactivo para Clínicas en Panamá</p>
          <p>Optimizado para reservas móviles y conversión directa por WhatsApp</p>
        </div>
      </div>
    </footer>
  );
}
