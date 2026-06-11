import type { AvailableDay, TimeSlot } from "@/types";
import { MOCK_LATENCY_MS } from "@/lib/api-client";
import { delay, formatTimeLabel, hashString, toISODate } from "@/lib/utils";

/** Ventana de agendamiento: cuántos días hacia adelante se puede reservar. */
const BOOKING_WINDOW_DAYS = 45;

/** Horarios base de atención del centro (formato 24h, cada 30 minutos). */
const WORKING_HOURS = [
  "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", "11:00", "11:30",
  "14:00", "14:30", "15:00", "15:30", "16:00", "16:30", "17:00", "17:30",
];

/**
 * Servicio de disponibilidad. La disponibilidad es del CENTRO según el
 * tipo de atención (el profesional lo asigna el backend al confirmar).
 *
 * INTEGRACIÓN FUTURA (API real):
 *   GET {API_BASE_URL}/availability/days?serviceTypeId={id}&year={y}&month={m}
 *   GET {API_BASE_URL}/availability/slots?serviceTypeId={id}&date={yyyy-MM-dd}
 *
 * Reemplazar los cuerpos por:
 *
 *   import { apiFetch } from "@/lib/api-client";
 *   return apiFetch<AvailableDay[]>(`/availability/days?serviceTypeId=${serviceTypeId}&year=${year}&month=${month}`);
 *   return apiFetch<TimeSlot[]>(`/availability/slots?serviceTypeId=${serviceTypeId}&date=${date}`);
 */

/**
 * Días con disponibilidad en un mes dado (month: 0-11).
 * MOCK: días hábiles (lunes a viernes) dentro de la ventana de agendamiento,
 * excluyendo de forma determinística ~25% de los días.
 */
export async function getAvailableDays(
  serviceTypeId: string,
  year: number,
  month: number,
): Promise<AvailableDay[]> {
  await delay(MOCK_LATENCY_MS);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const lastBookableDay = new Date(today);
  lastBookableDay.setDate(lastBookableDay.getDate() + BOOKING_WINDOW_DAYS);

  const days: AvailableDay[] = [];
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    const isWeekend = date.getDay() === 0 || date.getDay() === 6;
    const isInWindow = date > today && date <= lastBookableDay;
    if (isWeekend || !isInWindow) continue;

    const iso = toISODate(date);
    // Exclusión determinística: el mismo servicio+fecha siempre da el mismo resultado.
    const isDayOff = hashString(`${serviceTypeId}:${iso}`) % 4 === 0;
    if (!isDayOff) {
      days.push({ date: iso });
    }
  }

  return days;
}

/**
 * Horarios disponibles para una fecha concreta.
 * MOCK: marca como ocupados ~40% de los horarios de forma determinística.
 */
export async function getTimeSlots(serviceTypeId: string, date: string): Promise<TimeSlot[]> {
  await delay(MOCK_LATENCY_MS);

  return WORKING_HOURS.map((time) => {
    const available = hashString(`${serviceTypeId}:${date}:${time}`) % 5 >= 2;
    return {
      id: `${serviceTypeId}-${date}-${time}`,
      time,
      label: formatTimeLabel(time),
      available,
    };
  });
}
