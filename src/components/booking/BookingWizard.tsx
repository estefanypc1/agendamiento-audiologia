"use client";

import { useBooking } from "@/hooks/useBooking";
import { StepIndicator } from "@/components/booking/StepIndicator";
import { PatientFormStep } from "@/components/booking/steps/PatientFormStep";
import { ServiceTypeStep } from "@/components/booking/steps/ServiceTypeStep";
import { DateStep } from "@/components/booking/steps/DateStep";
import { TimeStep } from "@/components/booking/steps/TimeStep";
import { SummaryStep } from "@/components/booking/steps/SummaryStep";
import { SuccessStep } from "@/components/booking/steps/SuccessStep";

/**
 * Orquestador del flujo de agendamiento.
 * Renderiza el paso actual según la máquina de estados de useBooking.
 */
export function BookingWizard() {
  const booking = useBooking();
  const { state, stepNumber, totalSteps } = booking;
  const isSuccess = state.step === "success";

  return (
    <div className="mx-auto w-full max-w-2xl px-4 py-8 sm:py-12">
      {!isSuccess && <StepIndicator current={stepNumber} total={totalSteps} />}

      {!isSuccess && state.step !== "patient" && (
        <button
          type="button"
          onClick={booking.back}
          className="mb-6 inline-flex min-h-11 items-center gap-1.5 rounded-lg px-2 text-base font-medium text-brand-700 transition-colors hover:bg-brand-50"
        >
          ← Volver al paso anterior
        </button>
      )}

      {state.step === "patient" && (
        <PatientFormStep initialValues={state.patient} onSubmit={booking.setPatient} />
      )}

      {state.step === "service" && (
        <ServiceTypeStep
          selectedId={state.serviceType?.id ?? null}
          onSelect={booking.setServiceType}
        />
      )}

      {state.step === "date" && state.serviceType && (
        <DateStep
          serviceType={state.serviceType}
          selected={state.date}
          onSelect={booking.setDate}
        />
      )}

      {state.step === "time" && state.serviceType && state.date && (
        <TimeStep
          serviceType={state.serviceType}
          date={state.date}
          selected={state.time}
          onSelect={booking.setTime}
        />
      )}

      {state.step === "summary" &&
        state.patient &&
        state.serviceType &&
        state.date &&
        state.time && (
          <SummaryStep
            patient={state.patient}
            serviceType={state.serviceType}
            date={state.date}
            time={state.time}
            onConfirmed={booking.confirm}
          />
        )}

      {isSuccess && state.appointment && <SuccessStep appointment={state.appointment} />}
    </div>
  );
}
