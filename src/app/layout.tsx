import type { Metadata, Viewport } from "next";
import { WhatsAppButton } from "@/components/shared/WhatsAppButton";
import "./globals.css";

export const metadata: Metadata = {
  title: "Centro Audiológico Especializado — Primera consulta gratis",
  description:
    "Agenda en línea tu consulta de valoración auditiva gratuita en menos de 2 minutos. Atención especializada para el cuidado de tu audición.",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es">
      <body className="min-h-screen bg-slate-50 font-sans text-slate-900 antialiased">
        {children}
        <WhatsAppButton />
      </body>
    </html>
  );
}
