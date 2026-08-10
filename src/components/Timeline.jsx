import { useCallback, useLayoutEffect, useMemo, useRef, useState } from "react";
import {
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useLenis } from "lenis/react";
import { eras } from "../data/timeline";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { SectionHead } from "./fx";
import { Lightbox } from "./Lightbox";
import "./Timeline.css";

/* --------------------------------------------------------------------------
   Geometria da onda
   A linha é uma senoide amostrada em passos curtos: dá para calcular o `y` de
   qualquer `x` analiticamente, o que posiciona as fotos exatamente sobre ela.
   -------------------------------------------------------------------------- */

const WAVE_H = 420;
const WAVE_MID = WAVE_H / 2;
const WAVE_AMP = 92;
const WAVE_PERIOD = 820;

const waveY = (x) => WAVE_MID - WAVE_AMP * Math.sin((x / WAVE_PERIOD) * Math.PI * 2);

function buildWavePath(width) {
  if (width <= 0) return "";
  const step = 10;
  let d = `M 0 ${waveY(0).toFixed(2)}`;
  for (let x = step; x < width; x += step) d += ` L ${x} ${waveY(x).toFixed(2)}`;
  d += ` L ${width} ${waveY(width).toFixed(2)}`;
  return d;
}

/* --------------------------------------------------------------------------
   Percurso
   O trajeto é uma serpentina: cada era corre na horizontal até acabar o seu
   trilho e então o palco inteiro desce uma altura de viewport para a era
   seguinte. Em "unidades de percurso", isso vira uma sequência alternada de
   trechos horizontais (de comprimento `distance[i]`) e verticais (de altura
   `viewportH`), e é essa régua única que a rolagem percorre.
   -------------------------------------------------------------------------- */

function buildRoute(distances, viewportH) {
  const starts = [];
  const yIn = [0];
  const yOut = [0];
  let travelled = 0;

  distances.forEach((distance, i) => {
    starts.push(travelled);

    travelled += distance;
    yIn.push(travelled);
    yOut.push(i * viewportH);

    if (i < distances.length - 1) {
      travelled += viewportH;
      yIn.push(travelled);
      yOut.push((i + 1) * viewportH);
    }
  });

  return { starts, yIn, yOut, total: travelled };
}

/** Framer exige entradas estritamente crescentes; eras sem trilho a percorrer
    produzem pontos repetidos, que são descartados aqui. */
function monotonic(input, output) {
  const ins = [];
  const outs = [];

  input.forEach((value, i) => {
    if (i === 0 || value > ins[ins.length - 1]) {
      ins.push(value);
      outs.push(output[i]);
    } else {
      outs[outs.length - 1] = output[i];
    }
  });

  return ins.length > 1 ? [ins, outs] : [[0, 1], [outs[0], outs[0]]];
}

/* -------------------------------------------------------------------------- */

