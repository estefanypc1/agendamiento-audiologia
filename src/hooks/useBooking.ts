"use client";

import { useReducer } from "react";
import type { Appointment, Patient, ServiceType } from "@/types";

/** Pasos del flujo de agendamiento, en orden. */
export const BOOKING_STEPS = [
  { key: "patient", label: "Tus datos" },
  { key: "service", label: "Tipo de atención" },
  { key: "date", label: "Fecha" },
  { key: "time", label: "Hora" },
  { key: "summary", label: "Confirmar" },
] as const;

export type BookingStepKey = (typeof BOOKING_STEPS)[number]["key"] | "success";

export interface BookingState {
  step: BookingStepKey;
  patient: Patient | null;
  serviceType: ServiceType | null;
  date: string | null;
  time: string | null;
  appointment: Appointment | null;
}

type BookingAction =
  | { type: "SET_PATIENT"; patient: Patient }
  | { type: "SET_SERVICE_TYPE"; serviceType: ServiceType }
  | { type: "SET_DATE"; date: string }
  | { type: "SET_TIME"; time: string }
  | { type: "CONFIRMED"; appointment: Appointment }
  | { type: "BACK" }
  | { type: "RESET" };

const INITIAL_STATE: BookingState = {
  step: "patient",
  patient: null,
  serviceType: null,
  date: null,
  time: null,
  appointment: null,
};

const STEP_ORDER: BookingStepKey[] = [...BOOKING_STEPS.map((s) => s.key), "success"];

function reducer(state: BookingState, action: BookingAction): BookingState {
  switch (action.type) {
    case "SET_PATIENT":
      return { ...state, patient: action.patient, step: "service" };
    case "SET_SERVICE_TYPE":
      // Al cambiar el tipo de atención se invalida fecha y hora.
      return { ...state, serviceType: action.serviceType, date: null, time: null, step: "date" };
    case "SET_DATE":
      return { ...state, date: action.date, time: null, step: "time" };
    case "SET_TIME":
      return { ...state, time: action.time, step: "summary" };
    case "CONFIRMED":
      return { ...state, appointment: action.appointment, step: "success" };
    case "BACK": {
      const index = STEP_ORDER.indexOf(state.step);
      if (index <= 0 || state.step === "success") return state;
      return { ...state, step: STEP_ORDER[index - 1] };
    }
    case "RESET":
      return INITIAL_STATE;
    default:
      return state;
  }
}

/**
 * Hook que encapsula toda la máquina de estados del flujo de agendamiento.
 * La UI solo despacha intenciones (seleccionar servicio, volver, etc.) y el
 * reducer garantiza la coherencia (ej. cambiar de servicio borra fecha y hora).
 */
export function useBooking() {
  const [state, dispatch] = useReducer(reducer, INITIAL_STATE);

  const stepNumber = STEP_ORDER.indexOf(state.step) + 1;

  return {
    state,
    stepNumber,
    totalSteps: BOOKING_STEPS.length,
    setPatient: (patient: Patient) => dispatch({ type: "SET_PATIENT", patient }),
    setServiceType: (serviceType: ServiceType) =>
      dispatch({ type: "SET_SERVICE_TYPE", serviceType }),
    setDate: (date: string) => dispatch({ type: "SET_DATE", date }),
    setTime: (time: string) => dispatch({ type: "SET_TIME", time }),
    confirm: (appointment: Appointment) => dispatch({ type: "CONFIRMED", appointment }),
    back: () => dispatch({ type: "BACK" }),
    reset: () => dispatch({ type: "RESET" }),
  };
}

export type BookingController = ReturnType<typeof useBooking>;
