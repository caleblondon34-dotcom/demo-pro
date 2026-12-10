import { ArrowRight, Star } from 'lucide-react';
import { useState } from 'react';
import {
  CLINIC_IMAGES,
  PATIENT_TESTIMONIALS,
  type ClinicMode,
  type ClinicSpecialist,
} from '../data/clinicData';
import { filterSpecialists } from '../utils/clinicLogic';

interface FacilitiesAndTeamSectionProps {
  clinicName: string;
  mode: ClinicMode;
  specialists: ClinicSpecialist[];
  onBookWithSpecialist: (serviceId: string, doctorName: string) => void;
}

interface FacilityCard {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  alt: string;
}

const FACILITY_CARDS: FacilityCard[] = [
  {
    id: 'dental-3d',
    title: 'Odontología Digital 3D',
    subtitle: 'Escáner intraoral y radiografía digital',
    description:
      'Diagnósticos visuales en pantalla sin moldes incómodos, radiografía de baja dosis y unidades ergonómicas diseñadas para reducir la ansiedad.',
    image: CLINIC_IMAGES.dental3d,
    alt: 'Unidad odontológica moderna con escáner intraoral 3D y luz natural',
  },
  {
    id: 'medical-suites',
    title: 'Consultorios Médicos Privados',
    subtitle: 'Medicina general, ejecutiva y pediátrica',
    description:
      'Espacios tranquilos y sin salas de espera saturadas para chequeos preventivos, control pediátrico y seguimiento médico personalizado.',
    image: CLINIC_IMAGES.medicalConsult,
    alt: 'Consultorio médico privado luminoso con escritorio de madera y pantalla diagnóstica',
  },
  {
    id: 'team-photo',
    title: 'Equipo Multidisciplinario Bilingüe',
    subtitle: 'Atención en Español e Inglés',
    description:
      'Odontólogos y médicos generales certificados en Panamá que coordinan tu historial clínico en un solo lugar y dan seguimiento post-consulta.',
    image: CLINIC_IMAGES.specialists,
    alt: 'Especialistas odontológicos y médicos en recepción luminosa de la clínica',
  },
];

export function FacilitiesAndTeamSection({
  clinicName,
  mode,
  specialists,
  onBookWithSpecialist,
}: FacilitiesAndTeamSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const visibleSpecialists = filterSpecialists(specialists, mode);

  return (
    <>
      {/* Facilities Showcase */}
      <section id="instalaciones" className="bg-[#F1F4F2] py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--clinic-primary)]">
              Infraestructura & Tecnología Clínica
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C18] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Instalaciones diseñadas para tu tranquilidad
            </h2>
            <p className="mt-3 text-base text-[#52635D]">
              Cada consultorio en {clinicName} combina bioseguridad hospitalaria, luz natural y
              equipos diagnósticos de última generación.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FACILITY_CARDS.map((card) => (
              <article
                key={card.id}
                className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white"
              >
                <div className="aspect-[4/3] w-full overflow-hidden bg-stone-200">
                  {!failedImages[card.id] ? (
                    <img
                      src={card.image}
                      alt={card.alt}
                      referrerPolicy="no-referrer"
                      onError={() => setFailedImages((prev) => ({ ...prev, [card.id]: true }))}
                      className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-[#E6EFEA] p-6 text-center">
                      <span className="font-display text-lg font-semibold text-[#0F3D34]">
                        {card.title}
                      </span>
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <p className="text-xs font-medium text-[var(--clinic-primary)]">{card.subtitle}</p>
                  <h3 className="mt-1.5 text-lg font-semibold text-[#111C18]">{card.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#52635D]">{card.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Specialists Directory + Verified Patient Proof */}
      <section id="especialistas" className="border-t border-stone-200/80 bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[var(--clinic-primary)]">
                Cuerpo Médico Certificado
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C18] sm:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Conoce a nuestros especialistas
              </h2>
              <p className="mt-3 text-base text-[#52635D]">
                Elige directamente al profesional según tu motivo de consulta para precargar su
                especialidad en tu reserva.
              </p>
            </div>
          </div>

          <div
            className={`mt-8 grid grid-cols-1 gap-5 ${
              visibleSpecialists.length <= 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-4'
            }`}
          >
            {visibleSpecialists.map((doc) => (
              <article
                key={doc.id}
                className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-[#F8F9F7] p-5"
              >
                <div>
                  <p className="text-xs font-semibold text-[var(--clinic-primary)]">
                    {doc.specialtyArea} <span aria-hidden="true">·</span> {doc.languages}
                  </p>
                  <h3 className="mt-2 text-lg font-semibold text-[#111C18]">{doc.name}</h3>
                  <p className="text-xs font-medium text-[#52635D]">{doc.role}</p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475952]">{doc.bio}</p>
                </div>

                <div className="mt-5 border-t border-stone-200 pt-4">
                  <p className="text-xs text-[#52635D]">{doc.experience}</p>
                  <button
                    type="button"
                    onClick={() => onBookWithSpecialist(doc.defaultServiceId, doc.name)}
                    aria-label={`Agendar cita con ${doc.name}`}
                    className="mt-3 inline-flex w-full items-center justify-center gap-1.5 rounded-lg border border-stone-300 bg-white px-3.5 py-2 text-xs font-semibold text-[#111C18] transition-colors hover:border-[var(--clinic-primary)] hover:bg-[var(--clinic-primary)] hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)]"
                  >
                    <span>Agendar con {doc.name.split(' ').slice(0, 2).join(' ')}</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          {/* Adjacent Verified Patient Proof */}
          <div className="mt-14 border-t border-stone-200 pt-12">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
              <div>
                <h3 className="font-display text-2xl font-semibold text-[#111C18]">
                  Experiencias de pacientes en Ciudad de Panamá
                </h3>
                <p className="mt-1 text-sm text-[#52635D]">
                  Reseñas verificadas con resultados reales de atención y reembolso.
                </p>
              </div>
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#111C18]">
                <Star className="h-4 w-4 fill-amber-400 text-amber-400" aria-hidden="true" />
                <span className="font-mono tabular-nums">4.9</span>
                <span className="font-normal text-[#52635D]">en Google (340+ reseñas)</span>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 md:grid-cols-3">
              {PATIENT_TESTIMONIALS.map((t) => (
                <blockquote
                  key={t.id}
                  className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-6"
                >
                  <p className="text-sm leading-relaxed text-[#34443E]">“{t.quote}”</p>
                  <footer className="mt-5 border-t border-stone-100 pt-4">
                    <p className="text-sm font-semibold text-[#111C18]">{t.patientName}</p>
                    <p className="mt-0.5 text-xs text-[#52635D]">
                      {t.branch} <span aria-hidden="true">·</span> {t.treatment}
                    </p>
                    <p className="mt-1.5 text-xs font-medium text-[var(--clinic-primary)]">
                      {t.outcome}
                    </p>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
