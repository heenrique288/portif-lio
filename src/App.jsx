import { ReactLenis } from "lenis/react";
import { useReducedMotion } from "framer-motion";
import { Nav } from "./components/Nav";
import { Cursor } from "./components/Cursor";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Timeline } from "./components/Timeline";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { Contact } from "./components/Contact";

export default function App() {
  const reduced = useReducedMotion();

  return (
    <ReactLenis
      root
      options={{
        // Rolagem suave o bastante para o scrub parecer preso à barra,
        // sem atrasar o suficiente para atrapalhar a navegação.
        lerp: 0.11,
        smoothWheel: !reduced,
        syncTouch: false,
        wheelMultiplier: 1,
      }}
    >
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>

      <Cursor />
      <Nav />

      <main id="conteudo">
        <Hero />
        <About />
        <Timeline />
        <Projects />
        <Experience />
        <Contact />
      </main>
    </ReactLenis>
  );
}
