import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { projects } from "../data/projects";
import { useMediaQuery } from "../hooks/useMediaQuery";
import { useSpotlight } from "../hooks/useSpotlight";
import { Certificate } from "./Certificate";
import { RiseText, SectionHead } from "./fx";
import { TechList } from "./TechList";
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
    <section className="section projects section--split" id="projetos">
      <div className="shell">
        <SectionHead
          index="03"
          eyebrow="Projetos"
          title="O que eu construí"
          lead="Quatro frentes: um software registrado no INPI, um site entregue a um cliente real, uma ação de extensão que virou equipe e um projeto de pesquisa em educação intercultural."
        />
      </div>

      <div className={`projects__stack${stacked ? " is-stacked" : ""}`} ref={containerRef}>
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
  const spotRef = useSpotlight();

  const card = (
    <div className="projects__slot">
      <motion.article
        className="project"
        ref={spotRef}
        style={{ ...(animated ? { scale } : null), "--accent": project.accent }}
      >
        {animated ? (
          <motion.div className="project__dim" style={{ opacity: dim }} aria-hidden="true" />
        ) : null}

        <div className={`project__media${project.media.kind === "certificate" ? " project__media--doc" : ""}`}>
          <span className="project__ghost" aria-hidden="true">
            {project.index}
          </span>
          <ProjectMedia project={project} />
        </div>

        <div className="project__body">
          <div className="project__meta-top">
            <span className="project__index">
              <i aria-hidden="true" />
              {project.index}
            </span>
            <span className="project__year">{project.year}</span>
          </div>

          <RiseText as="h3" text={project.title} className="project__title" stagger={0.04} />
          <p className="project__tagline">{project.tagline}</p>
          <p className="project__desc">{project.description}</p>

          <ul className="project__bullets">
            {project.bullets.map((bullet, i) => (
              <motion.li
                key={bullet}
                initial={{ opacity: 0, x: -14 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "0px 0px -10% 0px" }}
                transition={{ duration: 0.5, delay: 0.25 + i * 0.09, ease: [0.22, 1, 0.36, 1] }}
              >
                {bullet}
              </motion.li>
            ))}
          </ul>

          <div className="project__foot">
            <TechList items={project.stack} size="sm" />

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
                  <span>{project.link.label}</span>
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
    return <Certificate holder="Calama Devs · IFRO Calama" issued="09/06/2026" />;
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
