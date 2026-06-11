import type { Patient } from "@/types";

export type PatientErrors = Partial<Record<keyof Patient, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ONLY_DIGITS = /^\d+$/;

/**
 * Valida los datos del paciente y devuelve mensajes amigables en español.
 * Devuelve un objeto vacío si todo es válido.
 */
export function validatePatient(values: Patient): PatientErrors {
  const errors: PatientErrors = {};

  const name = values.fullName.trim();
  if (!name) {
    errors.fullName = "Por favor ingresa tu nombre completo.";
  } else if (name.split(/\s+/).length < 2) {
    errors.fullName = "Ingresa al menos nombre y apellido.";
  }

  const document = values.document.trim();
  if (!document) {
    errors.document = "Por favor ingresa tu número de documento.";
  } else if (!ONLY_DIGITS.test(document) || document.length < 5 || document.length > 12) {
    errors.document = "El documento debe tener entre 5 y 12 dígitos, sin puntos ni letras.";
  }

  const phone = values.phone.trim();
  if (!phone) {
    errors.phone = "Por favor ingresa tu número de celular.";
  } else if (!ONLY_DIGITS.test(phone) || phone.length !== 10) {
    errors.phone = "El celular debe tener exactamente 10 dígitos, ej. 3001234567.";
  }

  const email = values.email.trim();
  if (!email) {
    errors.email = "Por favor ingresa tu correo electrónico.";
  } else if (!EMAIL_REGEX.test(email)) {
    errors.email = "Ingresa un correo válido, ej. nombre@correo.com.";
  }

  return errors;
}

export function isPatientValid(values: Patient): boolean {
  return Object.keys(validatePatient(values)).length === 0;
}
