import { motion, useReducedMotion } from "framer-motion";
import { experiences } from "../data/projects";
import { useSpotlight } from "../hooks/useSpotlight";
import { SectionHead } from "./fx";
import "./Experience.css";

const EASE = [0.16, 1, 0.3, 1];

export function Experience() {
  return (
    <section className="section experience section--split" id="experiencia">
      <div className="shell">
        <SectionHead
          index="04"
          eyebrow="Experiência"
          title="Onde já trabalhei"
          lead="Suporte técnico, monitoramento do território amazônico e gestão de pessoas no judiciário estadual."
        />

        <ol className="experience__grid">
          {experiences.map((job, i) => (
            <Job key={job.id} job={job} index={i} />
          ))}
        </ol>
      </div>
    </section>
  );
}

/**
 * O cartão entra girando levemente para trás no eixo X, como uma ficha sendo
 * baixada sobre a mesa — cada um com o seu atraso, da esquerda para a direita.
 */
function Job({ job, index }) {
  const reduced = useReducedMotion();
  const spotRef = useSpotlight();

  return (
    <motion.li
      className={`jobcard${job.current ? " jobcard--current" : ""}`}
      ref={spotRef}
      initial={reduced ? undefined : { opacity: 0, y: 40, rotateX: -18 }}
      whileInView={reduced ? undefined : { opacity: 1, y: 0, rotateX: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration: 0.8, delay: index * 0.13, ease: EASE }}
    >
      <div className="jobcard__top">
        <span className="jobcard__logo">
          <img
            src={job.logo}
            width={512}
            height={512}
            alt={`Logotipo — ${job.orgFull}`}
            loading="lazy"
            decoding="async"
          />
        </span>

        {job.current ? (
          <em className="jobcard__badge">
            <i aria-hidden="true" />
            Atual
          </em>
        ) : (
          <span className="jobcard__kind">{job.kind}</span>
        )}
      </div>

      <span className="jobcard__period">{job.period}</span>
      <h3 className="jobcard__org">{job.org}</h3>
      <p className="jobcard__full">{job.orgFull}</p>

      <p className="jobcard__role">{job.role}</p>
      <p className="jobcard__desc">{job.description}</p>
    </motion.li>
  );
}
