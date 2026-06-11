"use client";

import { useState } from "react";
import type { ServiceType } from "@/types";
import { getServiceTypes } from "@/services/service-types.service";
import { useAsyncData } from "@/hooks/useAsyncData";
import { SkeletonCards } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/ErrorState";

interface ServiceTypeStepProps {
  selectedId: string | null;
  onSelect: (serviceType: ServiceType) => void;
}

/**
 * Paso 2: tipo de atención.
 * La consulta de primera vez (GRATIS) es la opción principal destacada;
 * los demás servicios quedan disponibles bajo "¿Necesitas otro servicio?".
 */
export function ServiceTypeStep({ selectedId, onSelect }: ServiceTypeStepProps) {
  const { data: serviceTypes, loading, error, retry } = useAsyncData(getServiceTypes, []);
  const [showOthers, setShowOthers] = useState(false);

  const featured = (serviceTypes ?? []).filter((s) => s.featured);
  const others = (serviceTypes ?? []).filter((s) => !s.featured);

  return (
    <section aria-labelledby="service-title">
      <h2 id="service-title" className="mb-2 text-2xl font-bold text-slate-900">
        ¿Qué atención necesitas?
      </h2>
      <p className="mb-6 text-base text-slate-600">
        Tu primera consulta de valoración es <strong>totalmente gratis</strong>.
      </p>

      {loading && <SkeletonCards count={2} />}
      {error && <ErrorState message={error} onRetry={retry} />}

      {serviceTypes && (
        <>
          {/* Opción principal: consulta de primera vez gratis */}
          <ul className="flex flex-col gap-4">
            {featured.map((service) => {
              const isSelected = service.id === selectedId;
              return (
                <li key={service.id}>
                  <button
                    type="button"
                    onClick={() => onSelect(service)}
                    aria-pressed={isSelected}
                    className={`relative flex w-full items-start gap-4 rounded-2xl border-2 bg-brand-50/60 p-6 text-left transition-all hover:border-brand-400 hover:shadow-md ${
                      isSelected ? "border-brand-500 ring-2 ring-brand-100" : "border-brand-200"
                    }`}
                  >
                    <span className="absolute -top-3 right-4 rounded-full bg-green-600 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white shadow-sm">
                      {service.priceLabel}
                    </span>
                    <span aria-hidden="true" className="text-4xl">
                      {service.icon}
                    </span>
                    <span>
                      <span className="block text-xl font-bold text-slate-900">
                        {service.name}
                      </span>
                      <span className="mt-1 block text-base leading-relaxed text-slate-600">
                        {service.description}
                      </span>
                      {service.includes && (
                        <span className="mt-3 block space-y-1.5">
                          {service.includes.map((item) => (
                            <span
                              key={item}
                              className="flex items-start gap-2 text-base text-slate-700"
                            >
                              <span aria-hidden="true" className="mt-0.5 font-bold text-green-600">
                                ✓
                              </span>
                              {item}
                            </span>
                          ))}
                        </span>
                      )}
                      <span className="mt-4 inline-block rounded-xl bg-brand-500 px-5 py-2.5 text-base font-bold text-white">
                        Agendar consulta gratis →
                      </span>
                    </span>
                  </button>
                </li>
              );
            })}
          </ul>

          {/* Otros servicios, plegados para no competir con la opción principal */}
          {others.length > 0 && (
            <div className="mt-6">
              <button
                type="button"
                onClick={() => setShowOthers((v) => !v)}
                aria-expanded={showOthers}
                className="inline-flex min-h-11 items-center gap-2 rounded-lg px-2 text-base font-semibold text-brand-700 transition-colors hover:bg-brand-50"
              >
                <span aria-hidden="true">{showOthers ? "▾" : "▸"}</span>
                ¿Necesitas otro servicio?
              </button>

              {showOthers && (
                <ul className="mt-4 grid gap-4 sm:grid-cols-2">
                  {others.map((service) => {
                    const isSelected = service.id === selectedId;
                    return (
                      <li key={service.id}>
                        <button
                          type="button"
                          onClick={() => onSelect(service)}
                          aria-pressed={isSelected}
                          className={`flex h-full w-full items-start gap-3 rounded-2xl border-2 bg-white p-5 text-left transition-all hover:border-brand-400 hover:shadow-md ${
                            isSelected
                              ? "border-brand-500 ring-2 ring-brand-100"
                              : "border-slate-200"
                          }`}
                        >
                          <span aria-hidden="true" className="text-2xl">
                            {service.icon}
                          </span>
                          <span>
                            <span className="block text-base font-bold text-slate-900">
                              {service.name}
                            </span>
                            <span className="mt-0.5 block text-sm leading-relaxed text-slate-600">
                              {service.description}
                            </span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          )}
        </>
      )}
    </section>
  );
}
