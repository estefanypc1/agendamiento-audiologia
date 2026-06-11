"use client";

import { useCallback } from "react";
import type { ServiceType } from "@/types";
import { getTimeSlots } from "@/services/availability.service";
import { formatDateLong } from "@/lib/utils";
import { useAsyncData } from "@/hooks/useAsyncData";
import { Skeleton } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/ErrorState";

interface TimeStepProps {
  serviceType: ServiceType;
  date: string;
  selected: string | null;
  onSelect: (time: string) => void;
}

/** Paso 4: selección de horario. Solo se muestran las franjas disponibles. */
export function TimeStep({ serviceType, date, selected, onSelect }: TimeStepProps) {
  const fetcher = useCallback(
    () => getTimeSlots(serviceType.id, date),
    [serviceType.id, date],
  );
  const { data: slots, loading, error, retry } = useAsyncData(fetcher, [serviceType.id, date]);

  const availableSlots = (slots ?? []).filter((slot) => slot.available);

  return (
    <section aria-labelledby="time-title">
      <h2 id="time-title" className="mb-2 text-2xl font-bold text-slate-900">
        Elige la hora
      </h2>
      <p className="mb-6 text-base text-slate-600">
        Horarios disponibles para el <strong>{formatDateLong(date)}</strong>.
      </p>

      {loading && (
        <div
          className="grid grid-cols-2 gap-3 sm:grid-cols-4"
          role="status"
          aria-label="Cargando horarios…"
        >
          {Array.from({ length: 8 }).map((_, i) => (
            <Skeleton key={i} className="h-12" />
          ))}
          <span className="sr-only">Cargando…</span>
        </div>
      )}

      {error && <ErrorState message={error} onRetry={retry} />}

      {slots && availableSlots.length === 0 && (
        <ErrorState message="No quedan horarios disponibles para este día. Por favor elige otra fecha." />
      )}

      {availableSlots.length > 0 && (
        <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {availableSlots.map((slot) => {
            const isSelected = slot.time === selected;
            return (
              <li key={slot.id}>
                <button
                  type="button"
                  onClick={() => onSelect(slot.time)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-xl border-2 px-3 py-3 text-base font-semibold transition-all ${
                    isSelected
                      ? "border-brand-500 bg-brand-500 text-white shadow-sm"
                      : "border-slate-200 bg-white text-slate-800 hover:border-brand-400 hover:shadow-md"
                  }`}
                >
                  {slot.label}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
