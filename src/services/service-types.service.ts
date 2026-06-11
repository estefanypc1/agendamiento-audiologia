import type { ServiceType } from "@/types";
import { MOCK_LATENCY_MS } from "@/lib/api-client";
import { delay } from "@/lib/utils";
import { SERVICE_TYPES_MOCK } from "@/mocks/service-types.mock";

/**
 * Servicio de tipos de atención.
 *
 * INTEGRACIÓN FUTURA (API real):
 *   GET {API_BASE_URL}/service-types
 *
 * Reemplazar el cuerpo de `getServiceTypes` por:
 *
 *   import { apiFetch } from "@/lib/api-client";
 *   return apiFetch<ServiceType[]>("/service-types");
 */
export async function getServiceTypes(): Promise<ServiceType[]> {
  // --- MOCK: simula la latencia de red y devuelve datos de ejemplo ---
  await delay(MOCK_LATENCY_MS);
  return SERVICE_TYPES_MOCK;
}
