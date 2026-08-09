import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring, useReducedMotion } from "framer-motion";
import { useFinePointer } from "../hooks/useMediaQuery";
import "./Cursor.css";

/**
 * Cursor customizado: um ponto que acompanha o mouse de perto e um anel que
 * chega com atraso elástico. Elementos com `data-cursor="texto"` trocam o anel
 * por um rótulo.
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

  // O ponto é quase imediato; o anel arrasta — a diferença cria a sensação de peso.
  const dotX = useSpring(x, { stiffness: 1400, damping: 70, mass: 0.2 });
  const dotY = useSpring(y, { stiffness: 1400, damping: 70, mass: 0.2 });
  const ringX = useSpring(x, { stiffness: 260, damping: 26, mass: 0.55 });
  const ringY = useSpring(y, { stiffness: 260, damping: 26, mass: 0.55 });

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

  return (
    <div className="cursor" aria-hidden="true">
      <motion.div
        className="cursor__dot"
        style={{ x: dotX, y: dotY }}
        animate={{
          opacity: visible ? (label ? 0 : 1) : 0,
          scale: pressed ? 0.6 : 1,
        }}
        transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
      />

      <motion.div
        className={`cursor__ring${label ? " cursor__ring--label" : ""}`}
        style={{ x: ringX, y: ringY }}
        animate={{
          opacity: visible ? 1 : 0,
          scale: pressed ? 0.88 : label ? 1 : active ? 1.7 : 1,
        }}
        transition={{ type: "spring", stiffness: 340, damping: 26, mass: 0.5 }}
      >
        {label ? <span className="cursor__label">{label}</span> : null}
      </motion.div>
    </div>
  );
}
