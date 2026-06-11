"use client";

import { useCallback, useMemo, useState } from "react";
import type { ServiceType } from "@/types";
import { getAvailableDays } from "@/services/availability.service";
import { useAsyncData } from "@/hooks/useAsyncData";
import { ErrorState } from "@/components/ui/ErrorState";
import { Calendar } from "@/components/booking/Calendar";

interface DateStepProps {
  serviceType: ServiceType;
  selected: string | null;
  onSelect: (isoDate: string) => void;
}

/** Paso 3: selección de fecha en un calendario visual. */
export function DateStep({ serviceType, selected, onSelect }: DateStepProps) {
  const today = useMemo(() => new Date(), []);
  const [viewDate, setViewDate] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const year = viewDate.getFullYear();
  const month = viewDate.getMonth();

  const fetcher = useCallback(
    () => getAvailableDays(serviceType.id, year, month),
    [serviceType.id, year, month],
  );
  const { data: days, loading, error, retry } = useAsyncData(fetcher, [
    serviceType.id,
    year,
    month,
  ]);

  const availableDates = useMemo(
    () => new Set((days ?? []).map((d) => d.date)),
    [days],
  );

  // La ventana de agendamiento mock cubre ~45 días: mes actual + 2 siguientes.
  const monthsFromToday =
    (year - today.getFullYear()) * 12 + (month - today.getMonth());
  const canGoPrev = monthsFromToday > 0;
  const canGoNext = monthsFromToday < 2;

  const changeMonth = (offset: number) =>
    setViewDate((prev) => new Date(prev.getFullYear(), prev.getMonth() + offset, 1));

  return (
    <section aria-labelledby="date-title">
      <h2 id="date-title" className="mb-2 text-2xl font-bold text-slate-900">
        Elige la fecha
      </h2>
      <p className="mb-6 text-base text-slate-600">
        Disponibilidad para <strong>{serviceType.name}</strong>.
      </p>

      {error ? (
        <ErrorState message={error} onRetry={retry} />
      ) : (
        <Calendar
          year={year}
          month={month}
          availableDates={availableDates}
          selected={selected}
          onSelect={onSelect}
          onPrevMonth={() => changeMonth(-1)}
          onNextMonth={() => changeMonth(1)}
          canGoPrev={canGoPrev}
          canGoNext={canGoNext}
          loading={loading}
        />
      )}
    </section>
  );
}
