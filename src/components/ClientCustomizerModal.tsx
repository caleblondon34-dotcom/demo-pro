import { RotateCcw, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  BRAND_THEMES,
  DEFAULT_CLINIC_CONFIG,
  type BrandThemeId,
  type ClinicConfig,
  type ClinicMode,
} from '../data/clinicData';

interface ClientCustomizerModalProps {
  isOpen: boolean;
  clinic: ClinicConfig;
  onClose: () => void;
  onSave: (nextConfig: ClinicConfig) => void;
  onReset: () => void;
}

export function ClientCustomizerModal({
  isOpen,
  clinic,
  onClose,
  onSave,
  onReset,
}: ClientCustomizerModalProps) {
  const [draft, setDraft] = useState<ClinicConfig>(clinic);

  useEffect(() => {
    if (isOpen) {
      setDraft(clinic);
    }
  }, [isOpen, clinic]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...draft,
      name: draft.name.trim() || DEFAULT_CLINIC_CONFIG.name,
      whatsapp: draft.whatsapp.trim() || DEFAULT_CLINIC_CONFIG.whatsapp,
      location: draft.location.trim() || DEFAULT_CLINIC_CONFIG.location,
    });
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="customizer-title"
    >
      <div className="w-full max-w-lg rounded-2xl border border-stone-200 bg-white p-6 shadow-2xl sm:p-7">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="customizer-title" className="font-display text-2xl font-semibold text-[#111C18]">
              Personalizar Demo para tu Cliente
            </h3>
            <p className="mt-1 text-xs leading-relaxed text-[#52635D]">
              Adapta el nombre, número de WhatsApp, ubicación y paleta antes de presentar la demo.
              Tus cambios se guardan en este navegador.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Cerrar personalizador"
            className="rounded-lg p-1.5 text-stone-500 transition-colors hover:bg-stone-100 hover:text-stone-800"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label htmlFor="custom-clinic-name" className="block text-xs font-semibold text-[#111C18]">
              Nombre de la clínica
            </label>
            <input
              id="custom-clinic-name"
              type="text"
              value={draft.name}
              onChange={(e) => setDraft({ ...draft, name: e.target.value })}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="custom-clinic-whatsapp"
                className="block text-xs font-semibold text-[#111C18]"
              >
                WhatsApp (con 507)
              </label>
              <input
                id="custom-clinic-whatsapp"
                type="text"
                value={draft.whatsapp}
                onChange={(e) => setDraft({ ...draft, whatsapp: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 font-mono text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="custom-clinic-location"
                className="block text-xs font-semibold text-[#111C18]"
              >
                Ubicación en Panamá
              </label>
              <input
                id="custom-clinic-location"
                type="text"
                value={draft.location}
                onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label htmlFor="custom-clinic-mode" className="block text-xs font-semibold text-[#111C18]">
              Enfoque inicial
            </label>
            <select
              id="custom-clinic-mode"
              value={draft.mode}
              onChange={(e) => setDraft({ ...draft, mode: e.target.value as ClinicMode })}
              className="mt-1.5 w-full rounded-xl border border-stone-300 bg-[#F8F9F7] px-3.5 py-2.5 text-sm text-[#111C18] focus:border-[var(--clinic-primary)] focus:bg-white focus:outline-none"
            >
              <option value="all">Vista Completa (Dental + Médica)</option>
              <option value="dental">Solo Dental & Estética</option>
              <option value="medical">Clínica Médica & Pediatría</option>
            </select>
          </div>

          <div>
            <span className="block text-xs font-semibold text-[#111C18]">Paleta de marca</span>
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              {BRAND_THEMES.map((theme) => {
                const selected = draft.theme === theme.id;
                return (
                  <button
                    key={theme.id}
                    type="button"
                    onClick={() => setDraft({ ...draft, theme: theme.id as BrandThemeId })}
                    className={`flex items-center gap-2.5 rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-colors ${
                      selected
                        ? 'border-[#111C18] bg-stone-100 text-[#111C18]'
                        : 'border-stone-200 bg-white text-[#52635D] hover:border-stone-300'
                    }`}
                  >
                    <span
                      className="h-4 w-4 shrink-0 rounded-full"
                      style={{ backgroundColor: theme.swatchPrimary }}
                      aria-hidden="true"
                    />
                    <span className="truncate">{theme.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4">
            <button
              type="button"
              onClick={() => {
                onReset();
                onClose();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#52635D] hover:text-[#111C18]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Restaurar original</span>
            </button>

            <button
              type="submit"
              className="rounded-xl bg-[var(--clinic-primary)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--clinic-primary-hover)]"
            >
              Aplicar cambios a la demo
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
