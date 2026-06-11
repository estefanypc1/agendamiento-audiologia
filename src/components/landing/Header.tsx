import Link from "next/link";
import { Logo } from "@/components/shared/Logo";

/** Encabezado fijo de la landing con logo y acceso rápido a agendar. */
export function Header() {
  return (
    <header className="sticky top-0 z-10 border-b border-slate-200 bg-white/90 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-4 py-3">
        <Logo />
        <Link
          href="/agendar"
          className="hidden min-h-11 items-center rounded-xl bg-brand-500 px-5 font-semibold text-white transition-colors hover:bg-brand-600 sm:inline-flex"
        >
          Agendar cita
        </Link>
      </div>
    </header>
  );
}
