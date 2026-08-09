import { useRef } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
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
  return (
    <section className="section contact grain" id="contato">
      <div className="contact__aurora" aria-hidden="true" />

      <div className="shell contact__inner">
        <Reveal>
          <p className="eyebrow">Contato</p>
          <h2 className="contact__title">
            Vamos construir
            <br />
            alguma coisa?
          </h2>
        </Reveal>

        <Reveal delay={0.1}>
          <p className="lead contact__lead">
            Estou aberto a estágios, projetos freelance e colaborações — especialmente as que
            envolvem web, dados e a realidade da Amazônia.
          </p>
        </Reveal>

        <Reveal delay={0.16} className="contact__cta-wrap">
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

        <Reveal delay={0.22}>
          <ul className="contact__links">
            {contact.links.map((link) => (
              <li key={link.label}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  <span>{link.label}</span>
                  <em>{link.handle}</em>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                </a>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>

      <footer className="footer">
        <div className="shell footer__inner">
          <p>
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
