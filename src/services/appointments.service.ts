import type { Appointment, AppointmentRequest } from "@/types";
import { MOCK_LATENCY_MS } from "@/lib/api-client";
import { delay, formatTimeLabel, hashString } from "@/lib/utils";
import { DOCTORS_MOCK } from "@/mocks/doctors.mock";
import { SERVICE_TYPES_MOCK } from "@/mocks/service-types.mock";

/**
 * Servicio de citas.
 *
 * INTEGRACIÓN FUTURA (API real):
 *   POST {API_BASE_URL}/appointments
 *   Body: AppointmentRequest (ver src/types/index.ts)
 *
 * La API real debe responder con la cita creada, incluyendo el
 * PROFESIONAL ASIGNADO por el centro y el número de confirmación.
 *
 * Reemplazar el cuerpo de `createAppointment` por:
 *
 *   import { apiFetch } from "@/lib/api-client";
 *   return apiFetch<Appointment>("/appointments", {
 *     method: "POST",
 *     body: JSON.stringify(request),
 *   });
 */
export async function createAppointment(request: AppointmentRequest): Promise<Appointment> {
  // --- MOCK: simula el procesamiento del servidor ---
  await delay(MOCK_LATENCY_MS * 2);

  const serviceType = SERVICE_TYPES_MOCK.find((s) => s.id === request.serviceTypeId);
  if (!serviceType) {
    throw new Error("No pudimos procesar la cita. Por favor intenta nuevamente.");
  }

  // MOCK: asigna un profesional de forma determinística según fecha y hora.
  // En la API real, esta asignación la hace el backend del centro.
  const doctorIndex =
    hashString(`${request.serviceTypeId}:${request.date}:${request.time}`) %
    DOCTORS_MOCK.length;
  const doctor = DOCTORS_MOCK[doctorIndex];

  const now = new Date();
  const randomCode = String(Math.floor(1000 + Math.random() * 9000));

  return {
    id: crypto.randomUUID(),
    confirmationCode: `AUD-${now.getFullYear()}-${randomCode}`,
    patient: request.patient,
    serviceType,
    doctor,
    date: request.date,
    time: request.time,
    timeLabel: formatTimeLabel(request.time),
    createdAt: now.toISOString(),
  };
}
