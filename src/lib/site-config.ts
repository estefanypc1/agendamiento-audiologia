/**
 * Información oficial del centro: ubicación y contacto.
 * ÚNICO lugar donde se edita esta información; toda la UI
 * (footer, pantalla de éxito, comprobante, botón de WhatsApp) la lee de aquí.
 */
export const SITE_CONFIG = {
  name: "Centro Audiológico Especializado",
  location: {
    /** Dirección visible para el paciente. */
    address: "Centro Comercial Unicentro Bogotá, Local 2-092",
    /** Referencia para encontrar el local dentro del centro comercial. */
    landmark: "Al lado de Home Burguer",
    /** Enlace de Google Maps para llegar. */
    mapsUrl: "https://maps.app.goo.gl/vMz39jGtT5B89BEQ7",
  },
  whatsapp: {
    /** Número visible para el paciente. */
    display: "+57 324 1000398",
    /** Enlace directo de WhatsApp (formato wa.me, sin espacios ni +). */
    url: "https://wa.me/573241000398",
  },
} as const;
