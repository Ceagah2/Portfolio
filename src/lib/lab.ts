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
    state: "published",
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
    state: "published",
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
    state: "published",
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
    state: "published",
    topics: [
      tr("Infraestrutura", "Infrastructure", "Infraestructura"),
      tr("Acesso remoto", "Remote access", "Acceso remoto"),
    ],
    title: tr("Home Lab v0", "Home Lab v0", "Home Lab v0"),
    status: tr(
      "Acesso remoto validado",
      "Remote access validated",
      "Acceso remoto validado",
    ),
    body: tr(
      "O HomeDroid virou meu Home Lab v0: um Mac acessível pelo Windows e pelo Android, inclusive pelo 4G, como ponto de partida para reunir minhas ideias em um lugar próprio.",
      "HomeDroid became my Home Lab v0: a Mac accessible from Windows and Android, including over 4G, as a starting point for keeping my ideas in a place of my own.",
      "HomeDroid se convirtió en mi Home Lab v0: un Mac accesible desde Windows y Android, incluso por 4G, como punto de partida para reunir mis ideas en un lugar propio.",
    ),
  },
  {
    id: "once-upon-a-nightmare",
    slug: "once-upon-a-nightmare",
    state: "published",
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
