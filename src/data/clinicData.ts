export type ClinicMode = 'all' | 'dental' | 'medical';

export type ServiceCategory = 'Odontología' | 'Medicina General' | 'Estética';

export type BrandThemeId = 'forest' | 'navy' | 'slate' | 'teal';

export interface ClinicConfig {
  name: string;
  whatsapp: string;
  location: string;
  mode: ClinicMode;
  theme: BrandThemeId;
}

export interface ClinicService {
  id: string;
  title: string;
  category: ServiceCategory;
  modes: ClinicMode[];
  priceLabel: string;
  priceAmount: number;
  duration: string;
  description: string;
  insuranceEligible: boolean;
  highlights: string[];
}

export interface ClinicBranch {
  id: string;
  name: string;
  address: string;
  parking: string;
  hoursWeekday: string;
  hoursSaturday: string;
  occupiedSlots: string[];
}

export interface ClinicSpecialist {
  id: string;
  name: string;
  role: string;
  specialtyArea: 'Odontología' | 'Medicina General' | 'Estética';
  modes: ClinicMode[];
  languages: string;
  experience: string;
  defaultServiceId: string;
  bio: string;
}

export interface PatientTestimonial {
  id: string;
  patientName: string;
  branch: string;
  treatment: string;
  quote: string;
  outcome: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const DEFAULT_CLINIC_CONFIG: ClinicConfig = {
  name: 'Clínica Vida & Sonrisa',
  whatsapp: '50760000000',
  location: 'Obarrio, Ciudad de Panamá',
  mode: 'all',
  theme: 'forest',
};

export const BRAND_THEMES: Array<{
  id: BrandThemeId;
  label: string;
  swatchPrimary: string;
  swatchAccent: string;
}> = [
  { id: 'forest', label: 'Verde Bosque Clínico', swatchPrimary: '#0F3D34', swatchAccent: '#16A34A' },
  { id: 'navy', label: 'Azul Marino Médico', swatchPrimary: '#0F2942', swatchAccent: '#0284C7' },
  { id: 'slate', label: 'Pizarra & Ámbar', swatchPrimary: '#1E293B', swatchAccent: '#B45309' },
  { id: 'teal', label: 'Teal Odontológico', swatchPrimary: '#115E59', swatchAccent: '#0D9488' },
];

export const CLINIC_SERVICES: ClinicService[] = [
  {
    id: 'limpieza-ultrasonica',
    title: 'Evaluación + Limpieza Dental Ultrasónica',
    category: 'Odontología',
    modes: ['all', 'dental'],
    priceLabel: '$45 USD',
    priceAmount: 45,
    duration: '45 min',
    description:
      'Diagnóstico intraoral digital, remoción de sarro con ultrasonido sin dolor, pulido con pasta profiláctica y plan preventivo.',
    insuranceEligible: true,
    highlights: ['Cámara intraoral 3D', 'Flúor tópico incluido', 'Reembolso ASSA / Mapfre'],
  },
  {
    id: 'blanqueamiento-led',
    title: 'Blanqueamiento Dental LED Clínico',
    category: 'Odontología',
    modes: ['all', 'dental'],
    priceLabel: '$180 USD',
    priceAmount: 180,
    duration: '60 min',
    description:
      'Aclara de 3 a 5 tonos en una sola sesión clínica con barrera gingival y gel desensibilizante de grado médico.',
    insuranceEligible: false,
    highlights: ['Sin sensibilidad extrema', 'Incluye kit de mantenimiento', 'Resultados inmediatos'],
  },
  {
    id: 'ortodoncia-alineadores',
    title: 'Consulta de Ortodoncia & Alineadores',
    category: 'Odontología',
    modes: ['all', 'dental'],
    priceLabel: '$35 USD',
    priceAmount: 35,
    duration: '40 min',
    description:
      'Evaluación digital de mordida con escáner 3D para brackets estéticos de zafiro o alineadores transparentes removibles.',
    insuranceEligible: true,
    highlights: ['Simulación digital 3D', 'Sin moldes incómodos', 'Cuotas 0% disponibles'],
  },
  {
    id: 'implantes-coronas',
    title: 'Implantes Dentales & Coronas',
    category: 'Odontología',
    modes: ['all', 'dental'],
    priceLabel: 'Desde $850 USD',
    priceAmount: 850,
    duration: 'Evaluación 45 min',
    description:
      'Rehabilitación dental fija con implantes de titanio grado médico, planificación guiada y coronas de zirconia.',
    insuranceEligible: true,
    highlights: ['Materiales biocompatibles', 'Planificación tomográfica', 'Garantía clínica escrita'],
  },
  {
    id: 'medicina-general',
    title: 'Consulta de Medicina General',
    category: 'Medicina General',
    modes: ['all', 'medical'],
    priceLabel: '$35 USD',
    priceAmount: 35,
    duration: '30 min',
    description:
      'Atención médica integral para adultos, control de presión arterial, diagnóstico clínico, recetas digitales y certificados de salud.',
    insuranceEligible: true,
    highlights: ['Sin largas filas de espera', 'Receta digital inmediata', 'Certificados escolares y laborales'],
  },
  {
    id: 'chequeo-preventivo',
    title: 'Chequeo Médico Preventivo Completo',
    category: 'Medicina General',
    modes: ['all', 'medical'],
    priceLabel: '$75 USD',
    priceAmount: 75,
    duration: '45 min',
    description:
      'Examen físico completo, electrocardiograma básico, orden de perfil metabólico de laboratorio y seguimiento personalizado.',
    insuranceEligible: true,
    highlights: ['Ideal para chequeo anual', 'Revisión de resultados incluida', 'Plan nutricional preventivo'],
  },
  {
    id: 'control-pediatrico',
    title: 'Control Pediátrico y Vacunación',
    category: 'Medicina General',
    modes: ['all', 'medical'],
    priceLabel: '$45 USD',
    priceAmount: 45,
    duration: '35 min',
    description:
      'Atención cálida para niños y adolescentes, control de talla y peso, esquema de vacunación y orientación directa a padres.',
    insuranceEligible: true,
    highlights: ['Consultorio amigable', 'Carné de vacunas actualizado', 'Seguimiento vía WhatsApp'],
  },
  {
    id: 'diseno-sonrisa',
    title: 'Diseño de Sonrisa & Carillas',
    category: 'Estética',
    modes: ['all', 'dental'],
    priceLabel: 'Desde $250 USD',
    priceAmount: 250,
    duration: '60 min',
    description:
      'Armonización estética de sonrisa con prueba mock-up previa y carillas de resina de alta estética o porcelana ultrafina.',
    insuranceEligible: false,
    highlights: ['Prueba estética previa', 'Desgaste dental mínimo', 'Tono y textura natural'],
  },
  {
    id: 'armonizacion-facial',
    title: 'Armonización Facial & Limpieza Clínica',
    category: 'Estética',
    modes: ['all', 'dental', 'medical'],
    priceLabel: '$95 USD',
    priceAmount: 95,
    duration: '50 min',
    description:
      'Protocolo médico estético no invasivo con microdermoabrasión, hidratación profunda con ácido hialurónico y fototerapia LED.',
    insuranceEligible: false,
    highlights: ['Grado dermatológico', 'Cero tiempo de incapacidad', 'Evaluación facial previa'],
  },
];

export const CLINIC_BRANCHES: ClinicBranch[] = [
  {
    id: 'obarrio',
    name: 'Obarrio — Calle 50',
    address: 'Torre Médica Calle 50, Piso 4, Suite 402',
    parking: 'Estacionamiento bajo techo gratuito (2 horas)',
    hoursWeekday: '8:00 AM – 6:30 PM',
    hoursSaturday: '8:30 AM – 3:00 PM',
    occupiedSlots: ['11:30 AM'],
  },
  {
    id: 'costa-del-este',
    name: 'Costa del Este',
    address: 'Plaza Centenario, Av. La Rotonda, Local 12',
    parking: 'Acceso directo y estacionamiento frente a clínica',
    hoursWeekday: '8:30 AM – 7:00 PM',
    hoursSaturday: '9:00 AM – 3:30 PM',
    occupiedSlots: ['03:30 PM'],
  },
  {
    id: 'san-francisco',
    name: 'San Francisco — Calle 74',
    address: 'Centro Profesional San Francisco, Planta Baja',
    parking: 'Valet y estacionamiento techado para pacientes',
    hoursWeekday: '8:00 AM – 6:00 PM',
    hoursSaturday: '8:30 AM – 2:00 PM',
    occupiedSlots: ['09:00 AM'],
  },
];

export const CLINIC_SPECIALISTS: ClinicSpecialist[] = [
  {
    id: 'dra-ramirez',
    name: 'Dra. Elena Ramírez',
    role: 'Odontología Estética & Rehabilitación Digital',
    specialtyArea: 'Odontología',
    modes: ['all', 'dental'],
    languages: 'Español / Inglés',
    experience: '11 años de experiencia · Idoneidad #4812',
    defaultServiceId: 'limpieza-ultrasonica',
    bio: 'Especialista en odontología mínimamente invasiva, escaneo intraoral 3D y diseño de sonrisa conservador.',
  },
  {
    id: 'dr-morales',
    name: 'Dr. Mateo Morales',
    role: 'Medicina General & Preventiva',
    specialtyArea: 'Medicina General',
    modes: ['all', 'medical'],
    languages: 'Español / Inglés',
    experience: '14 años de experiencia · Idoneidad #3290',
    defaultServiceId: 'chequeo-preventivo',
    bio: 'Médico de cabecera enfocado en chequeos ejecutivos, manejo metabólico y medicina familiar sin prisas.',
  },
  {
    id: 'dra-navarro',
    name: 'Dra. Sofía Navarro',
    role: 'Ortodoncia & Alineadores Transparentes',
    specialtyArea: 'Odontología',
    modes: ['all', 'dental'],
    languages: 'Español / Inglés',
    experience: '9 años de experiencia · Idoneidad #5104',
    defaultServiceId: 'ortodoncia-alineadores',
    bio: 'Certificada en alineadores invisibles y ortodoncia estética para adolescentes y adultos.',
  },
  {
    id: 'dr-herrera',
    name: 'Dr. Carlos Herrera',
    role: 'Pediatría & Medicina Familiar',
    specialtyArea: 'Medicina General',
    modes: ['all', 'medical'],
    languages: 'Español',
    experience: '12 años de experiencia · Idoneidad #3988',
    defaultServiceId: 'control-pediatrico',
    bio: 'Control de crecimiento infantil, inmunización al día y atención pediátrica de urgencias leves.',
  },
];

export const PATIENT_TESTIMONIALS: PatientTestimonial[] = [
  {
    id: 'rev-1',
    patientName: 'Gabriela Quintero',
    branch: 'Sede Obarrio',
    treatment: 'Limpieza Ultrasónica + Blanqueamiento LED',
    quote:
      'Agendé por WhatsApp en un minuto para el mismo sábado. La limpieza no dolió nada y me mostraron todo en pantalla con cámara intraoral.',
    outcome: 'Cita confirmada en 4 min · 5.0 en Google',
  },
  {
    id: 'rev-2',
    patientName: 'Roberto Vásquez',
    branch: 'Sede Costa del Este',
    treatment: 'Chequeo Médico Preventivo',
    quote:
      'Entré puntual a las 9:00 AM, el Dr. Morales revisó mis análisis con calma y me entregaron la factura desglosada lista para reembolso con ASSA.',
    outcome: 'Reembolso aprobado con ASSA · 5.0 en Google',
  },
  {
    id: 'rev-3',
    patientName: 'Carolina Díaz',
    branch: 'Sede San Francisco',
    treatment: 'Control Pediátrico',
    quote:
      'El estacionamiento bajo techo hace toda la diferencia cuando vas con niños. Pagamos rápido con Yappy y recibimos el recordatorio el día anterior.',
    outcome: 'Atención puntual sin espera · 5.0 en Google',
  },
];

export const TIME_SLOTS: Array<{ time: string; period: 'Mañana' | 'Tarde' }> = [
  { time: '09:00 AM', period: 'Mañana' },
  { time: '10:30 AM', period: 'Mañana' },
  { time: '11:30 AM', period: 'Mañana' },
  { time: '02:00 PM', period: 'Tarde' },
  { time: '03:30 PM', period: 'Tarde' },
  { time: '04:30 PM', period: 'Tarde' },
];

export const PANAMA_INSURERS = [
  'ASSA Compañía de Seguros',
  'Mapfre Panamá',
  'Pan-American Life (PALIG)',
  'Internacional de Seguros',
  'BlueCross BlueShield Panamá',
];

export const ATTENDANCE_MODALITIES = [
  'Paciente Particular (Yappy / Tarjeta / Efectivo)',
  'Con Seguro Médico Privado',
  'Primera consulta / Evaluación',
];

export const CLINIC_FAQS: FaqItem[] = [
  {
    id: 'faq-pagos',
    question: '¿Qué métodos de pago aceptan en la clínica?',
    answer:
      'Aceptamos Yappy directo al número de clínica, tarjetas Visa y Mastercard, transferencias ACH, efectivo en dólares (USD) y cuotas al 0% de interés con tarjetas participantes en ortodoncia e implantes.',
  },
  {
    id: 'faq-seguros',
    question: '¿Trabajan con seguros médicos privados en Panamá?',
    answer:
      'Sí. Atendemos pólizas privadas de ASSA, Mapfre, PALIG, Internacional de Seguros y BlueCross. Emitimos factura fiscal desglosada e informe médico firmado el mismo día para agilizar tu reembolso o aplicación de copago.',
  },
  {
    id: 'faq-whatsapp',
    question: '¿Cómo funciona la reserva automática por WhatsApp?',
    answer:
      'Eliges tu especialidad, sucursal y horario disponible en el formulario. Al confirmar, se genera un comprobante con código de solicitud y se abre tu mensaje estructurado hacia recepción para bloquear tu espacio de inmediato.',
  },
  {
    id: 'faq-estacionamiento',
    question: '¿Las sedes cuentan con estacionamiento seguro?',
    answer:
      'Todas nuestras sucursales (Obarrio Calle 50, Costa del Este y San Francisco) ofrecen estacionamiento gratuito o validado bajo techo para pacientes durante toda su consulta.',
  },
  {
    id: 'faq-urgencias',
    question: '¿Atienden urgencias dentales o médicas el mismo día?',
    answer:
      'Sí, reservamos espacios diarios para dolor dental agudo, fractura de piezas, fiebre o infecciones respiratorias. Puedes usar el botón de atención prioritaria por WhatsApp para asignarte el siguiente cupo disponible.',
  },
];

export const CLINIC_IMAGES = {
  hero: '/src/assets/images/hero_panama_clinic_1796930384977.jpg',
  dental3d: '/src/assets/images/facility_dental_3d_1796930386205.jpg',
  medicalConsult: '/src/assets/images/facility_medical_consult_1796930386431.jpg',
  specialists: '/src/assets/images/team_panama_specialists_1796930387365.jpg',
};
