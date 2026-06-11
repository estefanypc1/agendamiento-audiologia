"use client";

import { useEffect, useState } from "react";

interface AsyncDataState<T> {
  data: T | null;
  loading: boolean;
  error: string | null;
}

/**
 * Hook genérico para consumir servicios asíncronos con estados de
 * carga, error y reintento. Centraliza el patrón "loading / error / data"
 * que usan todos los pasos del agendamiento.
 *
 * @param fetcher función que devuelve la promesa de datos
 * @param deps    dependencias que, al cambiar, vuelven a ejecutar el fetch
 */
export function useAsyncData<T>(fetcher: () => Promise<T>, deps: unknown[]) {
  const [state, setState] = useState<AsyncDataState<T>>({
    data: null,
    loading: true,
    error: null,
  });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setState({ data: null, loading: true, error: null });

    fetcher()
      .then((data) => {
        if (active) setState({ data, loading: false, error: null });
      })
      .catch((err: unknown) => {
        if (active) {
          const message =
            err instanceof Error ? err.message : "Ocurrió un error inesperado.";
          setState({ data: null, loading: false, error: message });
        }
      });

    return () => {
      active = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, attempt]);

  const retry = () => setAttempt((a) => a + 1);

  return { ...state, retry };
}
