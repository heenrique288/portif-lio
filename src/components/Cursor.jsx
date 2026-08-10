import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useFinePointer } from "../hooks/useMediaQuery";
import "./Cursor.css";

/**
 * Cursor customizado em forma de mira de enquadramento: um ponto que acompanha
 * o ponteiro de perto e quatro cantos que chegam com atraso elástico e se
 * afastam sobre elementos interativos. Elementos com `data-cursor="texto"`
 * trocam a mira por uma etiqueta.
 *
 * Só é montado em ponteiros precisos e com movimento permitido — em toque o
 * cursor nativo do sistema segue intacto.
 */
export function Cursor() {
  const fine = useFinePointer();
  const reduced = useReducedMotion();

  if (!fine || reduced) return null;
  return <CursorLayer />;
}

function CursorLayer() {
  const x = useMotionValue(-200);
  const y = useMotionValue(-200);

  // O ponto é quase imediato; a mira arrasta — a diferença cria a sensação de peso.
  const dotX = useSpring(x, { stiffness: 1400, damping: 70, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 1400, damping: 70, mass: 0.2 });
  const frameX = useSpring(x, { stiffness: 280, damping: 26, mass: 0.5 });
  const frameY = useSpring(y, { stiffness: 280, damping: 26, mass: 0.5 });

  const [label, setLabel] = useState(null);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);
  const [pressed, setPressed] = useState(false);

  useEffect(() => {
    const onMove = (event) => {
      x.set(event.clientX);
      y.set(event.clientY);
      if (!visible) setVisible(true);
    };

    const onOver = (event) => {
      const target = event.target.closest?.(
        "a, button, [data-cursor], input, textarea, select",
      );
      if (!target) {
        setActive(false);
        setLabel(null);
        return;
      }
      setActive(true);
      setLabel(target.getAttribute("data-cursor") || null);
    };

    const onLeave = () => setVisible(false);
    const onEnter = () => setVisible(true);
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    document.addEventListener("pointerenter", onEnter);
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });

    return () => {
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.removeEventListener("pointerleave", onLeave);
      document.removeEventListener("pointerenter", onEnter);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
    };
  }, [x, y, visible]);

  useEffect(() => {
    document.documentElement.classList.add("has-custom-cursor");
    return () => document.documentElement.classList.remove("has-custom-cursor");
  }, []);

  const framed = visible && !label;

  return (
    <div className="cursor" aria-hidden="true">
      <motion.div
        className="cursor__dot"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible && !label ? 1 : 0,
          scale: pressed ? 0.5 : active ? 0.45 : 1,
        }}
        transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        className={`cursor__frame${active ? " is-active" : ""}`}
        style={{ x: frameX, y: frameY }}
        animate={{
          opacity: framed ? 1 : 0,
          // Os cantos se afastam sobre o que é clicável e recuam no clique
          scale: pressed ? 0.82 : active ? 1.55 : 1,
          rotate: active ? 45 : 0,
        }}
        transition={{ type: "spring", stiffness: 320, damping: 24, mass: 0.5 }}
      >
        <i />
        <i />
        <i />
        <i />
      </motion.div>

      <AnimatePresence>
        {label ? (
          <motion.div
            className="cursor__tag"
            style={{ x: frameX, y: frameY }}
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: pressed ? 0.94 : 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
            transition={{ type: "spring", stiffness: 420, damping: 28, mass: 0.5 }}
          >
            <span className="cursor__tag-dot" />
            {label}
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
