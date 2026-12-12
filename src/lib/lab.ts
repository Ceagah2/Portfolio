import { tr } from "./portfolio";
import type { Locale } from "./i18n/catalog";
export type State = "draft" | "review" | "preview" | "published";
export function visible<T extends { state: State }>(
  entries: T[],
  preview = process.env.PORTFOLIO_PREVIEW === "1" ||
    process.env.NODE_ENV === "development",
) {
  return entries.filter(
    (e) => e.state === "published" || (preview && e.state === "preview"),
  );
}
type Note = {
  state: State;
  featured?: boolean;
  topic: ReturnType<typeof tr>;
  extra?: ReturnType<typeof tr>;
  title: ReturnType<typeof tr>;
  status: ReturnType<typeof tr>;
  body: ReturnType<typeof tr>;
};
const web = tr("Web", "Web", "Web");
const verified = tr("Testado", "Tested", "Probado");
const notes: Note[] = [
  {
    state: "preview",
    featured: true,
    topic: tr("Jogos", "Games", "Juegos"),
    title: tr(
      "Resident Evil · Raccoon City Stories",
      "Resident Evil · Raccoon City Stories",
      "Resident Evil · Raccoon City Stories",
    ),
    status: tr("Em estudo", "Exploring", "En estudio"),
    body: tr(
      "Um projeto de fã para explorar narrativa e design de jogos. O que muda quando a mesma cidade é vista por quem normalmente aparece por poucos segundos? Comecei traçando os caminhos de personagens secundários.",
      "A fan project exploring narrative and game design. How does the same city feel through the eyes of someone usually seen for just a few seconds? I started by mapping supporting characters’ journeys.",
      "Un proyecto de fan sobre narrativa y diseño de juegos. ¿Cómo cambia la ciudad si la vemos a través de quien suele aparecer unos segundos? Empecé trazando los recorridos de personajes secundarios.",
    ),
  },
  {
    state: "preview",
    topic: web,
    extra: tr("Interface", "Interface", "Interfaz"),
    status: verified,
    title: tr(
      "Uma ilustração por vez",
      "One illustration at a time",
      "Una ilustración a la vez",
    ),
    body: tr(
      "O tema salvo pode divergir do sistema. Reservei espaço para a imagem e conferi as requisições no navegador para detectar downloads das duas versões.",
      "The saved theme can differ from the system. I reserved space for the image and checked network requests for duplicate downloads.",
      "El tema guardado puede diferir del sistema. Reservé espacio para la imagen y revisé las solicitudes para detectar descargas duplicadas.",
    ),
  },
  {
    state: "preview",
    extra: tr("Interface", "Interface", "Interfaz"),
    topic: tr("Acessibilidade", "Accessibility", "Accesibilidad"),
    status: verified,
    title: tr(
      "Até onde dá para ir com Tab?",
      "How far can Tab take you?",
      "¿Hasta dónde se llega con Tab?",
    ),
    body: tr(
      "Guardei o mouse e percorri o menu. Ao pressionar Escape, o foco precisa voltar ao botão que abriu as opções para que a próxima tecla Tab tenha um destino previsível.",
      "I put the mouse away and explored the menu. Escape should return focus to the trigger so the next Tab has a predictable destination.",
      "Dejé el ratón y recorrí el menú. Escape debe devolver el foco al botón que abrió las opciones para que el siguiente Tab tenga un destino previsible.",
    ),
  },
];
export function labNotes(l: Locale) {
  return visible(notes).map((n) => ({
    title: n.title[l],
    body: n.body[l],
    topics: n.extra ? [n.topic[l], n.extra[l]] : [n.topic[l]],
    featured: n.featured,
    status: n.status[l],
  }));
}
