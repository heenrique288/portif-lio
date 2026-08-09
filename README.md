# Portfólio — Henrique José Ferreira dos Santos

Portfólio pessoal com narrativa em scroll: uma linha do tempo horizontal fixada,
cartões de projeto empilhados e cursor customizado.

## Rodando

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # gera dist/
npm run preview  # serve o build
npm run lint
```

## Como está organizado

```
public/media/            fotos já redimensionadas (máx. 1600px, JPEG q82)
src/
  data/
    timeline.js          eras da trajetória, fotos e legendas
    projects.js          projetos, experiências, formação, competências
    contact.js           e-mail e redes  ← preencha GitHub/LinkedIn
  hooks/
    useMediaQuery.js     media queries via useSyncExternalStore
    useActiveSection.js  destaque do item de menu da seção visível
  components/
    Hero / About / Timeline / Projects / Experience / Contact
    Cursor, Nav, Reveal, Lightbox
```

## Sistema de design

Derivado da skill **ui-ux-pro-max** (`Portfolio/Personal` → Motion-Driven +
Minimalism, com atmosfera Aurora UI e estrutura Storytelling-Driven).

- **Tipografia** — Space Grotesk (títulos) + DM Sans (texto)
- **Cor** — fundo escuro `#08080b`; cada era da trajetória tem seu acento
  (âmbar → ciano → esmeralda → azul → violeta → rosa)
- **Tokens** — todos em `src/index.css`

O acento é uma custom property registrada com `@property` como `<color>`, o que
permite animar a troca de cor entre eras: a onda, o brilho de fundo e os
detalhes de UI transicionam juntos.

## Animações

Rolagem suavizada por **Lenis**; animações por **Framer Motion**.

| Onde | O quê |
|---|---|
| Hero | revelação por caractere, 3 camadas de parallax, deriva pelo ponteiro |
| Trajetória | seção fixada; a rolagem vertical vira deslocamento horizontal |
| Trajetória | onda senoidal pontilhada que acende conforme avança |
| Trajetória | fotos alternadas acima/abaixo da onda, posicionadas sobre ela |
| Projetos | cartões empilhados em `sticky`, recuando conforme o próximo sobe |
| Contato | botão com atração magnética |
| Global | cursor com ponto + anel elástico e rótulos contextuais |

### Acessibilidade e fallbacks

- `prefers-reduced-motion: reduce` desliga Lenis, o cursor customizado, o
  parallax e o scroll horizontal — a trajetória vira uma lista vertical.
- Abaixo de 1000px a trajetória também usa a versão vertical; abaixo de 900px
  os projetos viram lista simples (o empilhamento só funciona enquanto o
  cartão couber na tela).
- Cursor customizado só em ponteiro preciso (`hover: hover and pointer: fine`).
- Fotos são botões: acessíveis por teclado, com legenda visível no `:focus-visible`.
- Lightbox fecha com `Esc` e navega com as setas.

## Antes de publicar

1. Preencha GitHub e LinkedIn em `src/data/contact.js` (estão como espaço
   reservado) e confirme o e-mail de contato.
2. Revise as legendas das fotos em `src/data/timeline.js`.
