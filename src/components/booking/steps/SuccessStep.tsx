"use client";

import Link from "next/link";
import type { Appointment } from "@/types";
import { formatDateLong } from "@/lib/utils";
import { SITE_CONFIG } from "@/lib/site-config";
import { Button } from "@/components/ui/Button";

interface SuccessStepProps {
  appointment: Appointment;
}

/** Genera y descarga un comprobante de la cita en texto plano. */
function downloadReceipt(appointment: Appointment) {
  const lines = [
    "CENTRO AUDIOLÓGICO ESPECIALIZADO",
    "Comprobante de cita",
    "=".repeat(42),
    `Número de cita:    ${appointment.confirmationCode}`,
    `Paciente:          ${appointment.patient.fullName}`,
    `Documento:         ${appointment.patient.document}`,
    `Tipo de atención:  ${appointment.serviceType.name}`,
    `Valor:             ${appointment.serviceType.priceLabel}`,
    `Profesional:       ${appointment.doctor.fullName}`,
    `Fecha:             ${formatDateLong(appointment.date)}`,
    `Hora:              ${appointment.timeLabel}`,
    "=".repeat(42),
    `Lugar:             ${SITE_CONFIG.location.address}`,
    `Referencia:        ${SITE_CONFIG.location.landmark}`,
    `Cómo llegar:       ${SITE_CONFIG.location.mapsUrl}`,
    `WhatsApp:          ${SITE_CONFIG.whatsapp.display}`,
    "=".repeat(42),
    "Por favor llega 15 minutos antes de tu cita.",
    "Si necesitas cancelar o reprogramar, escríbenos por WhatsApp.",
  ];

  const blob = new Blob([lines.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `cita-${appointment.confirmationCode}.txt`;
  anchor.click();
  URL.revokeObjectURL(url);
}

/** Pantalla final: confirmación exitosa con comprobante descargable. */
export function SuccessStep({ appointment }: SuccessStepProps) {
  return (
    <section aria-labelledby="success-title" className="text-center">
      <span
        aria-hidden="true"
        className="mx-auto mb-6 flex size-20 items-center justify-center rounded-full bg-green-100 text-4xl"
      >
        ✓
      </span>

      <h2 id="success-title" className="mb-2 text-2xl font-bold text-slate-900 sm:text-3xl">
        Su cita ha sido agendada exitosamente.
      </h2>
      <p className="mb-8 text-base text-slate-600">
        Te enviaremos la confirmación al correo <strong>{appointment.patient.email}</strong>.
      </p>

      <dl className="mx-auto mb-8 max-w-md divide-y divide-slate-100 rounded-2xl border-2 border-brand-100 bg-brand-50/50 px-6 py-2 text-left">
        <div className="flex items-baseline justify-between py-3">
          <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Número de cita
          </dt>
          <dd className="text-lg font-bold text-brand-600">{appointment.confirmationCode}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Atención
          </dt>
          <dd className="text-right text-base font-medium text-slate-900">
            {appointment.serviceType.name}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">Fecha</dt>
          <dd className="text-right text-base font-medium text-slate-900">
            {formatDateLong(appointment.date)}
          </dd>
        </div>
        <div className="flex items-baseline justify-between py-3">
          <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">Hora</dt>
          <dd className="text-base font-medium text-slate-900">{appointment.timeLabel}</dd>
        </div>
        <div className="flex items-baseline justify-between gap-4 py-3">
          <dt className="text-sm font-semibold uppercase tracking-wide text-slate-500">
            Profesional
          </dt>
          <dd className="text-right text-base font-medium text-slate-900">
            {appointment.doctor.fullName}
          </dd>
        </div>
      </dl>

      {/* Cómo llegar y contacto */}
      <div className="mx-auto mb-8 max-w-md rounded-2xl border-2 border-slate-200 bg-white p-6 text-left">
        <h3 className="mb-3 flex items-center gap-2 text-lg font-bold text-slate-900">
          <span aria-hidden="true">📍</span> ¿Cómo llegar?
        </h3>
        <p className="text-base leading-relaxed text-slate-700">
          {SITE_CONFIG.location.address}
        </p>
        <p className="mb-4 text-sm text-slate-500">({SITE_CONFIG.location.landmark})</p>
        <div className="flex flex-col gap-2.5">
          <a
            href={SITE_CONFIG.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl border-2 border-brand-500 px-4 text-base font-semibold text-brand-600 transition-colors hover:bg-brand-50"
          >
            📍 Ver en Google Maps
          </a>
          <a
            href={SITE_CONFIG.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 text-base font-semibold text-white transition-colors hover:bg-[#1fb557]"
          >
            💬 WhatsApp {SITE_CONFIG.whatsapp.display}
          </a>
        </div>
      </div>

      <div className="flex flex-col justify-center gap-3 sm:flex-row">
        <Button variant="secondary" onClick={() => downloadReceipt(appointment)}>
          ⬇ Descargar comprobante
        </Button>
        <Link href="/">
          <Button className="w-full">Volver al inicio</Button>
        </Link>
      </div>
    </section>
  );
}
