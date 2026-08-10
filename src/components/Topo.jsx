import { useMemo } from "react";
import "./Topo.css";

/* --------------------------------------------------------------------------
   Campo topográfico
   Curvas de nível como as de um mapa de relevo — dois núcleos, cada anel com
   uma deformação própria. Substituiu a grade quadriculada do hero: a malha
   ortogonal é o fundo padrão de todo site escuro, e o tema aqui é a Amazônia.
   -------------------------------------------------------------------------- */

const VW = 1200;
const VH = 760;

/**
 * Um anel é um círculo em coordenadas polares com o raio modulado por três
 * senoides de frequências diferentes. Somadas, elas evitam a simetria óbvia
 * que uma única onda deixaria.
 */
function contour(cx, cy, r, seed, stretch, points = 132) {
  let d = "";

  for (let i = 0; i <= points; i++) {
    const t = (i / points) * Math.PI * 2;
    const wobble =
      Math.sin(t * 3 + seed) * 0.11 +
      Math.sin(t * 5 - seed * 1.7) * 0.055 +
      Math.sin(t * 2 + seed * 0.6) * 0.135;

    const rr = r * (1 + wobble);
    const x = cx + Math.cos(t) * rr * stretch;
    const y = cy + Math.sin(t) * rr;
    d += `${i === 0 ? "M" : "L"}${x.toFixed(1)} ${y.toFixed(1)}`;
  }

  return `${d}Z`;
}

function buildField() {
  const cores = [
    { cx: VW * 0.26, cy: VH * 0.42, stretch: 1.5, rings: 16, step: 27, base: 34 },
    { cx: VW * 0.78, cy: VH * 0.62, stretch: 1.35, rings: 13, step: 30, base: 40 },
  ];

  return cores.flatMap((core, ci) =>
    Array.from({ length: core.rings }, (_, i) => ({
      id: `${ci}-${i}`,
      d: contour(core.cx, core.cy, core.base + i * core.step, i * 0.55 + ci * 2.3, core.stretch),
      // Anéis externos mais apagados: a leitura fica de dentro para fora
      opacity: 0.5 - (i / core.rings) * 0.34,
      delay: i * 0.35 + ci * 1.1,
    })),
  );
}

export function Topo() {
  const rings = useMemo(() => buildField(), []);

  return (
    <svg
      className="topo"
      viewBox={`0 0 ${VW} ${VH}`}
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      focusable="false"
    >
      {rings.map((ring) => (
        <path
          key={ring.id}
          d={ring.d}
          style={{ opacity: ring.opacity, animationDelay: `${ring.delay}s` }}
        />
      ))}
    </svg>
  );
}
