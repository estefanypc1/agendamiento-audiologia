import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Genera un servidor autónomo en .next/standalone — necesario para
  // el despliegue con Docker (Dokploy, VPS). Vercel lo ignora sin problema.
  output: "standalone",

  // Fija la raíz del proyecto: evita que Next.js se confunda con
  // lockfiles de carpetas superiores (ej. otros proyectos en Documentos).
  outputFileTracingRoot: __dirname,

  /**
   * Cuando se conecte la API real, agregar aquí la configuración
   * de imágenes remotas si las fotos de los doctores vienen de la nube:
   *
   * images: {
   *   remotePatterns: [{ protocol: "https", hostname: "cdn.tu-nube.com" }],
   * },
   */
};

export default nextConfig;
