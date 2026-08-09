import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects } from "../data/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { Reveal } from "./Reveal";
import "./Projects.css";

export function Projects() {
  const containerRef = useRef(null);
  const reduced = useReducedMotion();

  // O empilhamento só funciona enquanto o cartão couber na viewport. Em telas
  // estreitas o conteúdo é mais alto que a tela, o sticky deixa de segurar e os
  // cartões se sobrepõem — nesse caso a lista simples é a versão correta.
  const stacked = useMediaQuery("(min-width: 900px)") && !reduced;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  return (
    <section className="section projects" id="projetos">
      <div className="shell">
        <Reveal className="projects__head">
          <p className="eyebrow">Projetos</p>
          <h2 className="section-title">O que eu construí</h2>
          <p className="lead">
            Quatro frentes: um software registrado no INPI, um site entregue a um cliente real,
            uma ação de extensão que virou equipe e um projeto de pesquisa em educação
            intercultural.
          </p>
        </Reveal>
      </div>

      <div
        className={`projects__stack${stacked ? " is-stacked" : ""}`}
        ref={containerRef}
      >
        {projects.map((project, i) => (
          <ProjectCard
            key={project.id}
            project={project}
            index={i}
            total={projects.length}
            progress={scrollYProgress}
            stacked={stacked}
          />
        ))}
      </div>
    </section>
  );
}

function ProjectCard({ project, index, total, progress, stacked }) {
  /* Os cartões empilham em `sticky`, então o de índice i fica totalmente
     coberto quando o i+1 chega ao topo — o que acontece depois de rolar uma
     viewport. Daí o denominador ser total-1, e não total. */
  const steps = Math.max(1, total - 1);
  const start = index / steps;
  const end = (index + 1) / steps;

  const scale = useTransform(progress, [start, end], [1, 0.91]);
  // Escurecer com um véu opaco, e não com opacity: baixar a opacidade do
  // cartão deixaria o cartão anterior aparecer através dele.
  const dim = useTransform(progress, [start, end], [0, 0.55]);

  const isLast = index === total - 1;
  const animated = stacked && !isLast;

  const card = (
    <div className="projects__slot">
      <motion.article
        className="project"
        style={{ ...(animated ? { scale } : null), "--accent": project.accent }}
      >
        {animated ? (
          <motion.div className="project__dim" style={{ opacity: dim }} aria-hidden="true" />
        ) : null}
        <div className="project__media">
          <ProjectMedia project={project} />
        </div>

        <div className="project__body">
          <div className="project__meta-top">
            <span className="project__index">{project.index}</span>
            <span className="project__year">{project.year}</span>
          </div>

          <h3 className="project__title">{project.title}</h3>
          <p className="project__tagline">{project.tagline}</p>
          <p className="project__desc">{project.description}</p>

          <ul className="project__bullets">
            {project.bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>

          <div className="project__foot">
            <ul className="project__stack-list">
              {project.stack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>

            <div className="project__actions">
              <span className="project__role">{project.role}</span>
              {project.link ? (
                <a
                  className="project__link"
                  href={project.link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="Abrir"
                >
                  {project.link.label}
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M7 17L17 7M9 7h8v8" />
                  </svg>
                  <span className="sr-only">(abre em nova aba)</span>
                </a>
              ) : null}
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );

  return stacked ? card : <Reveal>{card}</Reveal>;
}

function ProjectMedia({ project }) {
  const { media } = project;

  if (media.kind === "certificate") {
    return (
      <div className="certificate" role="img" aria-label="Certificado de registro de programa de computador emitido pelo INPI">
        <div className="certificate__seal" aria-hidden="true">
          <svg viewBox="0 0 100 100">
            <circle cx="50" cy="50" r="46" />
            <circle cx="50" cy="50" r="36" />
            <path d="M34 51l11 11 21-24" />
          </svg>
        </div>
        <p className="certificate__issuer">Instituto Nacional da Propriedade Industrial</p>
        <p className="certificate__kind">Certificado de Registro de Programa de Computador</p>
        <p className="certificate__number">BR512026003957-6</p>
        <dl className="certificate__meta">
          {project.meta.map((row) => (
            <div key={row.label}>
              <dt>{row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }

  if (media.kind === "logo") {
    return (
      <div className="project__logo">
        <img
          src={media.src}
          width={media.w}
          height={media.h}
          alt={media.alt}
          loading="lazy"
          decoding="async"
        />
      </div>
    );
  }

  return (
    <div className="project__image">
      <img
        src={media.src}
        width={media.w}
        height={media.h}
        alt={media.alt}
        loading="lazy"
        decoding="async"
      />
      {media.logo ? (
        <img className="project__badge" src={media.logo} width="800" height="800" alt="" loading="lazy" />
      ) : null}
    </div>
  );
}
