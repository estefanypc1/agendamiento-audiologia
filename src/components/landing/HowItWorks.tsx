import Link from "next/link";

const STEPS = [
  { number: "1", title: "Ingresa tus datos", description: "Nombre, documento y contacto." },
  {
    number: "2",
    title: "Elige el tipo de atención",
    description: "Tu primera consulta de valoración es gratis.",
  },
  {
    number: "3",
    title: "Selecciona fecha y hora",
    description: "Solo verás horarios disponibles.",
  },
  {
    number: "4",
    title: "Confirma tu cita",
    description: "Recibe tu número de cita al instante.",
  },
];

/** Explicación del proceso de agendamiento en 4 pasos + CTA final. */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-white px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2
          id="how-title"
          className="mb-10 text-center text-3xl font-bold tracking-tight text-slate-900"
        >
          Así de fácil funciona
        </h2>
        <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {STEPS.map((step) => (
            <li key={step.number} className="text-center">
              <span className="mx-auto mb-4 flex size-12 items-center justify-center rounded-full bg-brand-500 text-xl font-bold text-white">
                {step.number}
              </span>
              <h3 className="mb-1 text-lg font-bold text-slate-900">{step.title}</h3>
              <p className="text-slate-600">{step.description}</p>
            </li>
          ))}
        </ol>
        <div className="mt-12 text-center">
          <Link
            href="/agendar"
            className="inline-flex min-h-13 items-center justify-center rounded-2xl bg-brand-500 px-8 text-lg font-bold text-white shadow-lg shadow-brand-500/25 transition-all hover:bg-brand-600"
          >
            Comenzar ahora →
          </Link>
        </div>
      </div>
    </section>
  );
}
