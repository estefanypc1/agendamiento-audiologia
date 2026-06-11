/**
 * =====================================================================
 *  PUNTO CENTRAL DE INTEGRACIÓN CON LA API REAL
 * =====================================================================
 *
 * Hoy la aplicación funciona 100% con datos mock. Cuando el backend
 * (la nube del centro audiológico) esté disponible:
 *
 *  1. Definir NEXT_PUBLIC_API_URL en .env.local (ver .env.example).
 *  2. En cada servicio de src/services/, reemplazar la rama mock por
 *     una llamada a `apiFetch` (los endpoints sugeridos están
 *     documentados en cada servicio).
 *
 * `USE_MOCKS` se calcula automáticamente: si no hay URL de API
 * configurada, se usan los mocks. Así el frontend nunca se rompe.
 */

export const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export const USE_MOCKS = API_BASE_URL.length === 0;

/** Latencia simulada (ms) para que los mocks se sientan como una red real. */
export const MOCK_LATENCY_MS = 700;

export class ApiError extends Error {
  constructor(
    message: string,
    public readonly status?: number,
  ) {
    super(message);
    this.name = "ApiError";
  }
}

/**
 * Wrapper tipado sobre fetch, listo para usarse cuando exista la API real.
 *
 * Ejemplo de uso futuro dentro de un servicio:
 *
 *   const doctors = await apiFetch<Doctor[]>(`/doctors?specialtyId=${id}`);
 */
export async function apiFetch<T>(path: string, init?: RequestInit): Promise<T> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    headers: {
      "Content-Type": "application/json",
      // TODO(integración): agregar aquí autenticación si la API la requiere,
      // ej. Authorization: `Bearer ${token}`.
      ...init?.headers,
    },
    ...init,
  });

  if (!response.ok) {
    throw new ApiError(
      `Error de la API (${response.status}). Intenta nuevamente.`,
      response.status,
    );
  }

  return (await response.json()) as T;
}