export function Timeline() {
  const isWide = useMediaQuery("(min-width: 1000px)");
  const reduced = useReducedMotion();
  const horizontal = isWide && !reduced;

  const scrollerRef = useRef(null);
  const viewportRef = useRef(null);
  const lenis = useLenis();

  const [metrics, setMetrics] = useState({
    viewportW: 0,
    viewportH: 0,
    widths: [],
    distances: [],
  });
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);

  /* --- lista plana de fotos, para navegar no lightbox --- */
  const photos = useMemo(() => {
    const list = [];
    eras.forEach((era) => {
      era.rail.forEach((item) => {
        if (item.kind !== "photo") return;
        list.push({ ...item, era: era.period, accent: era.accent });
      });
    });
    return list;
  }, []);

  const photoIndexOf = useCallback(
    (src) => photos.findIndex((photo) => photo.src === src),
    [photos],
  );

  /* --- medição --- */
  useLayoutEffect(() => {
    // Sem o palco montado não há o que medir; as métricas antigas ficam
    // inertes porque só são lidas no modo horizontal.
    if (!horizontal) return;

    const viewport = viewportRef.current;
    if (!viewport) return;

    // Consultar o DOM em vez de guardar um array de refs: um callback de ref
    // inline se desprende e reanexa a cada render, e a lista chegaria vazia
    // em parte dos ciclos.
    const tracks = () => Array.from(viewport.querySelectorAll(".erarow__track"));

    const measure = () => {
      const viewportW = viewport.clientWidth;
      const viewportH = viewport.clientHeight;

      const widths = tracks().map((track) => {
        // Diferenças de rect não são afetadas pelo translate aplicado ao trilho
        const trackLeft = track.getBoundingClientRect().left;
        track.querySelectorAll("[data-rail-item]").forEach((el) => {
          const rect = el.getBoundingClientRect();
          const centerX = rect.left - trackLeft + rect.width / 2;
          el.style.setProperty("--wave-y", `${(waveY(centerX) - WAVE_MID).toFixed(2)}px`);
        });

        return track.scrollWidth;
      });

      setMetrics({
        viewportW,
        viewportH,
        widths,
        distances: widths.map((w) => Math.max(0, w - viewportW)),
      });
    };

    // O ResizeObserver dispara na primeira observação, então ele mesmo faz a
    // medição inicial — nada de setState direto no corpo do efeito.
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    tracks().forEach((track) => observer.observe(track));
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [horizontal]);

  const route = useMemo(
    () => buildRoute(metrics.distances, metrics.viewportH),
    [metrics.distances, metrics.viewportH],
  );

  /* --- rolagem vertical → percurso em serpentina --- */
  const { scrollYProgress } = useScroll({
    target: scrollerRef,
    offset: ["start start", "end end"],
  });

  const [yInput, yOutput] = useMemo(() => {
    if (route.total <= 0) return [[0, 1], [0, 0]];
    const [ins, outs] = monotonic(route.yIn, route.yOut);
    return [ins.map((v) => v / route.total), outs.map((v) => -v)];
  }, [route]);

  const yRaw = useTransform(scrollYProgress, yInput, yOutput);
  const y = useSpring(yRaw, { stiffness: 190, damping: 36, mass: 0.4 });

  // Qual era está encostada no topo — durante a descida, vira na metade
  useMotionValueEvent(y, "change", (value) => {
    if (!metrics.viewportH) return;
    const index = Math.round(-value / metrics.viewportH);
    const clamped = Math.min(eras.length - 1, Math.max(0, index));
    setActiveIndex((prev) => (prev === clamped ? prev : clamped));
  });

  const activeEra = eras[Math.min(activeIndex, eras.length - 1)];

  /* --- navegação pelos marcadores de era --- */
  const goToEra = useCallback(
    (index) => {
      const scroller = scrollerRef.current;
      const start = route.starts[index];
      if (!scroller || start === undefined || route.total <= 0) return;

      // A distância rolável do scroller é exatamente `route.total`, então a
      // posição de percurso e o deslocamento em pixels são a mesma medida.
      const scrollerTop = scroller.getBoundingClientRect().top + window.scrollY;
      const top = scrollerTop + start;

      if (lenis) lenis.scrollTo(top, { duration: 1.1 });
      else window.scrollTo({ top, behavior: "smooth" });
    },
    [lenis, route],
  );

  const navigateLightbox = useCallback(
    (delta) => {
      setLightboxIndex((prev) => {
        if (prev === null) return prev;
        return (prev + delta + photos.length) % photos.length;
      });
    },
    [photos.length],
  );

  const openPhoto = useCallback(
    (src) => setLightboxIndex(photoIndexOf(src)),
    [photoIndexOf],
  );

  return (
    <section
      className="timeline section--split"
      id="trajetoria"
      style={{ "--accent": horizontal ? activeEra.accent : undefined }}
    >
      {/* O título fica em fluxo normal: a área fixada abaixo ganha a altura
          inteira da viewport só para o conteúdo em movimento. */}
      <div className="timeline__intro shell">
        <SectionHead
          index="02"
          eyebrow="Trajetória"
          title="Uma década e meia, em movimento"
          lead="De uma escola em Porto Velho a um registro de software no INPI. Cada ano tem sua própria cor — e suas próprias fotos."
        />
        {horizontal ? (
          <p className="timeline__hint">
            <span className="timeline__hint-icon" aria-hidden="true" />
            Role: a linha corre dentro do ano e desce ao virar o ano
          </p>
        ) : null}
      </div>

      {horizontal ? (
        <div
          className="timeline__scroller"
          ref={scrollerRef}
          style={{ height: `calc(100svh + ${route.total}px)` }}
        >
          <div className="timeline__viewport is-pinned" ref={viewportRef}>
            <div className="timeline__glow" aria-hidden="true" />

            <motion.div className="timeline__stage" style={{ y }}>
              {eras.map((era, i) => (
                <EraRow
                  key={era.id}
                  era={era}
                  height={metrics.viewportH}
                  width={metrics.widths[i] ?? 0}
                  distance={metrics.distances[i] ?? 0}
                  start={route.starts[i] ?? 0}
                  total={route.total}
                  viewportW={metrics.viewportW}
                  progress={scrollYProgress}
                  onOpenPhoto={openPhoto}
                />
              ))}
            </motion.div>

            <nav className="timeline__markers" aria-label="Anos da trajetória">
              {eras.map((era, i) => (
                <button
                  type="button"
                  key={era.id}
                  className={`marker${i === activeIndex ? " is-active" : ""}`}
                  style={{ "--era-accent": era.accent }}
                  onClick={() => goToEra(i)}
                  aria-current={i === activeIndex ? "true" : undefined}
                >
                  <span className="marker__dot" aria-hidden="true" />
                  {era.short}
                </button>
              ))}
            </nav>
          </div>
        </div>
      ) : (
        <TimelineStacked onOpenPhoto={openPhoto} />
      )}

      <Lightbox
        photos={photos}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={navigateLightbox}
      />
    </section>
  );
}

