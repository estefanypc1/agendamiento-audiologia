import type { ServiceType } from "@/types";

/** Qué incluye la consulta de primera vez (gratis). */
export const FREE_CONSULTATION_INCLUDES = [
  "Audiometría de tonos puros y aéreos",
  "Consulta especializada con Audiólogo",
  "Demostración de audífonos Philips de última tecnología",
  "Prueba ACT (audición en ruido)",
];

/**
 * Tipos de atención simulados. Serán reemplazados por la API real.
 * La consulta de primera vez es GRATIS, incluye los 4 servicios del
 * centro y es la opción principal del flujo.
 */
export const SERVICE_TYPES_MOCK: ServiceType[] = [
  {
    id: "consulta-primera-vez",
    name: "Consulta de primera vez",
    description: "Valoración auditiva completa con nuestros especialistas, sin ningún costo.",
    icon: "🦻",
    priceLabel: "Gratis",
    featured: true,
    includes: FREE_CONSULTATION_INCLUDES,
  },
  {
    id: "audiometria",
    name: "Audiometría de tonos puros y aéreos",
    description: "Examen para medir con precisión tu capacidad auditiva.",
    icon: "📋",
    priceLabel: "Según valoración",
    featured: false,
  },
  {
    id: "demostracion-audifonos",
    name: "Demostración de audífonos Philips",
    description: "Conoce y prueba audífonos Philips de última tecnología.",
    icon: "🎧",
    priceLabel: "Según valoración",
    featured: false,
  },
  {
    id: "prueba-act",
    name: "Prueba ACT (audición en ruido)",
    description: "Evalúa cómo escuchas en ambientes con ruido.",
    icon: "🔊",
    priceLabel: "Según valoración",
    featured: false,
  },
  {
    id: "consulta-control",
    name: "Consulta de control",
    description: "Seguimiento si ya eres paciente del centro.",
    icon: "🔄",
    priceLabel: "Según valoración",
    featured: false,
  },
];
