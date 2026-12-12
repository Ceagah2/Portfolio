import type { Locale } from "./catalog";
export const sections = [
  "projects",
  "career",
  "lab",
  "writing",
  "contact",
] as const;
type Section = (typeof sections)[number];
type Labels = Record<
  Section | "skip" | "main" | "footer" | "menu" | "top" | "start",
  string
> & { notes: Record<Exclude<Section, "contact">, string> };
export const navigation: Record<Locale, Labels> = {
  "pt-br": {
    skip: "Pular para o conteúdo",
    main: "Principal",
    footer: "Rodapé",
    menu: "Menu",
    top: "Voltar ao topo",
    start: "Início",
    projects: "Projetos",
    career: "Trajetória",
    lab: "Lab",
    writing: "Escritos",
    contact: "Contato",
    notes: {
      projects: "Veylis, Ascension e a construção do próprio ceagah.dev.",
      career:
        "Minha experiência com interfaces para a web e aplicativos móveis.",
      lab: "Experimentos de tecnologia e jogos que faço fora do expediente.",
      writing:
        "Bastidores da palestra “Procurar o seu emprego também é um emprego”.",
    },
  },
  en: {
    skip: "Skip to content",
    main: "Main",
    footer: "Footer",
    menu: "Menu",
    top: "Back to top",
    start: "Home",
    projects: "Projects",
    career: "Career",
    lab: "Lab",
    writing: "Writing",
    contact: "Contact",
    notes: {
      projects: "Veylis, Ascension and the making of ceagah.dev.",
      career: "My experience building interfaces for the web and mobile apps.",
      lab: "Technology and gaming experiments in my spare time.",
      writing:
        "Behind the scenes of my talk “Looking for a job is a job in itself”.",
    },
  },
  es: {
    skip: "Saltar al contenido",
    main: "Principal",
    footer: "Pie de página",
    menu: "Menú",
    top: "Volver arriba",
    start: "Inicio",
    projects: "Proyectos",
    career: "Trayectoria",
    lab: "Lab",
    writing: "Escritos",
    contact: "Contacto",
    notes: {
      projects: "Veylis, Ascension y el desarrollo de ceagah.dev.",
      career: "Mi experiencia creando interfaces web y aplicaciones móviles.",
      lab: "Experimentos con tecnología y videojuegos en mi tiempo libre.",
      writing: "Cómo preparo mi charla “Buscar trabajo también es un trabajo”.",
    },
  },
};
