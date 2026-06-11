"use client";

import { useState } from "react";
import type { Patient } from "@/types";
import { validatePatient, type PatientErrors } from "@/lib/validators";
import { Button } from "@/components/ui/Button";
import { InputField } from "@/components/ui/Input";

interface PatientFormStepProps {
  initialValues: Patient | null;
  onSubmit: (patient: Patient) => void;
}

const EMPTY: Patient = { fullName: "", document: "", phone: "", email: "" };

/** Paso 1: captura y validación de los datos de contacto del paciente. */
export function PatientFormStep({ initialValues, onSubmit }: PatientFormStepProps) {
  const [values, setValues] = useState<Patient>(initialValues ?? EMPTY);
  const [errors, setErrors] = useState<PatientErrors>({});

  const handleChange = (field: keyof Patient) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setValues((prev) => ({ ...prev, [field]: e.target.value }));
    // Limpia el error del campo mientras el usuario corrige.
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validatePatient(values);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }
    onSubmit({
      fullName: values.fullName.trim(),
      document: values.document.trim(),
      phone: values.phone.trim(),
      email: values.email.trim(),
    });
  };

  return (
    <section aria-labelledby="patient-title">
      <h2 id="patient-title" className="mb-2 text-2xl font-bold text-slate-900">
        Cuéntanos quién eres
      </h2>
      <p className="mb-6 text-base text-slate-600">
        Usaremos estos datos para confirmar tu cita y enviarte recordatorios.
      </p>

      <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
        <InputField
          id="fullName"
          label="Nombre completo"
          placeholder="Ej. María Pérez Gómez"
          autoComplete="name"
          value={values.fullName}
          onChange={handleChange("fullName")}
          error={errors.fullName}
        />
        <InputField
          id="document"
          label="Documento de identidad"
          placeholder="Ej. 1023456789"
          inputMode="numeric"
          autoComplete="off"
          value={values.document}
          onChange={handleChange("document")}
          error={errors.document}
        />
        <InputField
          id="phone"
          label="Celular"
          type="tel"
          placeholder="Ej. 3001234567"
          inputMode="tel"
          autoComplete="tel"
          value={values.phone}
          onChange={handleChange("phone")}
          error={errors.phone}
        />
        <InputField
          id="email"
          label="Correo electrónico"
          type="email"
          placeholder="Ej. maria@correo.com"
          autoComplete="email"
          value={values.email}
          onChange={handleChange("email")}
          error={errors.email}
        />

        <Button type="submit" className="mt-2 w-full sm:w-auto sm:self-end">
          Continuar →
        </Button>
      </form>
    </section>
  );
}
