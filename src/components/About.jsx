import { useRef } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useSpotlight } from "../hooks/useSpotlight";
import { Odometer, ScrollProse, SectionHead, WipeIn } from "./fx";
import { TechList } from "./TechList";
import { stats, skills, education } from "../data/projects";
import "./About.css";

const PROSE = [
  "Sou **Henrique José Ferreira dos Santos**, nascido e criado em Porto Velho. Fiz todo o ensino básico no Instituto Laura Vicuña, me formei Técnico em Informática pelo IFRO em 2024 e hoje curso Análise e Desenvolvimento de Sistemas na mesma instituição.",
  "No IFRO encontrei duas coisas ao mesmo tempo: o desenvolvimento de software e o vôlei. Cheguei em 2022, num campus que nunca havia vencido o JIFRO no masculino — e saímos campeões três anos seguidos. A quadra me ensinou o que nenhum framework ensina: leitura de jogo, disciplina e confiança em quem está do lado.",
  "Hoje divido o tempo entre o estágio no **Tribunal de Justiça de Rondônia**, a graduação e dois projetos institucionais — o **Calama Devs**, que já rendeu um registro de programa de computador no INPI, e um projeto de educação intercultural com estudantes Parintintin da comunidade Pupunha.",
];

export function About() {
  const ref = useRef(null);
  const reduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });

  // A foto move-se um pouco mais devagar que a coluna de texto
  const imageY = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  // O véu escuro sai de cena conforme a foto sobe: ela "abre" ao ser lida
  const veil = useTransform(scrollYProgress, [0.1, 0.45], [0.75, 0]);

  return (
    <section className="section about section--split section--glow" id="sobre" ref={ref}>
      <div className="shell">
        <div className="about__grid">
          <div className="about__media">
            <motion.figure
              className="about__figure"
              initial={reduced ? undefined : { clipPath: "inset(100% 0 0 0)" }}
              whileInView={reduced ? undefined : { clipPath: "inset(0% 0 0 0)" }}
              viewport={{ once: true, margin: "0px 0px -12% 0px" }}
              transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.img
                src="/media/perfil-por-do-sol.jpg"
                width={1200}
                height={1600}
                alt="Henrique José sorrindo à beira do rio Madeira, ao pôr do sol."
                loading="lazy"
                decoding="async"
                style={reduced ? undefined : { y: imageY, scale: 1.12 }}
              />
              {reduced ? null : (
                <motion.span className="about__veil" style={{ opacity: veil }} aria-hidden="true" />
              )}
              <figcaption>
                <span className="about__geo" aria-hidden="true" />
                Porto Velho, à beira do Madeira
              </figcaption>
            </motion.figure>
          </div>

          <div className="about__body">
            <SectionHead index="01" eyebrow="Sobre" title="Entre a quadra, a sala de aula e o editor de código" />

            <ScrollProse paragraphs={PROSE} className="about__text" />

            <div className="about__stats">
              {stats.map((stat, i) => (
                <Stat key={stat.label} stat={stat} index={i} />
              ))}
            </div>
          </div>
        </div>

        <div className="about__lower">
          <div className="about__panel">
            <h3 className="about__panel-title">Formação</h3>

            <WipeIn className="grad">
              <img
                className="grad__photo"
                src="/media/formatura-beca.jpg"
                width={1066}
                height={1600}
                alt="Henrique de beca e capelo, segurando o canudo na formatura do Técnico em Informática."
                loading="lazy"
                decoding="async"
              />
              <div className="grad__body">
                <span className="grad__year">Formado em 2024</span>
                <strong className="grad__title">Técnico em Informática</strong>
                <span className="grad__org">IFRO · Campus Porto Velho Calama</span>
              </div>
            </WipeIn>

            <ul className="edu">
              {education.map((item, i) => (
                <WipeIn
                  as="li"
                  key={item.title}
                  delay={i * 0.12}
                  className={`edu__item${item.current ? " is-current" : ""}`}
                >
                  <span className="edu__period">{item.period}</span>
                  <span className="edu__title">{item.title}</span>
                  <span className="edu__org">{item.org}</span>
                  <span className="edu__note">{item.note}</span>
                </WipeIn>
              ))}
            </ul>
          </div>

          <div className="about__panel">
            <h3 className="about__panel-title">Tecnologias e práticas</h3>
            <div className="skills">
              {skills.map((group) => (
                <div className="skills__group" key={group.group}>
                  <h4>
                    {group.group}
                    <span aria-hidden="true">{String(group.items.length).padStart(2, "0")}</span>
                  </h4>
                  <TechList items={group.items} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Cada número rola como um contador mecânico e acende sob o ponteiro. */
function Stat({ stat, index }) {
  const spotRef = useSpotlight();

  return (
    <motion.div
      className="stat"
      ref={spotRef}
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -15% 0px" }}
      transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
    >
      <Odometer value={stat.value} className="stat__value odo" />
      <span className="stat__label">{stat.label}</span>
      <span className="stat__sub">{stat.sub}</span>
    </motion.div>
  );
}
