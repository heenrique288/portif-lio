import { experiences } from "../data/projects";
import { Reveal, RevealGroup, RevealItem } from "./Reveal";
import "./Experience.css";

export function Experience() {
  return (
    <section className="section experience" id="experiencia">
      <div className="shell">
        <Reveal className="experience__head">
          <p className="eyebrow">Experiência</p>
          <h2 className="section-title">Onde já trabalhei</h2>
          <p className="lead">
            Três passagens que somam suporte técnico, monitoramento do território amazônico e
            gestão de pessoas no judiciário estadual.
          </p>
        </Reveal>

        <RevealGroup className="experience__list" stagger={0.09}>
          {experiences.map((job) => (
            <RevealItem key={job.id}>
              <article className={`job${job.current ? " job--current" : ""}`}>
                <div className="job__period">
                  <span>{job.period}</span>
                  {job.current ? <em className="job__badge">Atual</em> : null}
                </div>

                <div className="job__main">
                  <h3 className="job__org">{job.org}</h3>
                  <p className="job__role">{job.role}</p>
                  <p className="job__kind">{job.kind}</p>
                  <p className="job__desc">{job.description}</p>
                </div>
              </article>
            </RevealItem>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}
