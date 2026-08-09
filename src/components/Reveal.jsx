import { motion, useReducedMotion } from "framer-motion";

/**
 * Revelação ao entrar na viewport (preset "Scroll Reveal · Standard").
 * Deslocamento curto para ler como fade, não como slide; `once` evita
 * re-disparo a cada mudança de direção do scroll.
 */
export function Reveal({
  children,
  delay = 0,
  y = 22,
  duration = 0.55,
  className,
  as: Tag = motion.div,
  ...rest
}) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Tag>
  );
}

/**
 * Container de stagger. A skill recomenda no máximo ~8 filhos animados e
 * intervalo curto entre eles, senão os últimos itens parecem atrasados.
 */
export function RevealGroup({ children, className, stagger = 0.07, delay = 0, ...rest }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -10% 0px" }}
      variants={{
        hidden: {},
        shown: { transition: { staggerChildren: stagger, delayChildren: delay } },
      }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

const revealItem = {
  hidden: { opacity: 0, y: 20 },
  shown: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
};

export function RevealItem({ children, className, ...rest }) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div className={className} variants={revealItem} {...rest}>
      {children}
    </motion.div>
  );
}
