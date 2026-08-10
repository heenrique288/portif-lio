import { useEffect, useRef } from "react";

/**
 * Publica a posição do ponteiro no próprio nó como `--mx`/`--my`, com `--lit`
 * servindo de interruptor para o CSS acender e apagar o realce.
 *
 * As variáveis são escritas direto no DOM e os listeners ficam no efeito: um
 * `setState` por pointermove custaria um render por quadro só para mover um
 * gradiente, e devolver os handlers junto do ref faria o componente ler um
 * valor de ref durante o render.
 *
 * @returns {import("react").RefObject<HTMLElement>} ref para o elemento realçado
 */
export function useSpotlight() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onMove = (event) => {
      const rect = el.getBoundingClientRect();
      el.style.setProperty("--mx", `${((event.clientX - rect.left) / rect.width) * 100}%`);
      el.style.setProperty("--my", `${((event.clientY - rect.top) / rect.height) * 100}%`);
      el.style.setProperty("--lit", "1");
    };

    const onLeave = () => el.style.setProperty("--lit", "0");

    el.addEventListener("pointermove", onMove, { passive: true });
    el.addEventListener("pointerleave", onLeave);

    return () => {
      el.removeEventListener("pointermove", onMove);
      el.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return ref;
}
