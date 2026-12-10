import { EyeOff, SlidersHorizontal, Sparkles } from 'lucide-react';
import type { ClinicMode } from '../data/clinicData';

interface DemoStudioBarProps {
  mode: ClinicMode;
  onModeChange: (mode: ClinicMode) => void;
  onOpenCustomizer: () => void;
  isHidden: boolean;
  onToggleHidden: (hidden: boolean) => void;
}

const MODE_OPTIONS: Array<{ id: ClinicMode; label: string }> = [
  { id: 'all', label: 'Vista Completa' },
  { id: 'dental', label: 'Solo Dental' },
  { id: 'medical', label: 'Clínica Médica' },
];

export function DemoStudioBar({
  mode,
  onModeChange,
  onOpenCustomizer,
  isHidden,
  onToggleHidden,
}: DemoStudioBarProps) {
  if (isHidden) {
    return (
      <div className="fixed bottom-5 left-5 z-40">
        <button
          type="button"
          onClick={() => onToggleHidden(false)}
          className="inline-flex items-center gap-2 rounded-lg border border-stone-200 bg-white/95 px-3.5 py-2 text-xs font-medium text-stone-800 shadow-sm backdrop-blur transition-colors hover:bg-stone-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)] whitespace-nowrap shrink-0"
          aria-label="Mostrar barra de demostración"
        >
          <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Controles de Demo</span>
        </button>
      </div>
    );
  }

  return (
    <div
      className="border-b border-white/10 bg-[var(--clinic-dark-bar)] text-stone-100"
      role="region"
      aria-label="Controles de demostración para agencias y clínicas"
    >
      <div className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-2.5 px-4 py-2 sm:px-6">
        <p className="text-xs font-medium text-stone-300">
          Demo interactiva para Clínicas en Panamá <span aria-hidden="true">·</span> Precios en USD ($)
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <div
            className="inline-flex items-center rounded-lg bg-white/10 p-0.5"
            role="group"
            aria-label="Modo de especialidad de la clínica"
          >
            {MODE_OPTIONS.map((opt) => {
              const active = mode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => onModeChange(opt.id)}
                  aria-pressed={active}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-white ${
                    active
                      ? 'bg-white text-[var(--clinic-primary)] shadow-xs'
                      : 'text-stone-200 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  {opt.label}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onOpenCustomizer}
            className="inline-flex items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/20 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Personalizar Clínica</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleHidden(true)}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-xs font-medium text-stone-300 transition-colors hover:bg-white/10 hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            aria-label="Ocultar barra de demostración para presentación"
            title="Ocultar barra para vista cliente"
          >
            <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Ocultar</span>
          </button>
        </div>
      </div>
    </div>
  );
}
