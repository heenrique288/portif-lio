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

/* -------------------------------------------------------------------------- */

export function Timeline() {
  const isWide = useMediaQuery("(min-width: 1000px)");
  const reduced = useReducedMotion();
  const horizontal = isWide && !reduced;

  const scrollerRef = useRef(null);
  const trackRef = useRef(null);
  const lenis = useLenis();

  const [metrics, setMetrics] = useState({
    trackWidth: 0,
    distance: 0,
    viewportW: 0,
    ranges: [],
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

  /* --- medição do trilho --- */
  useLayoutEffect(() => {
    // Sem o trilho montado não há o que medir; as métricas antigas ficam
    // inertes porque só são lidas no modo horizontal.
    if (!horizontal) return;

    const track = trackRef.current;
    if (!track) return;

    const measure = () => {
      const trackWidth = track.scrollWidth;
      const viewportW = window.innerWidth;
      const trackLeft = track.getBoundingClientRect().left;

      // Diferenças de rect não são afetadas pelo translate aplicado ao trilho
      const ranges = Array.from(track.querySelectorAll("[data-era]")).map((el) => {
        const rect = el.getBoundingClientRect();
        return { start: rect.left - trackLeft, end: rect.right - trackLeft };
      });

      // Cada item recebe o deslocamento vertical da onda na sua posição
      track.querySelectorAll("[data-rail-item]").forEach((el) => {
        const rect = el.getBoundingClientRect();
        const centerX = rect.left - trackLeft + rect.width / 2;
        el.style.setProperty("--wave-y", `${(waveY(centerX) - WAVE_MID).toFixed(2)}px`);
      });

      setMetrics({
        trackWidth,
        distance: Math.max(0, trackWidth - viewportW),
        viewportW,
        ranges,
      });
    };

    // O ResizeObserver dispara na primeira observação, então ele mesmo faz a
    // medição inicial — nada de setState direto no corpo do efeito.
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    window.addEventListener("resize", measure);
    document.fonts?.ready.then(measure).catch(() => {});

    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [horizontal]);

  /* --- scroll vertical → deslocamento horizontal --- */
  const { scrollYProgress } = useScroll({
    target: scrollerRef,
    offset: ["start start", "end end"],
  });

  const xRaw = useTransform(scrollYProgress, [0, 1], [0, -metrics.distance]);
  const x = useSpring(xRaw, { stiffness: 210, damping: 38, mass: 0.35 });

  // Ponto do trilho alinhado ao centro da tela: guia a onda acesa e o marcador
  const headX = useTransform(x, (value) => -value + metrics.viewportW / 2);
  const headY = useTransform(headX, (value) => waveY(value));

  useMotionValueEvent(headX, "change", (center) => {
    const found = metrics.ranges.findIndex((r) => center >= r.start && center < r.end);
    if (found === -1) return;
    setActiveIndex((prev) => (found === prev ? prev : found));
  });

  const activeEra = eras[Math.min(activeIndex, eras.length - 1)];

  /* --- navegação pelos marcadores de era --- */
  const goToEra = useCallback(
    (index) => {
      const scroller = scrollerRef.current;
      const range = metrics.ranges[index];
      if (!scroller || !range || metrics.distance <= 0) return;

      const scrollerTop = scroller.getBoundingClientRect().top + window.scrollY;
      const progress = Math.min(1, Math.max(0, range.start / metrics.distance));
      const top = scrollerTop + progress * metrics.distance;

      if (lenis) lenis.scrollTo(top, { duration: 1.1 });
      else window.scrollTo({ top, behavior: "smooth" });
    },
    [lenis, metrics.distance, metrics.ranges],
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

  const wavePath = useMemo(
    () => buildWavePath(metrics.trackWidth),
    [metrics.trackWidth],
  );

  const openPhoto = useCallback(
    (src) => setLightboxIndex(photoIndexOf(src)),
    [photoIndexOf],
  );

  return (
    <section
      className="timeline"
      id="trajetoria"
      style={{ "--accent": horizontal ? activeEra.accent : undefined }}
    >
      {/* O título fica em fluxo normal: a área fixada abaixo ganha a altura
          inteira da viewport só para o conteúdo em movimento. */}
      <header className="timeline__intro shell">
        <p className="eyebrow">Trajetória</p>
        <h2 className="section-title">Uma década e meia, em movimento</h2>
        <p className="lead">
          De uma escola em Porto Velho a um registro de software no INPI. Cada ano tem sua
          própria cor — e suas próprias fotos.
        </p>
        {horizontal ? (
          <p className="timeline__hint">
            <span className="timeline__hint-icon" aria-hidden="true" />
            Role para avançar no tempo
          </p>
        ) : null}
      </header>

      {horizontal ? (
        <div
          className="timeline__scroller"
          ref={scrollerRef}
          style={{ height: `calc(100svh + ${metrics.distance}px)` }}
        >
          <div className="timeline__viewport is-pinned">
            <div className="timeline__glow" aria-hidden="true" />

            <motion.div className="timeline__track" ref={trackRef} style={{ x }}>
              <svg
                className="timeline__wave"
                width={metrics.trackWidth || 1}
                height={WAVE_H}
                viewBox={`0 0 ${metrics.trackWidth || 1} ${WAVE_H}`}
                aria-hidden="true"
                focusable="false"
              >
                <defs>
                  <mask id="wave-reveal">
                    <motion.rect
                      x="0"
                      y="0"
                      height={WAVE_H}
                      fill="#fff"
                      style={{ width: headX }}
                    />
                  </mask>
                  <filter id="wave-glow" x="-30%" y="-100%" width="160%" height="300%">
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
                  mask="url(#wave-reveal)"
                  filter="url(#wave-glow)"
                />

                <motion.g style={{ x: headX, y: headY }}>
                  <circle className="wave__halo" r="16" />
                  <circle className="wave__head" r="5" />
                </motion.g>
              </svg>

              {eras.map((era) => (
                <article
                  className="era"
                  data-era={era.id}
                  key={era.id}
                  style={{ "--era-accent": era.accent }}
                >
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
                          onOpen={() => openPhoto(item.src)}
                        />
                      ) : (
                        <NoteCard key={item.title} item={item} up={i % 2 === 0} />
                      ),
                    )}
                  </div>
                </article>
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
