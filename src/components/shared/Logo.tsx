import Link from "next/link";

/**
 * Logo del centro: texto en mayúsculas alineado a la derecha con una
 * barra vertical, fiel a la identidad gráfica oficial (naranja).
 */
export function Logo() {
  return (
    <Link
      href="/"
      className="flex items-center gap-2.5"
      aria-label="Centro Audiológico Especializado — Inicio"
    >
      <span className="text-right text-[11px] font-semibold uppercase leading-[1.25] tracking-wide text-brand-500 sm:text-xs">
        Centro
        <br />
        Audiológico
        <br />
        Especializado
      </span>
      <span aria-hidden="true" className="h-10 w-px bg-brand-500 sm:h-11" />
    </Link>
  );
}
