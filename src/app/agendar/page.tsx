import type { Metadata } from "next";
import { Logo } from "@/components/shared/Logo";
import { BookingWizard } from "@/components/booking/BookingWizard";

export const metadata: Metadata = {
  title: "Agendar cita — Centro Audiológico Especializado",
  description: "Agenda tu cita audiológica paso a paso en menos de 2 minutos.",
};

/** Pantallas 2 a 8: flujo completo de agendamiento paso a paso. */
export default function BookingPage() {
  return (
    <>
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-2xl items-center px-4 py-3">
          <Logo />
        </div>
      </header>
      <main>
        <BookingWizard />
      </main>
    </>
  );
}
