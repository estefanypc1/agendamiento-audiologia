import { SITE_CONFIG } from "@/lib/site-config";

/** Pie de página con ubicación y contacto del centro. */
export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50 px-4 py-10">
      <div className="mx-auto grid max-w-5xl gap-8 text-center sm:grid-cols-3 sm:text-left">
        <div>
          <h3 className="mb-2 font-bold text-slate-900">{SITE_CONFIG.name}</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            Cuidado integral de tu audición con profesionales especializados.
            Primera consulta de valoración sin costo.
          </p>
        </div>
        <div>
          <h3 className="mb-2 font-bold text-slate-900">¿Dónde estamos?</h3>
          <p className="text-sm leading-relaxed text-slate-600">
            {SITE_CONFIG.location.address}
            <br />
            ({SITE_CONFIG.location.landmark})
          </p>
          <a
            href={SITE_CONFIG.location.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex min-h-9 items-center gap-1 text-sm font-semibold text-brand-600 hover:underline"
          >
            📍 Cómo llegar (Google Maps)
          </a>
        </div>
        <div>
          <h3 className="mb-2 font-bold text-slate-900">Contacto</h3>
          <a
            href={SITE_CONFIG.whatsapp.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-9 items-center gap-1.5 text-sm font-semibold text-green-700 hover:underline"
          >
            💬 WhatsApp: {SITE_CONFIG.whatsapp.display}
          </a>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            Lunes a viernes
            <br />
            8:00 AM – 12:00 M · 2:00 PM – 6:00 PM
          </p>
        </div>
      </div>
      <p className="mt-8 text-center text-xs text-slate-400">
        © {new Date().getFullYear()} {SITE_CONFIG.name}. Todos los derechos reservados.
      </p>
    </footer>
  );
}
