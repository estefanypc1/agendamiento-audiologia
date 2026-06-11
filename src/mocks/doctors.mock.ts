import type { Doctor } from "@/types";

/**
 * Equipo de profesionales simulado. Serán reemplazados por la API real.
 * El paciente no elige profesional: el centro asigna uno automáticamente
 * según la disponibilidad (el mock lo simula de forma determinística).
 */
export const DOCTORS_MOCK: Doctor[] = [
  {
    id: "doc-1",
    fullName: "Dra. Laura Méndez",
    title: "Audióloga clínica",
    photoUrl: "https://i.pravatar.cc/160?img=47",
    yearsOfExperience: 12,
  },
  {
    id: "doc-2",
    fullName: "Dr. Carlos Restrepo",
    title: "Audiólogo, especialista en audífonos",
    photoUrl: "https://i.pravatar.cc/160?img=12",
    yearsOfExperience: 8,
  },
  {
    id: "doc-3",
    fullName: "Dra. Sofía Hernández",
    title: "Fonoaudióloga, terapia del lenguaje",
    photoUrl: "https://i.pravatar.cc/160?img=44",
    yearsOfExperience: 9,
  },
  {
    id: "doc-4",
    fullName: "Dr. Andrés Pardo",
    title: "Otorrinolaringólogo",
    photoUrl: "https://i.pravatar.cc/160?img=59",
    yearsOfExperience: 15,
  },
];
