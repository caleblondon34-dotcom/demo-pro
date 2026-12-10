import { useEffect, useMemo, useState } from 'react';
import { BookingConfirmationModal } from './components/BookingConfirmationModal';
import { BookingSection } from './components/BookingSection';
import { ClientCustomizerModal } from './components/ClientCustomizerModal';
import { DemoStudioBar } from './components/DemoStudioBar';
import { FacilitiesAndTeamSection } from './components/FacilitiesAndTeamSection';
import { FaqAndCoverageSection } from './components/FaqAndCoverageSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import {
  ATTENDANCE_MODALITIES,
  CLINIC_BRANCHES,
  CLINIC_SERVICES,
  CLINIC_SPECIALISTS,
  DEFAULT_CLINIC_CONFIG,
  PANAMA_INSURERS,
  type ClinicConfig,
  type ClinicMode,
} from './data/clinicData';
import {
  filterServices,
  type BookingFormState,
  type ConfirmedAppointment,
} from './utils/clinicLogic';

const CONFIG_STORAGE_KEY = 'panama_clinic_demo_config_v2';
const BOOKINGS_STORAGE_KEY = 'panama_clinic_demo_bookings_v2';

function getTodayIso(): string {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getDefaultTomorrowIso(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  if (tomorrow.getDay() === 0) {
    tomorrow.setDate(tomorrow.getDate() + 1);
  }
  const y = tomorrow.getFullYear();
  const m = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const d = String(tomorrow.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export default function App() {
  const todayIso = useMemo(() => getTodayIso(), []);

  const [clinic, setClinic] = useState<ClinicConfig>(() => {
    try {
      const saved = localStorage.getItem(CONFIG_STORAGE_KEY);
      if (saved) {
        return { ...DEFAULT_CLINIC_CONFIG, ...JSON.parse(saved) };
      }
    } catch {
      // Ignore storage errors
    }
    return DEFAULT_CLINIC_CONFIG;
  });

  const [recentAppointments, setRecentAppointments] = useState<ConfirmedAppointment[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKINGS_STORAGE_KEY);
      if (saved) {
        return JSON.parse(saved);
      }
    } catch {
      // Ignore storage errors
    }
    return [];
  });

  const [studioBarHidden, setStudioBarHidden] = useState(false);
  const [customizerOpen, setCustomizerOpen] = useState(false);
  const [activeConfirmation, setActiveConfirmation] = useState<ConfirmedAppointment | null>(null);
  const [selectedDoctorNote, setSelectedDoctorNote] = useState<string>('');

  const modeServices = useMemo(
    () => filterServices(CLINIC_SERVICES, clinic.mode, 'Todos'),
    [clinic.mode]
  );

  const [bookingForm, setBookingForm] = useState<BookingFormState>(() => ({
    serviceId: CLINIC_SERVICES[0].id,
    branchId: CLINIC_BRANCHES[0].id,
    date: getDefaultTomorrowIso(),
    timeSlot: '09:00 AM',
    patientName: '',
    patientPhone: '',
    modality: ATTENDANCE_MODALITIES[0],
    insurer: PANAMA_INSURERS[0],
    notes: '',
  }));

  // Persist config & apply theme attribute + document title
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', clinic.theme);
    document.title = `${clinic.name} — Odontología y Medicina Integral en Panamá`;
    try {
      localStorage.setItem(CONFIG_STORAGE_KEY, JSON.stringify(clinic));
    } catch {
      // Ignore storage errors
    }
  }, [clinic]);

  // Keep selected service valid when clinic mode changes
  useEffect(() => {
    if (!modeServices.some((s) => s.id === bookingForm.serviceId) && modeServices.length > 0) {
      setBookingForm((prev) => ({ ...prev, serviceId: modeServices[0].id }));
    }
  }, [modeServices, bookingForm.serviceId]);

  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleModeChange = (mode: ClinicMode) => {
    setClinic((prev) => ({ ...prev, mode }));
  };

  const handleSelectServiceAndScroll = (serviceId: string) => {
    setSelectedDoctorNote('');
    setBookingForm((prev) => ({ ...prev, serviceId }));
    scrollToSection('reservas');
  };

  const handleBookWithSpecialist = (serviceId: string, doctorName: string) => {
    setSelectedDoctorNote(doctorName);
    setBookingForm((prev) => ({
      ...prev,
      serviceId,
      notes: prev.notes || `Preferencia de atención: ${doctorName}`,
    }));
    scrollToSection('reservas');
  };

  const handleConfirmBooking = (appointment: ConfirmedAppointment) => {
    const updated = [appointment, ...recentAppointments].slice(0, 6);
    setRecentAppointments(updated);
    try {
      localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore storage errors
    }
    setActiveConfirmation(appointment);
  };

  return (
    <div className="min-h-screen bg-[#F8F9F7] text-[#111C18]">
      <DemoStudioBar
        mode={clinic.mode}
        onModeChange={handleModeChange}
        onOpenCustomizer={() => setCustomizerOpen(true)}
        isHidden={studioBarHidden}
        onToggleHidden={setStudioBarHidden}
      />

      <Navbar clinicName={clinic.name} onJumpToBooking={() => scrollToSection('reservas')} />

      <main>
        <HeroSection clinic={clinic} onJumpToBooking={() => scrollToSection('reservas')} />

        <ServicesSection
          services={CLINIC_SERVICES}
          mode={clinic.mode}
          selectedServiceId={bookingForm.serviceId}
          onSelectService={handleSelectServiceAndScroll}
        />

        <FacilitiesAndTeamSection
          clinicName={clinic.name}
          mode={clinic.mode}
          specialists={CLINIC_SPECIALISTS}
          onBookWithSpecialist={handleBookWithSpecialist}
        />

        <BookingSection
          clinic={clinic}
          services={modeServices}
          form={bookingForm}
          todayIso={todayIso}
          selectedDoctorNote={selectedDoctorNote}
          recentAppointments={recentAppointments}
          onFormChange={(patch) => setBookingForm((prev) => ({ ...prev, ...patch }))}
          onConfirmBooking={handleConfirmBooking}
          onPreviewBooking={(preview) => setActiveConfirmation(preview)}
        />

        <FaqAndCoverageSection />
      </main>

      <Footer clinic={clinic} />

      <BookingConfirmationModal
        appointment={activeConfirmation}
        clinic={clinic}
        onClose={() => setActiveConfirmation(null)}
      />

      <ClientCustomizerModal
        isOpen={customizerOpen}
        clinic={clinic}
        onClose={() => setCustomizerOpen(false)}
        onSave={(next) => setClinic(next)}
        onReset={() => setClinic(DEFAULT_CLINIC_CONFIG)}
      />
    </div>
  );
}