/* --------------------------------------------------------------------------
   Faixa de uma era — corre na horizontal por conta própria
   -------------------------------------------------------------------------- */

function EraRow({
  era,
  height,
  width,
  distance,
  start,
  total,
  viewportW,
  progress,
  onOpenPhoto,
}) {
  /* A faixa fica parada em 0 até a rolagem alcançar o seu trecho, corre até
     -distance e trava lá — assim a era anterior permanece no fim do trilho
     enquanto sai de cena, e a seguinte já espera no começo do dela. */
  const [xInput, xOutput] = useMemo(() => {
    if (total <= 0 || distance <= 0) return [[0, 1], [0, 0]];

    const a = start / total;
    const b = (start + distance) / total;
    const input = [];
    const output = [];

    if (a > 0) {
      input.push(0);
      output.push(0);
    }
    input.push(a, b);
    output.push(0, -distance);
    if (b < 1) {
      input.push(1);
      output.push(-distance);
    }

    return [input, output];
  }, [start, distance, total]);

  const xRaw = useTransform(progress, xInput, xOutput);
  const x = useSpring(xRaw, { stiffness: 210, damping: 38, mass: 0.35 });

  // Ponto do trilho alinhado ao centro da tela: guia a onda acesa e o marcador
  const headX = useTransform(x, (value) => -value + viewportW / 2);
  const headY = useTransform(headX, (value) => waveY(value));

  const wavePath = useMemo(() => buildWavePath(width), [width]);
  const maskId = `wave-reveal-${era.id}`;
  const glowId = `wave-glow-${era.id}`;

  return (
    <section
      className="erarow"
      data-era={era.id}
      style={{ height: height || "100svh", "--era-accent": era.accent }}
    >
      <motion.div className="erarow__track" style={{ x }}>
        <svg
          className="erarow__wave"
          width={width || 1}
          height={WAVE_H}
          viewBox={`0 0 ${width || 1} ${WAVE_H}`}
          aria-hidden="true"
          focusable="false"
        >
          <defs>
            <mask id={maskId}>
              <motion.rect x="0" y="0" height={WAVE_H} fill="#fff" style={{ width: headX }} />
            </mask>
            <filter id={glowId} x="-30%" y="-100%" width="160%" height="300%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path className="wave wave--base" d={wavePath} />
          <path
            className="wave wave--lit"
            d={wavePath}
            mask={`url(#${maskId})`}
            filter={`url(#${glowId})`}
          />

          <motion.g style={{ x: headX, y: headY }}>
            <circle className="wave__halo" r="16" />
            <circle className="wave__head" r="5" />
          </motion.g>
        </svg>

        <article className="era">
          <div className="era__intro">
            <span className="era__period">{era.period}</span>
            <p className="era__kicker">{era.kicker}</p>
            <h3 className="era__title">{era.title}</h3>
            <p className="era__summary">{era.summary}</p>
            <ul className="era__facts">
              {era.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>

          <div className="era__rail">
            {era.rail.map((item, i) =>
              item.kind === "photo" ? (
                <PhotoCard
                  key={item.src}
                  item={item}
                  up={i % 2 === 0}
                  onOpen={() => onOpenPhoto(item.src)}
                />
              ) : (
                <NoteCard key={item.title} item={item} up={i % 2 === 0} />
              ),
            )}
          </div>
        </article>
      </motion.div>
    </section>
  );
}

/* --------------------------------------------------------------------------
   Cartões do trilho
   -------------------------------------------------------------------------- */

function PhotoCard({ item, up, onOpen }) {
  return (
    <button
      type="button"
      data-rail-item
      className={`rail-item rail-item--${up ? "up" : "down"} photo`}
      onClick={onOpen}
      data-cursor="Ampliar"
      style={{ "--ratio": `${item.w} / ${item.h}` }}
    >
      <span className="photo__inner">
        <img
          src={item.src}
          width={item.w}
          height={item.h}
          alt={item.alt}
          loading="lazy"
          decoding="async"
        />
        <span className="photo__caption">
          <strong>{item.caption}</strong>
          <span>{item.detail}</span>
        </span>
      </span>
    </button>
  );
}

function NoteCard({ item, up }) {
  return (
    <div
      data-rail-item
      className={`rail-item rail-item--${up ? "up" : "down"} note${
        item.highlight ? " note--highlight" : ""
      }`}
    >
      <span className="note__label">{item.label}</span>
      <strong className="note__title">{item.title}</strong>
      <span className="note__text">{item.text}</span>
    </div>
  );
}

/* --------------------------------------------------------------------------
   Versão empilhada — telas estreitas e "prefers-reduced-motion"
   -------------------------------------------------------------------------- */

function TimelineStacked({ onOpenPhoto }) {
  return (
    <div className="stacked shell">
      {eras.map((era) => (
        <section className="stacked__era" key={era.id} style={{ "--accent": era.accent }}>
          <Reveal className="stacked__head">
            <span className="stacked__period">{era.period}</span>
            <p className="era__kicker">{era.kicker}</p>
            <h3 className="stacked__title">{era.title}</h3>
            <p className="stacked__summary">{era.summary}</p>
            <ul className="era__facts">
              {era.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </Reveal>

          <RevealGroup className="stacked__grid" stagger={0.05}>
            {era.rail.map((item) =>
              item.kind === "photo" ? (
                <RevealItem key={item.src}>
                  <button
                    type="button"
                    className="stacked__photo"
                    onClick={() => onOpenPhoto(item.src)}
                    style={{ "--ratio": `${item.w} / ${item.h}` }}
                  >
                    <img
                      src={item.src}
                      width={item.w}
                      height={item.h}
                      alt={item.alt}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="stacked__caption">{item.caption}</span>
                  </button>
                </RevealItem>
              ) : (
                <RevealItem key={item.title} className="stacked__note-wrap">
                  <div className={`note${item.highlight ? " note--highlight" : ""}`}>
                    <span className="note__label">{item.label}</span>
                    <strong className="note__title">{item.title}</strong>
                    <span className="note__text">{item.text}</span>
                  </div>
                </RevealItem>
              ),
            )}
          </RevealGroup>
        </section>
      ))}
    </div>
  );
}
