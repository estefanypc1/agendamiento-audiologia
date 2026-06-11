const BENEFITS = [
  {
    icon: "🎁",
    title: "Primera consulta gratis",
    description:
      "Tu valoración auditiva inicial no tiene ningún costo. Conoce el estado de tu audición sin compromiso.",
  },
  {
    icon: "⏱️",
    title: "Agenda en 2 minutos",
    description:
      "Elige tipo de atención, fecha y hora desde tu celular o computador, a cualquier hora del día.",
  },
  {
    icon: "👩‍⚕️",
    title: "Profesionales especializados",
    description:
      "Equipo de audiólogos, otorrinolaringólogos y fonoaudiólogos con amplia experiencia clínica.",
  },
  {
    icon: "📅",
    title: "Horarios reales y disponibles",
    description:
      "Solo te mostramos los horarios libres: nada de llamadas para confirmar disponibilidad.",
  },
];

/** Cuadrícula de beneficios del servicio. */
export function Benefits() {
  return (
    <section aria-labelledby="benefits-title" className="px-4 py-16">
      <div className="mx-auto max-w-5xl">
        <h2
          id="benefits-title"
          className="mb-10 text-center text-3xl font-bold tracking-tight text-slate-900"
        >
          ¿Por qué agendar con nosotros?
        </h2>
        <ul className="grid gap-6 sm:grid-cols-2">
          {BENEFITS.map((benefit) => (
            <li
              key={benefit.title}
              className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <span aria-hidden="true" className="text-3xl">
                {benefit.icon}
              </span>
              <div>
                <h3 className="mb-1 text-lg font-bold text-slate-900">{benefit.title}</h3>
                <p className="leading-relaxed text-slate-600">{benefit.description}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
