/** Utilidades puras y reutilizables, sin dependencias de React. */

/** Simula la latencia de red de una API real. */
export function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Hash determinístico de un string.
 * Se usa para que la disponibilidad mock sea estable entre renders
 * (el mismo doctor + fecha siempre produce los mismos horarios).
 */
export function hashString(value: string): number {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) | 0;
  }
  return Math.abs(hash);
}

/** Convierte un Date a fecha ISO local yyyy-MM-dd (sin zona horaria UTC). */
export function toISODate(date: Date): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

/** "2026-06-15" -> "lunes, 15 de junio de 2026" */
export function formatDateLong(isoDate: string): string {
  const date = new Date(`${isoDate}T00:00:00`);
  const formatted = date.toLocaleDateString("es-CO", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });
  return formatted.charAt(0).toUpperCase() + formatted.slice(1);
}

/** "08:30" -> "8:30 AM" / "14:00" -> "2:00 PM" */
export function formatTimeLabel(time24: string): string {
  const [hStr, mStr] = time24.split(":");
  const h = Number(hStr);
  const suffix = h >= 12 ? "PM" : "AM";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${mStr} ${suffix}`;
}

/** Obtiene las iniciales de un nombre completo, ej. "Laura Méndez" -> "LM". */
export function getInitials(fullName: string): string {
  return fullName
    .replace(/^(Dr\.|Dra\.)\s*/i, "")
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0])
    .join("")
    .toUpperCase();
}
