import { useEffect, useState } from "react";

/**
 * `true` quando as webfonts terminaram de carregar.
 *
 * A entrada letra a letra do hero depende disso: com `display=swap`, o texto
 * aparece primeiro na fonte de sistema e é retrocomposto quando a Space
 * Grotesk chega. Cada caractere vive dentro de uma máscara `overflow:hidden`
 * do seu tamanho, então a troca de métrica no meio da animação pisca. Segurar
 * a animação até a fonte estar pronta resolve na origem.
 *
 * O timeout existe para o caso de a fonte falhar: melhor animar com a fonte de
 * sistema do que deixar o nome invisível.
 */
export function useFontsReady(timeout = 1600) {
  // A ausência da Font Loading API já é resolvida no estado inicial: assim o
  // efeito nunca precisa chamar setState direto no corpo.
  const [ready, setReady] = useState(() => !document.fonts || document.fonts.status === "loaded");

  useEffect(() => {
    if (ready) return;

    let cancelled = false;
    const done = () => {
      if (!cancelled) setReady(true);
    };

    document.fonts.ready.then(done).catch(done);
    const fallback = setTimeout(done, timeout);

    return () => {
      cancelled = true;
      clearTimeout(fallback);
    };
  }, [ready, timeout]);

  return ready;
}
