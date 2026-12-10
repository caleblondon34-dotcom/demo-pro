import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  clinicName: string;
  onJumpToBooking: () => void;
}

const NAV_LINKS = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#instalaciones', label: 'Instalaciones' },
  { href: '#especialistas', label: 'Especialistas' },
  { href: '#reservas', label: 'Reservar' },
  { href: '#preguntas', label: 'Preguntas' },
];

export function Navbar({ clinicName, onJumpToBooking }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-[#F8F9F7]/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between gap-8 px-4 sm:px-6">
        <a
          href="#inicio"
          className="font-display text-lg font-semibold tracking-tight text-[#111C18] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--clinic-primary)]"
        >
          {clinicName}
        </a>

        <nav
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#475952]"
          aria-label="Navegación principal"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#111C18] hover:underline hover:underline-offset-4 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--clinic-primary)]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onJumpToBooking}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[var(--clinic-primary)] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[var(--clinic-primary-hover)] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)]"
          >
            Agendar Cita
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-stone-200 bg-white text-[#111C18] md:hidden focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--clinic-primary)]"
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <nav
          className="border-t border-stone-200 bg-white px-4 py-4 md:hidden"
          aria-label="Navegación móvil"
        >
          <div className="flex flex-col gap-3">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg px-3 py-2 text-sm font-medium text-[#111C18] hover:bg-stone-100"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onJumpToBooking();
              }}
              className="mt-1 inline-flex w-full items-center justify-center rounded-lg bg-[var(--clinic-primary)] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Agendar Cita
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
