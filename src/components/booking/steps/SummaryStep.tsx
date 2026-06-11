"use client";

import { useState } from "react";
import type { Appointment, Patient, ServiceType } from "@/types";
import { createAppointment } from "@/services/appointments.service";
import { formatDateLong, formatTimeLabel } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

interface SummaryStepProps {
  patient: Patient;
  serviceType: ServiceType;
  date: string;
  time: string;
  onConfirmed: (appointment: Appointment) => void;
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex flex-col gap-0.5 py-3 sm:flex-row sm:items-baseline sm:justify-between">
      <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">{label}</dt>
      <dd className="text-base font-medium text-slate-900 sm:text-right">{value}</dd>
    </div>
  );
}

/** Paso 5: resumen de la cita y confirmación final. */
export function SummaryStep({
  patient,
  serviceType,
  date,
  time,
  onConfirmed,
}: SummaryStepProps) {
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleConfirm = async () => {
    setSubmitting(true);
    setError(null);
    try {
      const appointment = await createAppointment({
        patient,
        serviceTypeId: serviceType.id,
        date,
        time,
      });
      onConfirmed(appointment);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "No pudimos confirmar tu cita. Por favor intenta nuevamente.",
      );
      setSubmitting(false);
    }
  };

  return (
    <section aria-labelledby="summary-title">
      <h2 id="summary-title" className="mb-2 text-2xl font-bold text-slate-900">
        Confirma tu cita
      </h2>
      <p className="mb-6 text-base text-slate-600">
        Revisa que toda la información sea correcta antes de confirmar.
      </p>

      <dl className="divide-y divide-slate-100 rounded-2xl border-2 border-slate-200 bg-white px-5 py-2 sm:px-6">
        <SummaryRow label="Paciente" value={patient.fullName} />
        <SummaryRow label="Documento" value={patient.document} />
        <SummaryRow label="Celular" value={patient.phone} />
        <SummaryRow label="Correo" value={patient.email} />
        <SummaryRow label="Tipo de atención" value={serviceType.name} />
        <SummaryRow label="Valor" value={serviceType.priceLabel} />
        <SummaryRow label="Fecha" value={formatDateLong(date)} />
        <SummaryRow label="Hora" value={formatTimeLabel(time)} />
      </dl>

      {error && (
        <p role="alert" className="mt-4 rounded-xl bg-red-50 p-4 text-base font-medium text-red-700">
          {error}
        </p>
      )}

      <Button
        onClick={handleConfirm}
        loading={submitting}
        className="mt-6 w-full sm:w-auto"
      >
        {submitting ? "Confirmando tu cita…" : "Confirmar cita ✓"}
      </Button>
    </section>
  );
}
