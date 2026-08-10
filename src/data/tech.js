import {
  siCss,
  siGit,
  siHtml5,
  siJavascript,
  siJquery,
  siMysql,
  siPhp,
  siReact,
} from "simple-icons";

/**
 * Só entram aqui os itens que têm marca própria. O resto ("Metodologias
 * ágeis", "Trabalho em equipe"…) não é tecnologia com logo — continua em
 * texto, e é isso que separa os dois formatos de chip.
 */
const BRANDS = {
  HTML: siHtml5,
  CSS: siCss,
  JavaScript: siJavascript,
  React: siReact,
  jQuery: siJquery,
  PHP: siPhp,
  MySQL: siMysql,
  Git: siGit,
};

export function brandOf(label) {
  const icon = BRANDS[label];
  if (!icon) return null;
  return { title: icon.title, path: icon.path, hex: `#${icon.hex}` };
}
