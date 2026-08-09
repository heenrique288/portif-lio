/**
 * Trajetória — eras da linha do tempo.
 *
 * Cada era tem um acento próprio; a cor guia a onda pontilhada, o brilho de
 * fundo e os detalhes de UI enquanto a era está ativa.
 *
 * `rail` aceita dois tipos de item:
 *   - { kind: 'photo' } → foto com legenda (abre no lightbox)
 *   - { kind: 'note' }  → cartão de texto, para marcos sem foto
 *
 * `w`/`h` são as dimensões reais do arquivo: reservam espaço e evitam CLS.
 */

export const eras = [
  {
    id: "laura",
    period: "2011 — 2021",
    short: "2011",
    kicker: "Onde tudo começou",
    title: "Instituto Laura Vicuña",
    accent: "#fbbf24",
    summary:
      "Onze anos na mesma escola, do Pré I ao 9º ano. Feiras de conhecimento, apresentações culturais, música e as amizades que me formaram muito antes de qualquer linha de código.",
    facts: [
      "Educação infantil ao Ensino Fundamental II",
      "Feiras de Conhecimentos e projetos culturais",
      "Música e apresentações no auditório",
    ],
    rail: [
      {
        kind: "photo",
        src: "/media/laura-vicuna-1.jpg",
        w: 253,
        h: 696,
        alt: "Henrique criança, de uniforme escolar branco e azul.",
        caption: "Os primeiros anos",
        detail: "Uniforme do Laura Vicuña — o começo de uma década na mesma escola.",
      },
      {
        kind: "photo",
        src: "/media/laura-vicuna-2.jpg",
        w: 578,
        h: 911,
        alt: "Dois meninos de uniforme do Instituto Laura Vicuña com mochilas.",
        caption: "Volta às aulas",
        detail: "Mochila nas costas e o corredor cheio — o ritual de todo início de ano.",
      },
      {
        kind: "photo",
        src: "/media/laura-vicuna-4.jpg",
        w: 720,
        h: 540,
        alt: "Três meninos apresentando um trabalho na Feira de Conhecimentos.",
        caption: "Feira de Conhecimentos",
        detail: "A primeira vez que apresentar um projeto para uma banca fez sentido.",
      },
      {
        kind: "photo",
        src: "/media/laura-vicuna-5.jpg",
        w: 720,
        h: 432,
        alt: "Quatro crianças em frente a um painel do projeto Nosso Brasil Africano.",
        caption: "Nosso Brasil Africano",
        detail: "Projeto cultural da escola — pesquisa, painel e muita cartolina.",
      },
      {
        kind: "photo",
        src: "/media/laura-vicuna-3.jpg",
        w: 1217,
        h: 904,
        alt: "Henrique tocando violão no auditório enquanto uma colega canta ao microfone.",
        caption: "Violão no auditório",
        detail: "Apresentação musical na escola. Palco pequeno, lição grande.",
      },
    ],
  },

  {
    id: "2022",
    period: "2022",
    short: "2022",
    kicker: "Chegada ao IFRO",
    title: "O primeiro título",
    accent: "#22d3ee",
    summary:
      "Entrei no Técnico em Informática do IFRO Campus Porto Velho Calama. No mesmo ano, o vôlei masculino do campus conquistou o JIFRO pela primeira vez na história — e eu estava em quadra.",
    facts: [
      "Início do Técnico em Informática · IFRO Calama",
      "JIFRO 2022 — 1º lugar, primeiro título do campus no vôlei masculino",
      "JIF Nacional 2022 — eliminados nas quartas de final",
      "JOER — 2º lugar na etapa municipal e a 1ª ida do IFRO à etapa estadual",
    ],
    rail: [
      {
        kind: "photo",
        src: "/media/jics-2022.jpg",
        w: 1600,
        h: 1200,
        alt: "Turma de camiseta azul-clara do JICS reunida no ginásio, com um colega em fantasia inflável de dinossauro.",
        caption: "JICS 2022",
        detail:
          "Jogos Internos do Campus. A turma inteira no ginásio — e um T-rex inflável de mascote.",
      },
      {
        kind: "photo",
        src: "/media/joer-2022.jpg",
        w: 854,
        h: 655,
        alt: "Equipe de vôlei do IFRO posando em quadra durante o JOER.",
        caption: "JOER 2022",
        detail:
          "Jogos Escolares de Rondônia: 2º lugar na etapa municipal e a primeira classificação do IFRO para a etapa estadual.",
      },
      {
        kind: "note",
        label: "JIFRO 2022",
        title: "Campeão estadual",
        text: "O primeiro título de vôlei masculino da história do Campus Calama.",
      },
      {
        kind: "photo",
        src: "/media/jif-nacional-2022.jpg",
        w: 1080,
        h: 828,
        alt: "Equipe de vôlei do IFRO em quadra durante o JIF Nacional de 2022.",
        caption: "JIF Nacional 2022",
        detail:
          "Sem etapa regional naquele ano: fomos direto ao nacional e caímos nas quartas de final.",
      },
    ],
  },

  {
    id: "2023",
    period: "2023",
    short: "2023",
    kicker: "Expansão",
    title: "Suporte, pesquisa e o rio",
    accent: "#34d399",
    summary:
      "O ano em que a técnica saiu da sala de aula. Estágio na CGTI dando suporte a professores e servidores, bicampeonato no JIFRO, o título rondoniense sub-19 e uma visita técnica ao Distrito de Calama que mudou minha noção de território.",
    facts: [
      "Estágio na CGTI/IFRO — suporte técnico a servidores e docentes",
      "JIFRO 2023 — bicampeão estadual",
      "JIF Regional 2023 — eliminados na semifinal",
      "Campeonato Rondoniense Sub-19 — campeão",
      "Visita técnica ao Distrito de Calama (projeto integrador)",
      "Participação na pesquisa de mestrado ProfEPT de Daniele Severo da Silva",
    ],
    rail: [
      {
        kind: "photo",
        src: "/media/jifro-estadual-2023.jpg",
        w: 825,
        h: 825,
        alt: "Equipe de vôlei do IFRO com uniforme vinho, posando em quadra com o técnico.",
        caption: "JIFRO 2023",
        detail: "Bicampeões estaduais. O time já sabia o caminho de volta ao pódio.",
      },
      {
        kind: "photo",
        src: "/media/jif-regional-2023.jpg",
        w: 1200,
        h: 1600,
        alt: "Delegação do IFRO em frente ao painel do Instituto Federal do Amazonas.",
        caption: "JIF Regional 2023",
        detail: "Etapa regional no Amazonas. Paramos na semifinal.",
      },
      {
        kind: "photo",
        src: "/media/rondoniense-sub19-2023.jpg",
        w: 1200,
        h: 1600,
        alt: "Equipe de vôlei com medalhas e troféu de campeão da 1ª divisão sub-19 de Rondônia.",
        caption: "Rondoniense Sub-19",
        detail: "Campeão estadual sub-19 — medalha na boca, troféu no chão da quadra.",
      },
      {
        kind: "photo",
        src: "/media/jics-2023.jpg",
        w: 1296,
        h: 730,
        alt: "Turma de camiseta azul reunida à noite durante os Jogos Internos do Campus.",
        caption: "JICS 2023",
        detail: "Os Jogos Internos do Campus — o que mais me marcou fora de quadra.",
      },
      {
        kind: "note",
        label: "Projeto integrador",
        title: "Distrito de Calama",
        text: "Entrevistas com moradores, diagnóstico da sala de informática da EEEFM General Osório e práticas esportivas com os estudantes locais.",
      },
      {
        kind: "photo",
        src: "/media/calama-1.jpg",
        w: 1200,
        h: 1600,
        alt: "Pessoas sentadas no convés de um barco olhando a margem do rio.",
        caption: "A caminho de Calama",
        detail: "Horas de barco rio abaixo até o distrito.",
      },
      {
        kind: "photo",
        src: "/media/calama-3.jpg",
        w: 1200,
        h: 1600,
        alt: "Tela de uma câmera Canon exibindo a turma dentro do rio, com árvores ao fundo.",
        caption: "Rio Maicimirim",
        detail: "Cerca de 6 km de caminhada do distrito até o rio. Valeu cada passo.",
      },
      {
        kind: "photo",
        src: "/media/calama-4.jpg",
        w: 739,
        h: 1600,
        alt: "Margem do rio na Amazônia com um banco de areia e mata ao fundo.",
        caption: "Beira do rio",
        detail: "A paisagem que só existe quando se sai da capital.",
      },
      {
        kind: "photo",
        src: "/media/calama-2.jpg",
        w: 1200,
        h: 1600,
        alt: "Vista do rio emoldurada por árvores da mata amazônica.",
        caption: "Amazônia de perto",
        detail: "Infraestrutura, distância e território deixaram de ser abstração.",
      },
      {
        kind: "photo",
        src: "/media/calama-turma.jpg",
        w: 1296,
        h: 864,
        alt: "Turma do 3º ano de Informática reunida no convés do barco ao pôr do sol, segurando a bandeira da turma.",
        caption: "3º Info no convés",
        detail: "A turma inteira e a bandeira, no fim da viagem.",
      },
    ],
  },

  {
    id: "2024",
    period: "2024",
    short: "2024",
    kicker: "Tricampeonato e diploma",
    title: "O fim de um ciclo",
    accent: "#60a5fa",
    summary:
      "Terceiro título consecutivo no JIFRO e a formatura do Técnico em Informática. Três anos, três primeiros lugares — e um diploma que fecha o capítulo do Ensino Médio.",
    facts: [
      "JIFRO 2024 — tricampeão estadual",
      "Sem etapas regional e nacional naquele ano",
      "Formatura do Técnico em Informática · IFRO Calama",
    ],
    rail: [
      {
        kind: "photo",
        src: "/media/jifro-2024.jpg",
        w: 900,
        h: 1600,
        alt: "Equipe de vôlei do IFRO em quadra durante o JIFRO 2024.",
        caption: "JIFRO 2024",
        detail: "Tricampeões. O título que consolidou o vôlei masculino do campus.",
      },
      {
        kind: "photo",
        src: "/media/jics-2024.jpg",
        w: 1600,
        h: 1200,
        alt: "Turma com uniforme branco e azul do JICS segurando a bandeira do 3º Info Matutino no ginásio.",
        caption: "JICS 2024",
        detail: "Último Jogos Internos como aluno do Ensino Médio.",
      },
      {
        kind: "photo",
        src: "/media/retrato-formatura.jpg",
        w: 1068,
        h: 1022,
        alt: "Retrato de Henrique sorrindo, de camisa polo preta.",
        caption: "Retrato de formatura",
        detail: "Ensaio da turma de 2024.",
      },
      {
        kind: "photo",
        src: "/media/formatura-beca.jpg",
        w: 1066,
        h: 1600,
        alt: "Henrique de beca e capelo azul e preto, segurando o canudo.",
        caption: "Técnico em Informática",
        detail: "Beca, capelo e canudo — formado pelo IFRO Campus Porto Velho Calama.",
      },
      {
        kind: "photo",
        src: "/media/formatura-turma.jpg",
        w: 1600,
        h: 1068,
        alt: "Registro da formatura da turma de 2024.",
        caption: "Formatura 2024",
        detail: "Um grande marco na vida acadêmica e pessoal.",
      },
    ],
  },

  {
    id: "2025",
    period: "2025",
    short: "2025",
    kicker: "Graduação",
    title: "Novos campos",
    accent: "#a78bfa",
    summary:
      "Ingresso em Análise e Desenvolvimento de Sistemas na mesma instituição. Segunda fase da Olimpíada Brasileira de Informática, uma passagem pelo CENSIPAM e o início do estágio no Tribunal de Justiça de Rondônia.",
    facts: [
      "Início da graduação em Análise e Desenvolvimento de Sistemas · IFRO Calama",
      "Olimpíada Brasileira de Informática — classificado para a 2ª fase",
      "JIFRO 2025 — 2º lugar, já pela graduação",
      "Estágio no CENSIPAM",
      "Início do estágio no TJRO — Gabinete da Secretaria de Gestão de Pessoas",
    ],
    rail: [
      {
        kind: "note",
        label: "Graduação",
        title: "Análise e Desenvolvimento de Sistemas",
        text: "De volta ao IFRO Calama, agora no ensino superior.",
      },
      {
        kind: "photo",
        src: "/media/jifro-2025.jpg",
        w: 1067,
        h: 1600,
        alt: "Equipe de vôlei do IFRO em quadra durante o JIFRO 2025.",
        caption: "JIFRO 2025",
        detail: "2º lugar — o primeiro JIFRO disputado pela graduação.",
      },
      {
        kind: "note",
        label: "OBI",
        title: "2ª fase da Olimpíada Brasileira de Informática",
        text: "Algoritmos, lógica e tempo cronometrado.",
      },
      {
        kind: "note",
        label: "Estágio",
        title: "Tribunal de Justiça de Rondônia",
        text: "Gabinete da Secretaria de Gestão de Pessoas (SGP). Estágio remunerado, em curso.",
      },
    ],
  },

  {
    id: "2026",
    period: "2026",
    short: "2026",
    kicker: "Agora",
    title: "Calama Devs e o INPI",
    accent: "#fb7185",
    summary:
      "4º período de ADS. Pelo Calama Devs, o sistema RIF virou registro de programa de computador no INPI. Em paralelo, sigo no TJRO e no projeto de educação intercultural com a comunidade Pupunha, do povo Parintintin.",
    facts: [
      "4º período de Análise e Desenvolvimento de Sistemas",
      "Registro de Programa de Computador no INPI — RIF, processo BR512026003957-6",
      "Calama Devs — em processo de transformação em Empresa Júnior",
      "Projeto de visita técnica e educação intercultural · comunidade Pupunha (Humaitá/AM)",
    ],
    rail: [
      {
        kind: "photo",
        src: "/media/calama-devs-equipe-2.jpg",
        w: 1600,
        h: 1200,
        alt: "Equipe do projeto Calama Devs reunida.",
        caption: "Equipe Calama Devs",
        detail: "Ação de extensão do curso de ADS do IFRO Calama.",
      },
      {
        kind: "note",
        label: "INPI · BR512026003957-6",
        title: "RIF — Gestão de Refeições do IFRO",
        text: "Certificado de Registro de Programa de Computador, expedido em 09/06/2026 e válido por 50 anos.",
        highlight: true,
      },
      {
        kind: "photo",
        src: "/media/calama-devs-equipe-1.jpg",
        w: 960,
        h: 1280,
        alt: "Integrantes do projeto Calama Devs.",
        caption: "Desenvolvimento colaborativo",
        detail: "Metodologias ágeis aplicadas a demandas reais do campus e da comunidade.",
      },
      {
        kind: "photo",
        src: "/media/visita-tecnica-pupunha.jpg",
        w: 1158,
        h: 555,
        alt: "Estudantes do IFRO e moradores da comunidade Pupunha reunidos ao ar livre, acenando.",
        caption: "Comunidade Pupunha",
        detail:
          "Visita técnica como estratégia pedagógica da educação intercultural, com estudantes Parintintin em Humaitá/AM.",
      },
    ],
  },
];
