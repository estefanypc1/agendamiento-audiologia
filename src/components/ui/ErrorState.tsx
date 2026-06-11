import { Button } from "@/components/ui/Button";

interface ErrorStateProps {
  message?: string;
  onRetry?: () => void;
}

/** Estado de error amigable con opción de reintentar. */
export function ErrorState({
  message = "No pudimos cargar la información. Revisa tu conexión e intenta de nuevo.",
  onRetry,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className="flex flex-col items-center gap-4 rounded-2xl border-2 border-red-100 bg-red-50 p-8 text-center"
    >
      <span aria-hidden="true" className="text-4xl">
        😕
      </span>
      <p className="text-base text-slate-700">{message}</p>
      {onRetry && (
        <Button variant="secondary" onClick={onRetry}>
          Intentar de nuevo
        </Button>
      )}
    </div>
  );
}
