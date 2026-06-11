"use client";

import { toISODate } from "@/lib/utils";

interface CalendarProps {
  /** Año del mes mostrado. */
  year: number;
  /** Mes mostrado (0-11). */
  month: number;
  /** Fechas ISO (yyyy-MM-dd) con disponibilidad. */
  availableDates: Set<string>;
  /** Fecha ISO seleccionada. */
  selected: string | null;
  onSelect: (isoDate: string) => void;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  canGoPrev: boolean;
  canGoNext: boolean;
  loading?: boolean;
}

const WEEKDAYS = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];
const MONTHS = [
  "Enero", "Febrero", "Marzo", "Abril", "Mayo", "Junio",
  "Julio", "Agosto", "Septiembre", "Octubre", "Noviembre", "Diciembre",
];

/**
 * Calendario mensual accesible. Solo los días con disponibilidad
 * son seleccionables; el resto se muestra deshabilitado.
 */
export function Calendar({
  year,
  month,
  availableDates,
  selected,
  onSelect,
  onPrevMonth,
  onNextMonth,
  canGoPrev,
  canGoNext,
  loading = false,
}: CalendarProps) {
  const firstDayOffset = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const cells: (number | null)[] = [
    ...Array.from({ length: firstDayOffset }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
  ];

  return (
    <div className="rounded-2xl border-2 border-slate-200 bg-white p-4 sm:p-6">
      {/* Encabezado: mes + navegación */}
      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={onPrevMonth}
          disabled={!canGoPrev || loading}
          aria-label="Mes anterior"
          className="flex size-11 items-center justify-center rounded-xl text-xl text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-30"
        >
          ‹
        </button>
        <h3 aria-live="polite" className="text-lg font-bold text-slate-900">
          {MONTHS[month]} {year}
        </h3>
        <button
          type="button"
          onClick={onNextMonth}
          disabled={!canGoNext || loading}
          aria-label="Mes siguiente"
          className="flex size-11 items-center justify-center rounded-xl text-xl text-slate-600 transition-colors hover:bg-slate-100 disabled:opacity-30"
        >
          ›
        </button>
      </div>

      {/* Días de la semana */}
      <div className="mb-2 grid grid-cols-7 text-center text-sm font-semibold text-slate-500">
        {WEEKDAYS.map((day) => (
          <span key={day}>{day}</span>
        ))}
      </div>

      {/* Días del mes */}
      <div className={`grid grid-cols-7 gap-1 ${loading ? "animate-pulse opacity-50" : ""}`}>
        {cells.map((day, index) => {
          if (day === null) {
            return <span key={`empty-${index}`} />;
          }
          const iso = toISODate(new Date(year, month, day));
          const isAvailable = availableDates.has(iso);
          const isSelected = selected === iso;

          return (
            <button
              key={iso}
              type="button"
              disabled={!isAvailable || loading}
              onClick={() => onSelect(iso)}
              aria-pressed={isSelected}
              aria-label={`${day} de ${MONTHS[month]}${isAvailable ? ", disponible" : ", no disponible"}`}
              className={`mx-auto flex size-11 items-center justify-center rounded-xl text-base font-medium transition-colors ${
                isSelected
                  ? "bg-brand-500 font-bold text-white shadow-sm"
                  : isAvailable
                    ? "bg-brand-50 text-brand-800 hover:bg-brand-100"
                    : "text-slate-300"
              }`}
            >
              {day}
            </button>
          );
        })}
      </div>

      <p className="mt-4 flex items-center gap-2 text-sm text-slate-500">
        <span aria-hidden="true" className="inline-block size-3 rounded bg-brand-50 ring-1 ring-brand-200" />
        Días con horarios disponibles
      </p>
    </div>
  );
}
