import { home, type Locale } from "./i18n/catalog";
export const tr = (pt: string, en: string, es: string) => ({
  "pt-br": pt,
  en,
  es,
});
export const paths = {
  projects: tr("projetos", "projects", "proyectos"),
  career: tr("trajetoria", "career", "trayectoria"),
  lab: tr("lab", "lab", "lab"),
  writing: tr("escritos", "writings", "escritos"),
  contact: tr("contato", "contact", "contacto"),
};
export type Collection = keyof typeof paths;
export function url(locale: Locale, key: Collection, slug = "") {
  return home(locale) + paths[key][locale] + "/" + (slug ? slug + "/" : "");
}
export const projects = [
  {
    id: "veylis",
    name: "Veylis",
    tag: "React Native · NestJS",
    alt: tr(
      "Cartas de tarô sob luz dourada",
      "Tarot cards in golden light",
      "Cartas de tarot bajo una luz dorada",
    ),
    summary: tr(
      "Um espaço para refletir com o tarô e revisitar leituras com outra perspectiva.",
      "A place to reflect with tarot and come back to readings with fresh eyes.",
      "Un espacio para reflexionar con el tarot y volver a las lecturas con otra mirada.",
    ),
  },
  {
    id: "ascension",
    name: "Ascension",
    tag: "React Native · Expo",
    alt: tr(
      "Ascension em um celular sobre obsidiana",
      "Ascension on a phone resting on obsidian",
      "Ascension en un móvil sobre obsidiana",
    ),
    summary: tr(
      "Desafios para tirar o primeiro hábito do papel e voltar à rotina depois de uma pausa.",
      "Challenges to start a daily habit and pick it back up after a break.",
      "Retos para empezar un hábito diario y retomarlo tras una pausa.",
    ),
  },
  {
    id: "ceagah",
    name: "ceagah.dev",
    tag: "Next.js · Tailwind CSS",
    alt: tr(
      "Página do portfólio no monitor central",
      "Portfolio homepage on the central monitor",
      "Portafolio en el monitor central",
    ),
    summary: tr(
      "O próprio site que você está lendo. Como reuni projetos, carreira e escritos em três idiomas.",
      "The site you’re reading. How I brought projects, work and writing together in three languages.",
      "El sitio que estás leyendo. Cómo reuní proyectos, trayectoria y escritos en tres idiomas.",
    ),
  },
];
export const features = [
  {
    key: "career",
    art: "career",
    title: tr("Entre a web e o mobile", "Career", "Entre la web y el móvil"),
    action: tr("Ver trajetória", "Explore my career", "Ver trayectoria"),
    alt: tr(
      "Caderno com um mapa de caminhos ao lado de uma bússola",
      "Notebook with a route map beside a compass",
      "Cuaderno con un mapa de rutas junto a una brújula",
    ),
  },
  {
    key: "lab",
    art: "lab",
    title: tr("Fora do expediente", "After hours", "Fuera del trabajo"),
    action: tr("Explorar o Lab", "Explore the Lab", "Explorar el Lab"),
    alt: tr(
      "Bancada com notebook, eletrônicos e console portátil",
      "Workbench with laptop, electronics and handheld console",
      "Mesa con portátil, electrónica y consola de mano",
    ),
  },
  {
    key: "writing",
    art: "writings",
    title: tr("Ideias no papel", "Ideas on paper", "Ideas en papel"),
    action: tr("Ver escritos", "Browse writing", "Ver escritos"),
    alt: tr(
      "Caderno aberto entre livros e uma janela",
      "Open notebook between books and a window",
      "Cuaderno abierto entre libros y una ventana",
    ),
  },
] as const;
