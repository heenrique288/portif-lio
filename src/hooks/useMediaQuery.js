import { useCallback, useSyncExternalStore } from "react";

/**
 * Assina uma media query como fonte externa de estado — é para isso que serve
 * useSyncExternalStore, e evita o render em cascata de sincronizar com efeito.
 */
export function useMediaQuery(query) {
  const subscribe = useCallback(
    (onStoreChange) => {
      const mql = window.matchMedia(query);
      mql.addEventListener("change", onStoreChange);
      return () => mql.removeEventListener("change", onStoreChange);
    },
    [query],
  );

  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query]);

  // Sem DOM, assume o layout mobile-first
  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

/** Ponteiro preciso (mouse/trackpad) — habilita cursor customizado e hover. */
export function useFinePointer() {
  return useMediaQuery("(hover: hover) and (pointer: fine)");
}
