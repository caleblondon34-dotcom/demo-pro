import { Minus, Plus } from 'lucide-react';
import { useState } from 'react';
import { CLINIC_FAQS } from '../data/clinicData';

const COVERAGE_TABS = [
  {
    id: 'pagos',
    label: 'Yappy y Tarjetas',
    title: 'Pagos digitales sin recargos en todas las sedes',
    description:
      'Paga al finalizar tu consulta con Yappy directo, Visa, Mastercard, Clave, transferencia ACH o efectivo en dólares (USD).',
    points: [
      'Confirmación inmediata de pago por Yappy sin comisión adicional.',
      'Cuotas al 0% de interés a 3 y 6 meses en ortodoncia, carillas e implantes.',
      'Factura fiscal electrónica enviada a tu correo al instante.',
    ],
  },
  {
    id: 'seguros',
    label: 'Seguros Privados',
    title: 'Gestión ágil con ASSA, Mapfre, PALIG y BlueCross',
    description:
      'Te ayudamos a aprovechar tu póliza médica o dental en Panamá sin trámites complicados.',
    points: [
      'Entrega el mismo día de formulario médico firmado y desglose de honorarios.',
      'Orientación previa sobre copagos o preautorizaciones en procedimientos mayores.',
      'Compatible con seguros corporativos e individuales.',
    ],
  },
  {
    id: 'sedes',
    label: 'Sedes y Horarios',
    title: 'Tres ubicaciones estratégicas en Ciudad de Panamá',
    description:
      'Elige la clínica más cercana a tu casa u oficina con estacionamiento bajo techo garantizado.',
    points: [
      'Obarrio (Calle 50): Lun–Vie 8:00 AM–6:30 PM · Sáb 8:30 AM–3:00 PM.',
      'Costa del Este (Av. La Rotonda): Lun–Vie 8:30 AM–7:00 PM · Sáb 9:00 AM–3:30 PM.',
      'San Francisco (Calle 74): Lun–Vie 8:00 AM–6:00 PM · Sáb 8:30 AM–2:00 PM.',
    ],
  },
];

export function FaqAndCoverageSection() {
  const [openFaqId, setOpenFaqId] = useState<string>(CLINIC_FAQS[0].id);
  const [activeTabId, setActiveTabId] = useState<string>(COVERAGE_TABS[0].id);

  const activeCoverage =
    COVERAGE_TABS.find((t) => t.id === activeTabId) ?? COVERAGE_TABS[0];

  return (
    <section id="preguntas" className="border-t border-stone-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Payment & Insurance Interactive Guide */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[var(--clinic-primary)]">
              Información para Pacientes en Panamá
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C18]"
              style={{ textWrap: 'balance' }}
            >
              Pagos, Seguros y Ubicaciones
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#52635D]">
              Consulta los detalles operativos antes de tu visita para que tu experiencia sea fluida
              desde que estacionas.
            </p>

            <div
              className="mt-6 inline-flex flex-wrap gap-1 rounded-xl bg-[#F1F4F2] p-1"
              role="tablist"
              aria-label="Guía de pagos, seguros y sedes"
            >
              {COVERAGE_TABS.map((tab) => {
                const active = tab.id === activeTabId;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTabId(tab.id)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white text-[#111C18] shadow-xs'
                        : 'text-[#52635D] hover:text-[#111C18]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-2xl border border-stone-200 bg-[#F8F9F7] p-6">
              <h3 className="text-base font-semibold text-[#111C18]">{activeCoverage.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-[#52635D]">
                {activeCoverage.description}
              </p>
              <ul className="mt-4 space-y-2 border-t border-stone-200/80 pt-4 text-xs leading-relaxed text-[#34443E]">
                {activeCoverage.points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="font-bold text-[var(--clinic-primary)]" aria-hidden="true">
                      ·
                    </span>
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-[#111C18]">
              Preguntas Frecuentes
            </h3>
            <p className="mt-1.5 text-sm text-[#52635D]">
              Respuestas rápidas sobre facturación en USD, seguros privados y citas por WhatsApp.
            </p>

            <div className="mt-6 divide-y divide-stone-200 rounded-2xl border border-stone-200 bg-white">
              {CLINIC_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                return (
                  <div key={faq.id}>
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : faq.id)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left transition-colors hover:bg-[#F8F9F7] focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--clinic-primary)]"
                    >
                      <span className="text-sm font-semibold text-[#111C18] sm:text-base">
                        {faq.question}
                      </span>
                      <span className="shrink-0 text-[#52635D]" aria-hidden="true">
                        {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-6 pb-5 text-sm leading-relaxed text-[#52635D]">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
