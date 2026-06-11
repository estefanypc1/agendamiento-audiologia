import type { Doctor } from "@/types";
import { MOCK_LATENCY_MS } from "@/lib/api-client";
import { delay } from "@/lib/utils";
import { DOCTORS_MOCK } from "@/mocks/doctors.mock";

/**
 * Servicio de profesionales.
 *
 * El paciente NO elige profesional en el flujo actual: el centro lo
 * asigna automáticamente. Este servicio queda disponible por si más
 * adelante se quiere mostrar el equipo o permitir la selección.
 *
 * INTEGRACIÓN FUTURA (API real):
 *   GET {API_BASE_URL}/doctors
 *
 * Reemplazar el cuerpo de `getDoctors` por:
 *
 *   import { apiFetch } from "@/lib/api-client";
 *   return apiFetch<Doctor[]>("/doctors");
 */
export async function getDoctors(): Promise<Doctor[]> {
  // --- MOCK: simula la latencia de red y devuelve datos de ejemplo ---
  await delay(MOCK_LATENCY_MS);
  return DOCTORS_MOCK;
}
