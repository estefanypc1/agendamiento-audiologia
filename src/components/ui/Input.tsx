import type { InputHTMLAttributes } from "react";

interface InputFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  id: string;
  error?: string;
  hint?: string;
}

/**
 * Campo de texto con etiqueta, ayuda y mensaje de error accesibles.
 * El error se anuncia a lectores de pantalla mediante aria-describedby.
 */
export function InputField({ label, id, error, hint, className = "", ...props }: InputFieldProps) {
  const errorId = `${id}-error`;
  const hintId = `${id}-hint`;

  return (
    <div className="flex flex-col gap-1.5">
      <label htmlFor={id} className="text-base font-semibold text-slate-800">
        {label}
      </label>
      {hint && (
        <p id={hintId} className="text-sm text-slate-500">
          {hint}
        </p>
      )}
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        className={`min-h-12 rounded-xl border-2 bg-white px-4 text-base text-slate-900 outline-none transition-colors placeholder:text-slate-400 focus:border-brand-500 ${
          error ? "border-red-400" : "border-slate-300"
        } ${className}`}
        {...props}
      />
      {error && (
        <p id={errorId} role="alert" className="flex items-center gap-1 text-sm font-medium text-red-600">
          <span aria-hidden="true">⚠</span> {error}
        </p>
      )}
    </div>
  );
}
