import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { useActiveSection } from "../hooks/useActiveSection";
import "./Nav.css";

const links = [
  { id: "sobre", label: "Sobre" },
  { id: "trajetoria", label: "Trajetória" },
  { id: "projetos", label: "Projetos" },
  { id: "experiencia", label: "Experiência" },
  { id: "contato", label: "Contato" },
];

const sectionIds = ["inicio", ...links.map((l) => l.id)];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const active = useActiveSection(sectionIds);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Trava o corpo e devolve o foco ao fechar o menu no teclado
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => event.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />

      <header className={`nav${scrolled ? " nav--solid" : ""}`}>
        <div className="nav__inner">
          <a href="#inicio" className="nav__brand" onClick={() => setOpen(false)}>
            <span className="nav__mark" aria-hidden="true">
              HJ
            </span>
            <span className="nav__brand-text">
              Henrique José
              <small>Desenvolvedor</small>
            </span>
          </a>

          <nav className="nav__links" aria-label="Seções do site">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav__link${active === link.id ? " is-active" : ""}`}
                aria-current={active === link.id ? "true" : undefined}
              >
                {link.label}
                {active === link.id ? (
                  <motion.span className="nav__link-dot" layoutId="nav-dot" />
                ) : null}
              </a>
            ))}
          </nav>

          <button
            type="button"
            className="nav__toggle"
            aria-expanded={open}
            aria-controls="menu-mobile"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">{open ? "Fechar menu" : "Abrir menu"}</span>
            <span className={`nav__burger${open ? " is-open" : ""}`} aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-mobile"
            className="menu grain"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="menu__list" aria-label="Navegação principal">
              {links.map((link, i) => (
                <motion.a
                  key={link.id}
                  href={`#${link.id}`}
                  className="menu__item"
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.06 + i * 0.05,
                    duration: 0.4,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <span className="menu__index">0{i + 1}</span>
                  {link.label}
                </motion.a>
              ))}
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
