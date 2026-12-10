import { ArrowRight, Clock, Search, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import type { ClinicMode, ClinicService } from '../data/clinicData';
import { filterServices, type CategoryFilter } from '../utils/clinicLogic';

interface ServicesSectionProps {
  services: ClinicService[];
  mode: ClinicMode;
  selectedServiceId: string;
  onSelectService: (serviceId: string) => void;
}

const FILTER_TABS: Array<{ id: CategoryFilter; label: string; modes: ClinicMode[] }> = [
  { id: 'Todos', label: 'Todos', modes: ['all', 'dental', 'medical'] },
  { id: 'Odontología', label: 'Odontología', modes: ['all', 'dental'] },
  { id: 'Medicina General', label: 'Medicina General', modes: ['all', 'medical'] },
  { id: 'Estética', label: 'Estética y Preventiva', modes: ['all', 'dental', 'medical'] },
];

export function ServicesSection({
  services,
  mode,
  selectedServiceId,
  onSelectService,
}: ServicesSectionProps) {
  const [categoryFilter, setCategoryFilter] = useState<CategoryFilter>('Todos');
  const [searchQuery, setSearchQuery] = useState('');

  const availableTabs = useMemo(
    () => FILTER_TABS.filter((tab) => tab.modes.includes(mode)),
    [mode]
  );

  const effectiveCategory = availableTabs.some((t) => t.id === categoryFilter)
    ? categoryFilter
    : 'Todos';

  const visibleServices = useMemo(
    () => filterServices(services, mode, effectiveCategory, searchQuery),
    [services, mode, effectiveCategory, searchQuery]
  );

  return (
    <section id="servicios" className="border-t border-stone-200/80 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[var(--clinic-primary)]">
              Catálogo de Tratamientos y Consultas
            </p>
            <h2
              className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#111C18] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Especialidades y Tarifas Transparentes
            </h2>
            <p className="mt-3 text-base text-[#52635D]">
              Precios claros en dólares (USD). Selecciona cualquier procedimiento para precargarlo al
              instante en el formulario de reserva.
            </p>
          </div>

          <a
            href="#reservas"
            className="inline-flex items-center gap-2 self-start rounded-lg border border-stone-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#111C18] transition-colors hover:bg-stone-50 whitespace-nowrap shrink-0 md:self-auto"
          >
            <span>Ir al calendario</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>

        {/* Filter Tabs + Search Input */}
        <div className="mt-8 flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F1F4F2] p-1"
            role="tablist"
            aria-label="Filtrar especialidades"
          >
            {availableTabs.map((tab) => {
              const active = effectiveCategory === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategoryFilter(tab.id)}
                  className={`rounded-lg px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)] ${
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

          <div className="relative w-full lg:w-72">
            <label htmlFor="service-search" className="sr-only">
              Buscar servicio o tratamiento
            </label>
            <Search
              className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-stone-400"
              aria-hidden="true"
            />
            <input
              id="service-search"
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar limpieza, chequeo, implantes..."
              className="w-full rounded-xl border border-stone-200 bg-[#F8F9F7] py-2.5 pr-9 pl-10 text-sm text-[#111C18] placeholder:text-stone-400 focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-stone-400 hover:text-stone-700"
                aria-label="Limpiar búsqueda de servicios"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Service Grid */}
        {visibleServices.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-stone-200 bg-[#F8F9F7] p-10 text-center">
            <p className="text-base font-semibold text-[#111C18]">
              No encontramos tratamientos que coincidan con “{searchQuery}”.
            </p>
            <p className="mt-1 text-sm text-[#52635D]">
              Prueba otra palabra clave o restaura el filtro para ver todas las especialidades.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setCategoryFilter('Todos');
              }}
              className="mt-4 rounded-lg bg-[var(--clinic-primary)] px-4 py-2 text-xs font-semibold text-white"
            >
              Mostrar todos los servicios
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => {
              const isSelected = service.id === selectedServiceId;
              return (
                <article
                  key={service.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition-all duration-200 ${
                    isSelected
                      ? 'border-[var(--clinic-primary)] bg-[var(--clinic-primary-soft)]/60 ring-1 ring-[var(--clinic-primary)]'
                      : 'border-stone-200 bg-white hover:-translate-y-0.5 hover:border-stone-300'
                  }`}
                >
                  <div>
                    {/* Zero-Pill Metadata Header */}
                    <div className="flex items-baseline justify-between gap-3">
                      <span className="text-xs font-semibold text-[#52635D]">
                        {service.category}
                        {service.insuranceEligible ? ' · Aplica seguro' : ''}
                      </span>
                      <span className="font-mono text-base font-semibold text-[var(--clinic-primary)] tabular-nums whitespace-nowrap shrink-0">
                        {service.priceLabel}
                      </span>
                    </div>

                    <h3 className="mt-3 text-lg font-semibold leading-snug text-[#111C18]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[#52635D]">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1 text-xs text-[#475952]">
                      {service.highlights.map((hl) => (
                        <li key={hl} className="flex items-center gap-2">
                          <span className="text-[var(--clinic-primary)]" aria-hidden="true">
                            ·
                          </span>
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-stone-200/80 pt-4">
                    <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#52635D] tabular-nums">
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>{service.duration}</span>
                    </span>

                    <button
                      type="button"
                      onClick={() => onSelectService(service.id)}
                      aria-label={`Reservar ${service.title}`}
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)] ${
                        isSelected
                          ? 'bg-[var(--clinic-primary)] text-white'
                          : 'bg-[#F1F4F2] text-[#111C18] hover:bg-[var(--clinic-primary)] hover:text-white'
                      }`}
                    >
                      <span>{isSelected ? 'Seleccionado' : 'Reservar'}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
