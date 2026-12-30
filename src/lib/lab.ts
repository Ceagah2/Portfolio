import { visible, type State } from "./publication";
import { tr, url } from "./portfolio";
import type { Locale } from "./i18n/catalog";
type Note = {
  id: string;
  slug?: string;
  state: State;
  featured?: boolean;
  topics: ReturnType<typeof tr>[];
  title: ReturnType<typeof tr>;
  status: ReturnType<typeof tr>;
  body: ReturnType<typeof tr>;
  url?: string;
  repositoryUrl?: string;
};
const web = tr("Web", "Web", "Web");
const interfaceTopic = tr("Interface", "Interface", "Interfaz");
const verified = tr("Testado", "Tested", "Probado");
const notes: Note[] = [
  {
    id: "raccoon-city-stories",
    slug: "raccoon-city-stories",
    state: "preview",
    featured: true,
    topics: [tr("Jogos", "Games", "Juegos")],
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
    id: "one-illustration-at-a-time",
    state: "preview",
    topics: [web, interfaceTopic],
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
    id: "keyboard-navigation",
    state: "preview",
    topics: [
      tr("Acessibilidade", "Accessibility", "Accesibilidad"),
      interfaceTopic,
    ],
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
  {
    id: "password-generator",
    slug: "password-generator",
    state: "published",
    featured: true,
    url: "https://password.ceagah.dev",
    topics: [web, tr("Segurança", "Security", "Seguridad")],
    title: tr("Password Generator", "Password Generator", "Password Generator"),
    status: tr("Concluído", "Completed", "Completado"),
    body: tr(
      "A geração acontece localmente no navegador, utilizando a Web Crypto API, sem recorrer a fontes de aleatoriedade menos seguras.",
      "Passwords are generated locally in the browser using the Web Crypto API, without falling back to less secure sources of randomness.",
      "Las contraseñas se generan localmente en el navegador mediante la Web Crypto API, sin recurrir a fuentes de aleatoriedad menos seguras.",
    ),
  },
  {
    id: "homedroid",
    slug: "homedroid",
    state: "preview",
    topics: [
      tr("Infraestrutura", "Infrastructure", "Infraestructura"),
      tr("Android", "Android", "Android"),
    ],
    title: tr("HomeDroid", "HomeDroid", "HomeDroid"),
    status: tr("Em estudo", "Exploring", "En estudio"),
    body: tr(
      "Um experimento para reaproveitar um smartphone Android antigo e conectar meus dispositivos em um ambiente doméstico de desenvolvimento remoto.",
      "An experiment in repurposing an old Android smartphone and connecting my devices in a home setup for remote development.",
      "Un experimento para reutilizar un smartphone Android antiguo y conectar mis dispositivos en un entorno doméstico de desarrollo remoto.",
    ),
  },
  {
    id: "once-upon-a-nightmare",
    slug: "once-upon-a-nightmare",
    state: "preview",
    topics: [
      tr("Animação", "Animation", "Animación"),
      tr("Narrativa", "Storytelling", "Narrativa"),
    ],
    title: tr(
      "Once Upon a Nightmare",
      "Once Upon a Nightmare",
      "Once Upon a Nightmare",
    ),
    status: tr("Em produção", "In production", "En producción"),
    body: tr(
      "Um experimento para produzir histórias curtas de suspense com JavaScript, React e Remotion, criando personagens e movimentos reutilizáveis.",
      "An experiment in making short suspense stories with JavaScript, React, and Remotion by building reusable characters and movements.",
      "Un experimento para producir historias cortas de suspense con JavaScript, React y Remotion, creando personajes y movimientos reutilizables.",
    ),
  },
];
export function labEntries() {
  const marker = process.env.TEST_DRAFT;
  const input = marker
    ? [
        ...notes,
        {
          ...notes[0],
          id: "test-draft",
          slug: "test-draft-" + marker,
          state: "draft" as const,
          body: tr(marker, marker, marker),
        },
      ]
    : notes;
  const entries = visible(input);
  if (new Set(entries.map((n) => n.id)).size !== entries.length)
    throw Error("Duplicate Lab experiment ID");
  return entries;
}

export function labNotes(l: Locale) {
  return labEntries().map((n) => ({
    id: n.id,
    title: n.title[l],
    body: n.body[l],
    topics: n.topics.map((topic) => topic[l]),
    featured: n.featured,
    status: n.status[l],
    path: n.slug ? url(l, "lab", n.slug) : undefined,
    url: n.url,
    repositoryUrl: n.repositoryUrl,
  }));
}
