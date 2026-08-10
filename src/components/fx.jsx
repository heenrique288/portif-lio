import { useEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import "./fx.css";

/* ==========================================================================
   Primitivas de movimento
   Cada seção usa uma delas como assinatura própria — a ideia é que nenhuma
   parte do site entre em cena do mesmo jeito que a anterior.
   ========================================================================== */

const EASE = [0.22, 1, 0.36, 1];
const EASE_LONG = [0.16, 1, 0.3, 1];

/* --------------------------------------------------------------------------
   1. Ponteiro: inclinação em perspectiva
   (o holofote sem inclinação vive em hooks/useSpotlight)
   -------------------------------------------------------------------------- */

const TILT_SPRING = { stiffness: 140, damping: 18, mass: 0.6 };

/**
 * Perspectiva reativa ao ponteiro. `max` é o ângulo máximo em graus — acima de
 * ~8° a deformação do texto começa a aparecer.
 */
export function Tilt({ children, className, max = 7, ...rest }) {
  const reduced = useReducedMotion();
  const ref = useRef(null);

  const rxRaw = useMotionValue(0);
  const ryRaw = useMotionValue(0);
  const rotateX = useSpring(rxRaw, TILT_SPRING);
  const rotateY = useSpring(ryRaw, TILT_SPRING);

  const onPointerMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    el.style.setProperty("--mx", `${px * 100}%`);
    el.style.setProperty("--my", `${py * 100}%`);
    el.style.setProperty("--lit", "1");
    ryRaw.set((px - 0.5) * max * 2);
    rxRaw.set((0.5 - py) * max * 2);
  };

  const onPointerLeave = () => {
    ref.current?.style.setProperty("--lit", "0");
    rxRaw.set(0);
    ryRaw.set(0);
  };

  if (reduced) {
    return (
      <div className={className} {...rest}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      ref={ref}
      className={className}
      style={{ rotateX, rotateY, transformPerspective: 1400 }}
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* --------------------------------------------------------------------------
   2. Odômetro — números que rolam como um contador mecânico
   -------------------------------------------------------------------------- */

/**
 * Cada dígito é uma fita de 0–9 repetida duas vezes: a fita para no segundo
 * ciclo, então o número dá uma volta inteira antes de assentar.
 */
export function Odometer({ value, className }) {
  const reduced = useReducedMotion();
  const text = String(value);

  if (reduced) return <span className={className}>{text}</span>;

  let digitOrder = 0;

  return (
    <span className={className} aria-label={text}>
      {Array.from(text).map((char, i) => {
        if (!/\d/.test(char)) {
          return (
            <span className="odo__fixed" key={i} aria-hidden="true">
              {char}
            </span>
          );
        }

        const digit = Number(char);
        const delay = digitOrder * 0.09;
        digitOrder += 1;

        return (
          <span className="odo__reel" key={i} aria-hidden="true">
            <motion.span
              className="odo__strip"
              initial={{ y: "0%" }}
              whileInView={{ y: `${(-(10 + digit) / 20) * 100}%` }}
              viewport={{ once: true, margin: "0px 0px -18% 0px" }}
              transition={{ duration: 1.25, delay, ease: EASE_LONG }}
            >
              {Array.from({ length: 20 }, (_, n) => (
                <span key={n}>{n % 10}</span>
              ))}
            </motion.span>
          </span>
        );
      })}
    </span>
  );
}

/* --------------------------------------------------------------------------
   3. Scramble — glifos que se assentam no texto real
   -------------------------------------------------------------------------- */

const GLYPHS = "0123456789ABCDEFGHJKMNPQRSTUVWXYZ#/§";

/**
 * Feito para códigos e números de processo: o texto chega embaralhado e vai
 * travando caractere a caractere, da esquerda para a direita.
 */
export function Scramble({ text, className, tick = 30, framesPerChar = 2, startDelay = 200 }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const inView = useInView(ref, { once: true, margin: "0px 0px -15% 0px" });
  const [output, setOutput] = useState(text);

  useEffect(() => {
    if (!inView || reduced) return;

    const chars = Array.from(text);
    let frame = 0;
    let timer;

    const step = () => {
      const settled = Math.floor(frame / framesPerChar);
      setOutput(
        chars
          .map((char, i) => {
            if (char === " " || char === "-" || char === "·") return char;
            if (i < settled) return char;
            return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          })
          .join(""),
      );
      frame += 1;
      if (settled <= chars.length) timer = setTimeout(step, tick);
    };

    timer = setTimeout(step, startDelay);
    return () => clearTimeout(timer);
  }, [inView, reduced, text, tick, framesPerChar, startDelay]);

  return (
    <span className={className} ref={ref}>
      <span aria-hidden="true">{output}</span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

/* --------------------------------------------------------------------------
   4. RiseText — palavras subindo por trás de uma máscara
   -------------------------------------------------------------------------- */

/**
 * Cada palavra sobe dentro de um recorte próprio. O `padding-bottom` na máscara
 * existe para não decepar as descidas de "g", "j" e "y".
 */
export function RiseText({ text, className, as: Tag = "h2", delay = 0, stagger = 0.055 }) {
  const reduced = useReducedMotion();

  if (reduced) return <Tag className={className}>{text}</Tag>;

  const MotionTag = motion[Tag] ?? motion.h2;
  const words = text.split(" ");

  return (
    <MotionTag
      className={className}
      aria-label={text}
      initial="hidden"
      whileInView="shown"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      variants={{ hidden: {}, shown: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
    >
      {/* `aria-label` só é respeitado em elementos com papel próprio (h2, h3…);
          num <span> genérico ele é ignorado, daí o texto real escondido. */}
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <span className="rise__mask" key={`${word}-${i}`} aria-hidden="true">
          <motion.span
            className="rise__word"
            variants={{
              hidden: { y: "112%", rotate: 3 },
              shown: { y: "0%", rotate: 0, transition: { duration: 0.9, ease: EASE_LONG } },
            }}
          >
            {word}
          </motion.span>
        </span>
      ))}
    </MotionTag>
  );
}

/* --------------------------------------------------------------------------
   5. ScrollProse — o texto acende palavra a palavra conforme se lê
   -------------------------------------------------------------------------- */

/** `**assim**` marca ênfase; o parser acompanha o par de delimitadores. */
function parseProse(paragraphs) {
  let index = 0;

  const blocks = paragraphs.map((paragraph) => {
    let strong = false;
    const words = [];

    for (const raw of paragraph.split(/\s+/)) {
      let text = raw;
      if (text.startsWith("**")) {
        text = text.slice(2);
        strong = true;
      }
      // O fechamento pode vir grudado na pontuação ("Santos**,"), então vale
      // procurar o delimitador em qualquer posição, não só no fim.
      const closes = text.includes("**");
      text = text.replace(/\*\*/g, "");

      words.push({ text, strong, index: index++ });
      if (closes) strong = false;
    }

    return words;
  });

  return { blocks, total: index };
}

function ProseWord({ word, total, progress }) {
  // A janela de cada palavra é curta e sobreposta: a "cabeça de leitura" tem
  // uns poucos termos de largura em vez de acender tudo de uma vez.
  const start = (word.index / total) * 0.85;
  const end = start + 0.14;
  const opacity = useTransform(progress, [start, end], [0.14, 1]);

  return (
    <motion.span className={`prose__w${word.strong ? " is-strong" : ""}`} style={{ opacity }}>
      {word.text}{" "}
    </motion.span>
  );
}

export function ScrollProse({ paragraphs, className }) {
  const ref = useRef(null);
  const reduced = useReducedMotion();
  const { blocks, total } = useMemo(() => parseProse(paragraphs), [paragraphs]);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.9", "end 0.55"],
  });

  if (reduced) {
    return (
      <div className={className}>
        {blocks.map((words, i) => (
          <p key={i}>
            {words.map((word) => (word.strong ? <strong key={word.index}>{word.text} </strong> : `${word.text} `))}
          </p>
        ))}
      </div>
    );
  }

  return (
    <div className={className} ref={ref}>
      {blocks.map((words, i) => (
        <p key={i}>
          {words.map((word) => (
            <ProseWord key={word.index} word={word} total={total} progress={scrollYProgress} />
          ))}
        </p>
      ))}
    </div>
  );
}

/* --------------------------------------------------------------------------
   6. WipeIn — entrada por recorte lateral, com um fio de luz na frente
   -------------------------------------------------------------------------- */

export function WipeIn({ children, className, delay = 0, from = "left", as = "div", ...rest }) {
  const reduced = useReducedMotion();
  const Tag = as;

  if (reduced) {
    return (
      <Tag className={className} {...rest}>
        {children}
      </Tag>
    );
  }

  const MotionTag = motion[as] ?? motion.div;
  const hidden = from === "left" ? "inset(0 100% 0 0)" : "inset(0 0 0 100%)";

  return (
    <MotionTag
      className={className}
      initial={{ clipPath: hidden, opacity: 0.4 }}
      whileInView={{ clipPath: "inset(0 0% 0 0)", opacity: 1 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.95, delay, ease: EASE_LONG }}
      {...rest}
    >
      {children}
    </MotionTag>
  );
}

/* --------------------------------------------------------------------------
   7. Cabeçalho de seção
   -------------------------------------------------------------------------- */

export function SectionHead({ index, eyebrow, title, lead, className }) {
  const reduced = useReducedMotion();

  return (
    <header className={`sec-head${className ? ` ${className}` : ""}`}>
      <div className="sec-head__top">
        <span className="sec-head__index">{index}</span>
        <span className="sec-head__eyebrow">{eyebrow}</span>
        <motion.span
          className="sec-head__rule"
          aria-hidden="true"
          initial={reduced ? undefined : { scaleX: 0 }}
          whileInView={reduced ? undefined : { scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.1, ease: EASE }}
        />
      </div>

      <RiseText text={title} className="sec-head__title" />

      {lead ? (
        <motion.p
          className="lead sec-head__lead"
          initial={reduced ? undefined : { opacity: 0, y: 16 }}
          whileInView={reduced ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.18, ease: EASE }}
        >
          {lead}
        </motion.p>
      ) : null}
    </header>
  );
}
