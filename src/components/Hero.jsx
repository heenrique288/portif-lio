import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import "./Hero.css";

const NAME = "Henrique José";

/** Divide o texto em caracteres animáveis mantendo a leitura por leitor de tela. */
function SplitHeading({ text, className }) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  if (reduced) return <h1 className={className}>{text}</h1>;

  let index = 0;

  return (
    <h1 className={className} aria-label={text}>
      {words.map((word, wi) => (
        <span className="split__word" key={`${word}-${wi}`} aria-hidden="true">
          {Array.from(word).map((char) => {
            const delay = 0.25 + index * 0.035;
            index += 1;
            return (
              <span className="split__char" key={`${char}-${index}`}>
                <motion.span
                  className="split__inner"
                  initial={{ y: "108%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 0.85, delay, ease: [0.16, 1, 0.3, 1] }}
                >
                  {char}
                </motion.span>
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}

export function Hero() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Parallax de 3 camadas: fundo mais lento que o conteúdo (preset "Parallax · Standard")
  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "22%"]);
  const midY = useTransform(scrollYProgress, [0, 1], ["0%", "42%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "62%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // Deriva suave conforme o ponteiro atravessa a tela
  const px = useMotionValue(0);
  const py = useMotionValue(0);
  const driftX = useSpring(px, { stiffness: 60, damping: 22, mass: 0.7 });
  const driftY = useSpring(py, { stiffness: 60, damping: 22, mass: 0.7 });

  useEffect(() => {
    if (reduced) return;
    const onMove = (event) => {
      const nx = event.clientX / window.innerWidth - 0.5;
      const ny = event.clientY / window.innerHeight - 0.5;
      px.set(nx * 44);
      py.set(ny * 30);
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [px, py, reduced]);

  return (
    <section className="hero grain" id="inicio" ref={ref}>
      <div className="hero__bg" aria-hidden="true">
        <motion.div className="hero__aurora hero__aurora--1" style={reduced ? undefined : { y: bgY, x: driftX }} />
        <motion.div className="hero__aurora hero__aurora--2" style={reduced ? undefined : { y: midY, x: driftY }} />
        <motion.div className="hero__aurora hero__aurora--3" style={reduced ? undefined : { y: bgY }} />
        <div className="hero__grid" />
      </div>

      <motion.div
        className="hero__content shell"
        style={reduced ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <motion.p
          className="hero__eyebrow"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
        >
          <span className="hero__pin" aria-hidden="true" />
          Porto Velho · Rondônia
        </motion.p>

        <SplitHeading text={NAME} className="hero__name" />

        <motion.p
          className="hero__role"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.75, ease: [0.22, 1, 0.36, 1] }}
        >
          Desenvolvedor e estudante de <strong>Análise e Desenvolvimento de Sistemas</strong> no
          IFRO&nbsp;Campus&nbsp;Porto&nbsp;Velho&nbsp;Calama. Construo sistemas web — e antes disso
          construí três títulos estaduais dentro de uma quadra.
        </motion.p>

        <motion.ul
          className="hero__facts"
          initial="hidden"
          animate="shown"
          variants={{ hidden: {}, shown: { transition: { delayChildren: 0.95, staggerChildren: 0.08 } } }}
        >
          {[
            { k: "Hoje", v: "Estagiário no TJRO" },
            { k: "Vôlei", v: "Tricampeão do JIFRO" },
            { k: "2026", v: "Registro de software no INPI" },
          ].map((fact) => (
            <motion.li
              key={fact.k}
              variants={{
                hidden: { opacity: 0, y: 14 },
                shown: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
              }}
            >
              <span>{fact.k}</span>
              {fact.v}
            </motion.li>
          ))}
        </motion.ul>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
        >
          <a className="btn btn--primary" href="#trajetoria" data-cursor="Rolar">
            Ver a trajetória
          </a>
          <a className="btn btn--ghost" href="#projetos">
            Projetos
          </a>
        </motion.div>
      </motion.div>

      <motion.a
        href="#sobre"
        className="hero__scroll"
        aria-label="Ir para a próxima seção"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 1.5 }}
        style={reduced ? undefined : { opacity: contentOpacity }}
      >
        <span className="hero__scroll-track" aria-hidden="true">
          <motion.span
            className="hero__scroll-thumb"
            animate={reduced ? undefined : { y: [0, 16, 0] }}
            transition={{ duration: 1.9, repeat: Infinity, ease: "easeInOut" }}
          />
        </span>
        <span className="hero__scroll-label">Role</span>
      </motion.a>
    </section>
  );
}
