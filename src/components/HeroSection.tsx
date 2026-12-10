import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import { useState } from 'react';
import { CLINIC_IMAGES, type ClinicConfig } from '../data/clinicData';
import { buildWhatsAppUrl, getModeHeroCopy } from '../utils/clinicLogic';

interface HeroSectionProps {
  clinic: ClinicConfig;
  onJumpToBooking: () => void;
}

const TRUST_ITEMS = [
  { title: 'Yappy, Visa y Mastercard', detail: 'Pagos digitales y cuotas 0%' },
  { title: 'ASSA, Mapfre y PALIG', detail: 'Facturación lista para reembolso' },
  { title: 'Estacionamiento gratuito', detail: 'Acceso bajo techo en 3 sedes' },
  { title: 'Urgencias el mismo día', detail: 'Cupos prioritarios por WhatsApp' },
];

export function HeroSection({ clinic, onJumpToBooking }: HeroSectionProps) {
  const [imgFailed, setImgFailed] = useState(false);
  const copy = getModeHeroCopy(clinic.mode);

  const generalWhatsAppUrl = buildWhatsAppUrl(
    clinic.whatsapp,
    `Hola ${clinic.name}, vi su página web y deseo consultar disponibilidad de citas.`
  );

  return (
    <section id="inicio" className="pt-8 pb-10 sm:pt-12 sm:pb-14">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left Column: Editorial Value Proposition */}
          <div className="flex flex-col justify-between lg:col-span-6 lg:py-2">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[var(--clinic-primary)]">
                {clinic.location} <span aria-hidden="true">·</span> {copy.kicker}
              </p>

              <h1
                className="mt-4 font-display text-[clamp(2.25rem,3.8vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-[#111C18]"
                style={{ textWrap: 'balance' }}
              >
                {copy.headline}
              </h1>

              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-[#475952] sm:text-[17px]">
                {copy.subcopy}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={onJumpToBooking}
                  className="inline-flex items-center gap-2 rounded-lg bg-[var(--clinic-primary)] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[var(--clinic-primary-hover)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)]"
                >
                  <span>Reservar Cita Online</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>

                <a
                  href={generalWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-lg border border-stone-300 bg-white px-5 py-3 text-sm font-semibold text-[#111C18] transition-colors hover:border-stone-400 hover:bg-stone-50 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)]"
                >
                  <MessageCircle className="h-4 w-4 text-[var(--clinic-accent)]" aria-hidden="true" />
                  <span>Hablar por WhatsApp</span>
                </a>
              </div>
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-stone-200 pt-6">
              <div className="flex flex-col justify-between">
                <dt className="text-xs text-[#52635D]">Pacientes atendidos</dt>
                <dd className="mt-1 font-mono text-xl font-medium tracking-tight text-[#111C18] tabular-nums sm:text-2xl">
                  +4,800
                </dd>
              </div>
              <div className="flex flex-col justify-between">
                <dt className="text-xs text-[#52635D]">Calificación Google</dt>
                <dd className="mt-1 font-mono text-xl font-medium tracking-tight text-[#111C18] tabular-nums sm:text-2xl">
                  4.9 / 5.0
                </dd>
              </div>
              <div className="flex flex-col justify-between">
                <dt className="text-xs text-[#52635D]">Horario extendido</dt>
                <dd className="mt-1 font-mono text-xl font-medium tracking-tight text-[#111C18] tabular-nums sm:text-2xl">
                  Lun – Sáb
                </dd>
              </div>
            </dl>
          </div>

          {/* Right Column: Stretched Editorial Photo + Scrim Overlay Card */}
          <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-200 lg:col-span-6 lg:min-h-[470px]">
            {!imgFailed ? (
              <img
                src={CLINIC_IMAGES.hero}
                alt={`Consultorio moderno de ${clinic.name} en ${clinic.location}`}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover object-center"
              />
            ) : (
              <div className="flex h-full min-h-[340px] w-full flex-col items-center justify-center bg-gradient-to-br from-[#E6EFEA] to-[#D6E4DD] p-8 text-center">
                <p className="font-display text-2xl font-semibold text-[#0F3D34]">{clinic.name}</p>
                <p className="mt-2 text-sm text-[#475952]">{clinic.location}</p>
              </div>
            )}

            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent"
              aria-hidden="true"
            />

            <div className="absolute inset-x-4 bottom-4 flex flex-col justify-between gap-3 rounded-xl border border-white/15 bg-white/95 p-4 backdrop-blur-md sm:flex-row sm:items-center">
              <div>
                <p className="text-sm font-semibold text-[#111C18]">{copy.heroBadgeTitle}</p>
                <p className="mt-0.5 text-xs text-[#52635D]">{copy.heroBadgePrice}</p>
              </div>
              <button
                type="button"
                onClick={onJumpToBooking}
                className="inline-flex items-center justify-center rounded-lg bg-[var(--clinic-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--clinic-primary-hover)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)]"
              >
                Agendar ahora
              </button>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Payment Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 rounded-xl border border-stone-200 bg-white p-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6 lg:px-6 lg:py-5">
          {TRUST_ITEMS.map((item) => (
            <div key={item.title} className="flex items-start gap-3">
              <span
                className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--clinic-primary-soft)] text-[var(--clinic-primary)]"
                aria-hidden="true"
              >
                <Check className="h-3.5 w-3.5 stroke-[2.5]" />
              </span>
              <div>
                <p className="text-sm font-semibold text-[#111C18]">{item.title}</p>
                <p className="text-xs text-[#52635D]">{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
