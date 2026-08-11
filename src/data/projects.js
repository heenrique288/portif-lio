export const projects = [
  {
    id: "calama-devs",
    index: "01",
    year: "2025 — atual",
    title: "Calama Devs",
    tagline: "Ação de extensão · IFRO Calama",
    accent: "#34d399",
    description:
      "Projeto de extensão em que estudantes de Análise e Desenvolvimento de Sistemas constroem soluções tecnológicas para demandas reais — internas do campus e da comunidade externa. Integra ensino, pesquisa e extensão por meio de desenvolvimento colaborativo. Atualmente em processo de transformação em Empresa Júnior.",
    bullets: [
      "Desenvolvimento colaborativo com metodologias ágeis",
      "Atendimento a setores institucionais e à comunidade externa",
      "Em processo de transformação em Empresa Júnior",
    ],
    stack: ["Metodologias ágeis", "Web", "Trabalho em equipe"],
    role: "Integrante · desenvolvedor",
    media: {
      kind: "image",
      src: "/media/calama-devs-equipe-2.jpg",
      w: 1600,
      h: 1200,
      alt: "Equipe do projeto de extensão Calama Devs reunida.",
      logo: "/media/calama-devs-logo.jpg",
    },
  },
  {
    id: "rif",
    index: "02",
    year: "2026",
    title: "RIF — Gestão de Refeições do IFRO",
    tagline: "Registro de Programa de Computador · INPI",
    // Ouro, e não rosa: o cartão inteiro precisa conversar com o certificado
    accent: "#e3b23c",
    description:
      "Sistema de gestão das refeições servidas no IFRO, desenvolvido pelo Calama Devs para uma demanda real do campus. O software foi registrado no Instituto Nacional da Propriedade Industrial sob o processo BR512026003957-6, com validade de 50 anos.",
    bullets: [
      "Controle de refeições e de estudantes atendidos",
      "Desenvolvido em equipe, com metodologias ágeis",
      "Registro concedido pelo INPI em 09/06/2026",
    ],
    stack: ["PHP", "MySQL", "JavaScript", "jQuery", "HTML", "CSS"],
    role: "Desenvolvedor · coautor",
    media: { kind: "certificate" },
    meta: [
      { label: "Processo", value: "BR512026003957-6" },
      { label: "Expedido em", value: "09/06/2026" },
      { label: "Vigência", value: "50 anos" },
    ],
  },
  {
    id: "fm",
    index: "03",
    year: "2025",
    title: "FM Assessoria em SST",
    tagline: "Site institucional · projeto solo",
    accent: "#22d3ee",
    description:
      "Site institucional desenvolvido do início ao fim, sozinho, para o grupo FM Assessoria / CEMP — Centro de Especialidades Médicas Popular. Primeiro projeto entregue a um cliente real: escopo, layout, implementação e publicação.",
    bullets: [
      "Do layout à publicação, sem equipe",
      "Estrutura de conteúdo para serviços de saúde e segurança do trabalho",
      "Marco de amadurecimento profissional",
    ],
    stack: ["HTML", "CSS", "JavaScript", "Responsivo"],
    role: "Desenvolvedor único",
    link: { href: "https://fmassessoriaemsst.com/", label: "fmassessoriaemsst.com" },
    media: {
      kind: "logo",
      src: "/media/fm-assessoria-square.png",
      w: 1080,
      h: 1080,
      alt: "Logotipo do grupo FM Assessoria em Saúde e Segurança do Trabalho e CEMP.",
    },
  },
  {
    id: "intercultural",
    index: "04",
    year: "2026",
    title: "Educação intercultural",
    tagline: "A visita técnica enquanto estratégia pedagógica",
    accent: "#a78bfa",
    description:
      "Projeto que analisa a visita técnica como estratégia pedagógica sob perspectiva intercultural, no campo da Educação Profissional e Tecnológica. Une estudantes do IFRO Campus Porto Velho Calama e estudantes da comunidade Pupunha, do povo Parintintin, em Humaitá/AM.",
    bullets: [
      "Abordagem qualitativa e descritiva: visita técnica seguida de roda de conversa",
      "Subprojeto de “Tecnologias digitais na educação intercultural”",
      "Apresentação cultural no XII Festival Hispânico de Dança, Música e Gastronomia",
    ],
    stack: ["Pesquisa qualitativa", "Educação intercultural", "EPT"],
    role: "Estudante participante",
    media: {
      kind: "image",
      src: "/media/visita-tecnica-pupunha.jpg",
      w: 1158,
      h: 555,
      alt: "Estudantes do IFRO e moradores da comunidade Pupunha reunidos ao ar livre.",
    },
  },
];

export const experiences = [
  {
    id: "tjro",
    period: "2025 — atual",
    org: "TJRO",
    orgFull: "Tribunal de Justiça de Rondônia",
    role: "Estagiário · Gabinete da SGP",
    kind: "Estágio remunerado",
    current: true,
    description: "Rotinas administrativas e de gestão de pessoas do Tribunal.",
    logo: "/media/logos/tjro.jpg",
  },
  {
    id: "censipam",
    period: "2025",
    org: "CENSIPAM",
    orgFull: "Sistema de Proteção da Amazônia",
    role: "Estagiário",
    kind: "Passagem breve",
    description: "Três dias no centro que monitora o território amazônico.",
    logo: "/media/logos/censipam.png",
  },
  {
    id: "cgti",
    period: "2023",
    org: "IFRO",
    orgFull: "Campus Porto Velho Calama",
    role: "Estagiário · CGTI",
    kind: "Estágio não remunerado",
    description: "Suporte técnico a professores e servidores do campus.",
    logo: "/media/logos/ifro.png",
  },
];

export const education = [
  {
    period: "2025 — atual",
    title: "Análise e Desenvolvimento de Sistemas",
    org: "IFRO · Campus Porto Velho Calama",
    note: "4º período",
    current: true,
  },
  {
    period: "2022 — 2024",
    title: "Técnico em Informática (Ensino Médio Integrado)",
    org: "IFRO · Campus Porto Velho Calama",
    note: "Formado",
  },
  {
    period: "2011 — 2021",
    title: "Educação Infantil ao Ensino Fundamental II",
    org: "Instituto Laura Vicuña",
    note: "Pré I ao 9º ano",
  },
];

export const stats = [
  { value: "3×", label: "Campeão do JIFRO", sub: "2022 · 2023 · 2024" },
  { value: "01", label: "Registro no INPI", sub: "Programa de computador" },
  { value: "04", label: "Projetos entregues", sub: "Extensão, pesquisa e cliente" },
  { value: "4º", label: "Período de ADS", sub: "IFRO Calama" },
];

export const skills = [
  {
    group: "Front-end",
    items: ["HTML", "CSS", "JavaScript", "React", "jQuery", "Design responsivo"],
  },
  {
    group: "Back-end & dados",
    items: ["PHP", "MySQL", "Modelagem de dados", "APIs REST"],
  },
  {
    group: "Prática",
    items: ["Git", "Metodologias ágeis", "Suporte técnico", "Trabalho em equipe"],
  },
];
