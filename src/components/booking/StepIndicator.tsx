import { BOOKING_STEPS } from "@/hooks/useBooking";

interface StepIndicatorProps {
  /** Paso actual, empezando en 1. */
  current: number;
  total: number;
}

/**
 * Indicador de progreso "Paso X de Y" con barra visual y nombres de pasos.
 * En móvil muestra solo la barra y el texto; en pantallas grandes, los pasos.
 */
export function StepIndicator({ current, total }: StepIndicatorProps) {
  const percent = Math.round((current / total) * 100);

  return (
    <nav aria-label="Progreso del agendamiento" className="mb-8">
      <div className="mb-2 flex items-baseline justify-between">
        <p className="text-base font-semibold text-brand-700">
          Paso {current} de {total}
        </p>
        <p className="text-sm font-medium text-slate-500">
          {BOOKING_STEPS[current - 1]?.label}
        </p>
      </div>

      <div
        role="progressbar"
        aria-valuenow={current}
        aria-valuemin={1}
        aria-valuemax={total}
        aria-label={`Paso ${current} de ${total}`}
        className="h-2.5 w-full overflow-hidden rounded-full bg-slate-200"
      >
        <div
          className="h-full rounded-full bg-brand-500 transition-all duration-500"
          style={{ width: `${percent}%` }}
        />
      </div>

      <ol className="mt-3 hidden justify-between md:flex">
        {BOOKING_STEPS.map((step, index) => {
          const stepNumber = index + 1;
          const isDone = stepNumber < current;
          const isCurrent = stepNumber === current;
          return (
            <li
              key={step.key}
              aria-current={isCurrent ? "step" : undefined}
              className={`flex items-center gap-1.5 text-sm ${
                isCurrent
                  ? "font-bold text-brand-700"
                  : isDone
                    ? "font-medium text-brand-600"
                    : "text-slate-400"
              }`}
            >
              <span aria-hidden="true">{isDone ? "✓" : `${stepNumber}.`}</span>
              {step.label}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
