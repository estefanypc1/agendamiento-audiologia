/**
 * Tipos de dominio de la aplicación de agendamiento.
 *
 * NOTA DE INTEGRACIÓN: estos tipos representan el "contrato" esperado
 * con la API real. Cuando el backend esté listo, ajustar aquí los campos
 * para que coincidan con la respuesta de la nube (un solo lugar de cambio).
 */

/** Datos personales del paciente capturados en el formulario. */
export interface Patient {
  fullName: string;
  document: string;
  phone: string;
  email: string;
}

/** Tipo de atención que ofrece el centro (consulta, audiometría, etc.). */
export interface ServiceType {
  id: string;
  name: string;
  description: string;
  /** Ícono decorativo (emoji) usado en la UI. */
  icon: string;
  /** Etiqueta de precio visible, ej. "Gratis". */
  priceLabel: string;
  /** true para la opción principal destacada (consulta de primera vez). */
  featured: boolean;
  /** Qué incluye la atención (lista mostrada como checklist). */
  includes?: string[];
}

/**
 * Profesional de la salud. El paciente NO elige profesional:
 * el centro (la API real) lo asigna según disponibilidad.
 */
export interface Doctor {
  id: string;
  fullName: string;
  /** Título profesional, ej. "Audióloga clínica". */
  title: string;
  /** URL de la foto. Si falla o no existe, la UI muestra iniciales. */
  photoUrl?: string;
  /** Años de experiencia (informativo). */
  yearsOfExperience: number;
}

/** Un día con disponibilidad (fecha en formato ISO yyyy-MM-dd). */
export interface AvailableDay {
  date: string;
}

/** Franja horaria de un día concreto. */
export interface TimeSlot {
  id: string;
  /** Hora en formato 24h, ej. "08:30". */
  time: string;
  /** Etiqueta legible, ej. "8:30 AM". */
  label: string;
  available: boolean;
}

/** Solicitud de creación de cita que se enviará a la API. */
export interface AppointmentRequest {
  patient: Patient;
  serviceTypeId: string;
  /** Fecha ISO yyyy-MM-dd. */
  date: string;
  /** Hora 24h, ej. "08:30". */
  time: string;
}

/** Cita confirmada devuelta por la API (o el mock). */
export interface Appointment {
  id: string;
  /** Número/código de cita visible para el paciente, ej. "AUD-2026-4831". */
  confirmationCode: string;
  patient: Patient;
  serviceType: ServiceType;
  /** Profesional asignado por el centro. */
  doctor: Doctor;
  date: string;
  time: string;
  timeLabel: string;
  createdAt: string;
}
