interface SkeletonProps {
  className?: string;
}

/** Bloque de carga animado (skeleton loader). */
export function Skeleton({ className = "" }: SkeletonProps) {
  return (
    <div
      aria-hidden="true"
      className={`animate-pulse rounded-xl bg-slate-200 ${className}`}
    />
  );
}

/** Lista de tarjetas en estado de carga, reutilizada por varios pasos. */
export function SkeletonCards({ count = 3 }: { count?: number }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2" role="status" aria-label="Cargando opciones…">
      {Array.from({ length: count }).map((_, i) => (
        <Skeleton key={i} className="h-28" />
      ))}
      <span className="sr-only">Cargando…</span>
    </div>
  );
}
