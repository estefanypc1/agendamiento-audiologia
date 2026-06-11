import Link from "next/link";
import { FREE_CONSULTATION_INCLUDES } from "@/mocks/service-types.mock";

/** Sección principal de la landing: propuesta de valor y llamado a la acción. */
export function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-slate-50 px-4 pb-16 pt-14 text-center sm:pb-20 sm:pt-20">
      <div className="mx-auto max-w-3xl">
        <p className="mb-4 inline-block rounded-full bg-green-100 px-4 py-1.5 text-sm font-bold uppercase tracking-wide text-green-800">
          Primera consulta gratis
        </p>
        <h1 className="mb-5 text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
          Cuida tu audición.
          <br />
          <span className="text-brand-500">Agenda tu valoración sin costo.</span>
        </h1>
        <p className="mx-auto mb-7 max-w-xl text-lg leading-relaxed text-slate-600">
          Reserva en línea en menos de 2 minutos, sin llamadas ni esperas.
        </p>

        {/* Qué incluye la consulta gratis */}
        <ul className="mx-auto mb-9 grid max-w-2xl gap-2.5 rounded-2xl border border-brand-200 bg-white p-6 text-left shadow-sm sm:grid-cols-2">
          {FREE_CONSULTATION_INCLUDES.map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-base text-slate-700">
              <span aria-hidden="true" className="mt-0.5 font-bold text-green-600">
                ✓
              </span>
              {item}
            </li>
          ))}
        </ul>

        <Link
          href="/agendar"
          className="inline-flex min-h-14 items-center justify-center rounded-2xl bg-brand-500 px-10 text-lg font-bold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-600 hover:shadow-xl"
        >
          Agendar mi consulta gratis →
        </Link>
        <p className="mt-4 text-sm text-slate-500">
          Sin costo · Sin compromiso · Confirmación inmediata
        </p>
      </div>
    </section>
  );
}
