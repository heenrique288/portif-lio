import { motion, useReducedMotion } from "framer-motion";
import { Scramble, Tilt } from "./fx";
import "./Certificate.css";

/* --------------------------------------------------------------------------
   Certificado de registro — INPI
   Documentos oficiais têm três marcas visuais que um cartão comum não tem:
   guilhoché (as rosáceas de segurança), selo circular com dizeres em volta e
   carimbo. É isso que está reconstruído aqui.

   Selo e carimbo ficam em fluxo, cada um na sua célula: sobrepostos em
   `absolute` eles colidiam com a barra de vigência em telas menores.
   -------------------------------------------------------------------------- */

const SEAL_TEXT =
  "INSTITUTO NACIONAL DA PROPRIEDADE INDUSTRIAL · REGISTRO DE PROGRAMA DE COMPUTADOR · ";

const PROCESS = "BR 51 2026 003957-6";
const YEAR_FROM = 2026;
const YEAR_TO = 2076;

/** Rosáceas de segurança: elipses giradas em torno do mesmo centro. */
function Guilloche() {
  const rings = Array.from({ length: 22 }, (_, i) => (i * 180) / 22);

  return (
    <svg className="cert__guilloche" viewBox="-210 -210 420 420" aria-hidden="true" focusable="false">
      <g className="cert__rosette">
        {rings.map((angle) => (
          <ellipse key={angle} cx="0" cy="0" rx="168" ry="58" transform={`rotate(${angle})`} />
        ))}
      </g>
      <g className="cert__rosette cert__rosette--inner">
        {rings.map((angle) => (
          <ellipse key={angle} cx="0" cy="0" rx="96" ry="30" transform={`rotate(${-angle})`} />
        ))}
      </g>
    </svg>
  );
}

/** Selo em relevo: os dizeres correm ao longo de um arco que gira devagar. */
function Seal({ reduced }) {
  return (
    <div className="cert__seal" aria-hidden="true">
      <svg viewBox="0 0 200 200" focusable="false">
        <defs>
          <path
            id="cert-seal-arc"
            d="M100,100 m-74,0 a74,74 0 1,1 148,0 a74,74 0 1,1 -148,0"
            fill="none"
          />
        </defs>

        <circle className="cert__seal-ring" cx="100" cy="100" r="92" />
        <circle className="cert__seal-ring cert__seal-ring--dashed" cx="100" cy="100" r="58" />

        <motion.g
          style={{ transformOrigin: "100px 100px" }}
          animate={reduced ? undefined : { rotate: 360 }}
          transition={{ duration: 44, repeat: Infinity, ease: "linear" }}
        >
          <text className="cert__seal-text">
            <textPath href="#cert-seal-arc" startOffset="0">
              {SEAL_TEXT}
            </textPath>
          </text>
        </motion.g>

        <g className="cert__seal-core">
          <text x="100" y="94" textAnchor="middle">
            INPI
          </text>
          <text x="100" y="118" textAnchor="middle" className="cert__seal-sub">
            BR
          </text>
        </g>
      </svg>
    </div>
  );
}

export function Certificate({ holder = "Calama Devs · IFRO Calama", issued = "09/06/2026" }) {
  const reduced = useReducedMotion();
  const decades = Array.from({ length: 6 }, (_, i) => YEAR_FROM + i * 10);

  return (
    <Tilt className="cert" max={6}>
      <motion.article
        className="cert__paper"
        initial={reduced ? undefined : { opacity: 0, y: 26, rotateX: 14 }}
        whileInView={reduced ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
        viewport={{ once: true, margin: "0px 0px -15% 0px" }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      >
        <Guilloche />
        <span className="cert__sheen" aria-hidden="true" />
        <span className="cert__edge" aria-hidden="true" />

        <header className="cert__head">
          <span className="cert__crest">
            <img
              src="/media/logos/ifro.png"
              width={512}
              height={512}
              alt="Logotipo do Instituto Federal de Rondônia"
              loading="lazy"
              decoding="async"
            />
          </span>
          <span className="cert__org">
            <em>República Federativa do Brasil</em>
            Instituto Nacional da Propriedade Industrial
          </span>
        </header>

        <div className="cert__title-row">
          <p className="cert__kind">
            Certificado de Registro de
            <br />
            Programa de Computador
          </p>

          <motion.span
            className="cert__stamp"
            aria-hidden="true"
            initial={reduced ? undefined : { opacity: 0, scale: 2.6, rotate: -30 }}
            whileInView={reduced ? undefined : { opacity: 1, scale: 1, rotate: -9 }}
            viewport={{ once: true, margin: "0px 0px -20% 0px" }}
            transition={{ type: "spring", stiffness: 240, damping: 14, delay: 1 }}
          >
            <span>Concedido</span>
            <em>{issued.replace(/\//g, " · ")}</em>
          </motion.span>
        </div>

        <div className="cert__number">
          <span className="cert__number-label">Processo nº</span>
          <Scramble text={PROCESS} className="cert__number-value" />
        </div>

        <dl className="cert__grid">
          <div>
            <dt>Titulares</dt>
            <dd>{holder}</dd>
          </div>
          <div>
            <dt>Expedido em</dt>
            <dd>{issued}</dd>
          </div>
        </dl>

        <div className="cert__foot">
          <div className="cert__span">
            <div className="cert__span-head">
              <span>Vigência da proteção</span>
              <strong>50 anos</strong>
            </div>

            <div className="cert__span-track">
              <motion.span
                className="cert__span-fill"
                initial={reduced ? undefined : { scaleX: 0 }}
                whileInView={reduced ? undefined : { scaleX: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.6, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              />
              {decades.map((year, i) => (
                <motion.span
                  className="cert__tick"
                  key={year}
                  style={{ left: `${(i / (decades.length - 1)) * 100}%` }}
                  initial={reduced ? undefined : { scaleY: 0, opacity: 0 }}
                  whileInView={reduced ? undefined : { scaleY: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.6 + i * 0.09, ease: "easeOut" }}
                />
              ))}
            </div>

            <div className="cert__span-foot">
              <span>{YEAR_FROM}</span>
              <span>{YEAR_TO}</span>
            </div>
          </div>

          <Seal reduced={reduced} />
        </div>

        <p className="sr-only">
          Registro concedido pelo Instituto Nacional da Propriedade Industrial em {issued}, processo{" "}
          {PROCESS}, com vigência de 50 anos.
        </p>
      </motion.article>
    </Tilt>
  );
}
