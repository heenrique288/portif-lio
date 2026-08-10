import { motion, useReducedMotion } from "framer-motion";
import { brandOf } from "../data/tech";
import "./TechList.css";

/**
 * Tecnologias com marca viram ladrilho com a logo; o rótulo aparece embaixo no
 * hover e continua no DOM para leitores de tela. Itens sem logo (práticas,
 * metodologias) seguem como pílula de texto — inventar um ícone para eles só
 * geraria ruído.
 */
export function TechList({ items, className = "", size = "md", animate = true }) {
  const reduced = useReducedMotion();
  const shouldAnimate = animate && !reduced;

  const Wrapper = shouldAnimate ? motion.ul : "ul";
  const Item = shouldAnimate ? motion.li : "li";

  const wrapperProps = shouldAnimate
    ? {
        initial: "hidden",
        whileInView: "shown",
        viewport: { once: true, margin: "0px 0px -10% 0px" },
        variants: { hidden: {}, shown: { transition: { staggerChildren: 0.045 } } },
      }
    : {};

  const itemProps = shouldAnimate
    ? {
        variants: {
          hidden: { opacity: 0, y: 12, scale: 0.85 },
          shown: {
            opacity: 1,
            y: 0,
            scale: 1,
            transition: { type: "spring", stiffness: 380, damping: 20 },
          },
        },
      }
    : {};

  return (
    <Wrapper className={`tech tech--${size} ${className}`.trim()} {...wrapperProps}>
      {items.map((label) => {
        const brand = brandOf(label);

        return (
          <Item key={label} className={brand ? "tech__tile" : "tech__pill"} {...itemProps}>
            {brand ? (
              <>
                <span className="tech__mark" style={{ "--brand": brand.hex }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                    <path d={brand.path} />
                  </svg>
                </span>
                <span className="tech__name">{label}</span>
              </>
            ) : (
              label
            )}
          </Item>
        );
      })}
    </Wrapper>
  );
}
