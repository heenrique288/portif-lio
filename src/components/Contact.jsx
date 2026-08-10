import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { RiseText } from "./fx";
import { Reveal } from "./Reveal";
import { contact } from "../data/contact";
import "./Contact.css";

/** Atração magnética — reservada a um único elemento focal por tela. */
function Magnetic({ children, strength = 0.32, className }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.5 });

  if (reduced) return <div className={className}>{children}</div>;

  const onMove = (event) => {
    const rect = ref.current.getBoundingClientRect();
    // A força é limitada para o elemento nunca sair da própria área de clique
    x.set((event.clientX - rect.left - rect.width / 2) * strength);
    y.set((event.clientY - rect.top - rect.height / 2) * strength);
  };

  const reset = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ x: sx, y: sy }}
      onPointerMove={onMove}
      onPointerLeave={reset}
    >
      {children}
    </motion.div>
  );
}

export function Contact() {
  const reduced = useReducedMotion();

  return (
    <section className="section contact grain section--split" id="contato">
      <div className="contact__aurora" aria-hidden="true" />

      <div className="shell contact__inner">
        <Reveal>
          <p className="contact__status">
            <span className="contact__status-dot" aria-hidden="true" />
            Disponível para estágio e freelance
          </p>
        </Reveal>

        <h2 className="contact__title">
          <RiseText as="span" text="Vamos construir" className="contact__line" />
          <span className="contact__line contact__line--marked">
            <RiseText as="span" text="alguma coisa?" className="contact__line-inner" delay={0.18} />
            {/* Rabisco desenhado à mão, traçado de uma ponta à outra */}
            <svg className="contact__scribble" viewBox="0 0 320 26" aria-hidden="true" focusable="false">
              <motion.path
                d="M4 17C56 6 108 4 158 9c24 2 44 7 66 9 24 2 52-1 88-11"
                initial={reduced ? undefined : { pathLength: 0, opacity: 0 }}
                whileInView={reduced ? undefined : { pathLength: 1, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.3, delay: 0.75, ease: [0.16, 1, 0.3, 1] }}
              />
            </svg>
          </span>
        </h2>

        <Reveal delay={0.12}>
          <p className="lead contact__lead">
            Estou aberto a estágios, projetos freelance e colaborações — especialmente as que
            envolvem web, dados e a realidade da Amazônia.
          </p>
        </Reveal>

        <Reveal delay={0.2} className="contact__cta-wrap">
          <Magnetic className="contact__magnet">
            <a className="contact__cta" href={`mailto:${contact.email}`} data-cursor="Enviar">
              <span className="contact__cta-text">{contact.email}</span>
              <span className="contact__cta-icon" aria-hidden="true">
                <svg viewBox="0 0 24 24">
                  <path d="M4 6h16v12H4z" />
                  <path d="M4 7l8 6 8-6" />
                </svg>
              </span>
            </a>
          </Magnetic>
        </Reveal>

        <motion.ul
          className="contact__links"
          initial={reduced ? undefined : "hidden"}
          whileInView={reduced ? undefined : "shown"}
          viewport={{ once: true }}
          variants={{ hidden: {}, shown: { transition: { staggerChildren: 0.09, delayChildren: 0.3 } } }}
        >
          {contact.links.map((link) => (
            <motion.li
              key={link.label}
              variants={{
                hidden: { opacity: 0, y: 18, rotate: -2 },
                shown: {
                  opacity: 1,
                  y: 0,
                  rotate: 0,
                  transition: { type: "spring", stiffness: 300, damping: 22 },
                },
              }}
            >
              <a href={link.href} target="_blank" rel="noopener noreferrer">
                <span>{link.label}</span>
                <em>{link.handle}</em>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
                <span className="sr-only">(abre em nova aba)</span>
              </a>
            </motion.li>
          ))}
        </motion.ul>
      </div>

      <footer className="footer">
        <div className="shell footer__inner">
          <p className="footer__id">
            <strong>Henrique José Ferreira dos Santos</strong>
            <span>{contact.location}</span>
          </p>
          <p className="footer__note">
            Feito com React, Framer Motion e Lenis · {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </section>
  );
}
