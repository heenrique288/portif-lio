import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import { stats, skills, education } from "../data/projects";
import "./About.css";

export function About() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // A foto move-se um pouco mais devagar que a coluna de texto
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);

  return (
    <section className="section about" id="sobre" ref={ref}>
      <div className="shell">
        <div className="about__grid">
          <div className="about__media">
            <Reveal>
              <figure className="about__figure">
                <motion.img
                  src="/media/perfil-por-do-sol.jpg"
                  width={1200}
                  height={1600}
                  alt="Henrique José sorrindo à beira do rio Madeira, ao pôr do sol."
                  loading="lazy"
                  decoding="async"
                  style={reduced ? undefined : { y: imageY, scale: 1.12 }}
                />
                <figcaption>Porto Velho, à beira do Madeira</figcaption>
              </figure>
            </Reveal>
          </div>

          <div className="about__body">
            <Reveal>
              <p className="eyebrow">Sobre</p>
              <h2 className="section-title">
                Entre a quadra, a sala de aula e o editor de código
              </h2>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="about__text">
                <p>
                  Sou <strong>Henrique José Ferreira dos Santos</strong>, nascido e criado em Porto
                  Velho. Fiz todo o ensino básico no Instituto Laura Vicuña, me formei Técnico em
                  Informática pelo IFRO em 2024 e hoje curso Análise e Desenvolvimento de Sistemas
                  na mesma instituição.
                </p>
                <p>
                  No IFRO encontrei duas coisas ao mesmo tempo: o desenvolvimento de software e o
                  vôlei. Cheguei em 2022, num campus que nunca havia vencido o JIFRO no masculino —
                  e saímos campeões três anos seguidos. A quadra me ensinou o que nenhum framework
                  ensina: leitura de jogo, disciplina e confiança em quem está do lado.
                </p>
                <p>
                  Hoje divido o tempo entre o estágio no Tribunal de Justiça de Rondônia, a
                  graduação e dois projetos institucionais — o <strong>Calama Devs</strong>, que já
                  rendeu um registro de programa de computador no INPI, e um projeto de educação
                  intercultural com estudantes Parintintin da comunidade Pupunha.
                </p>
              </div>
            </Reveal>

            <RevealGroup className="about__stats">
              {stats.map((stat) => (
                <RevealItem className="stat" key={stat.label}>
                  <span className="stat__value">{stat.value}</span>
                  <span className="stat__label">{stat.label}</span>
                  <span className="stat__sub">{stat.sub}</span>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>
        </div>

        <div className="about__lower">
          <Reveal className="about__panel">
            <h3 className="about__panel-title">Formação</h3>
            <ul className="edu">
              {education.map((item) => (
                <li className={`edu__item${item.current ? " is-current" : ""}`} key={item.title}>
                  <span className="edu__period">{item.period}</span>
                  <span className="edu__title">{item.title}</span>
                  <span className="edu__org">{item.org}</span>
                  <span className="edu__note">{item.note}</span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal className="about__panel" delay={0.1}>
            <h3 className="about__panel-title">Tecnologias e práticas</h3>
            <div className="skills">
              {skills.map((group) => (
                <div className="skills__group" key={group.group}>
                  <h4>{group.group}</h4>
                  <ul>
                    {group.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
