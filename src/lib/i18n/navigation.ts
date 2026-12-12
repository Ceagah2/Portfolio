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
> & { notes: Record<Section, string> };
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
      contact:
        "Tem uma oportunidade em mente, quer me convidar para uma palestra ou ficou curioso sobre algum projeto?",
      projects: "Veylis, Ascension e a construção do próprio ceagah.dev.",
      career:
        "Minha experiência com interfaces para a web e aplicativos móveis.",
      lab: "Experimentos de tecnologia e jogos que faço fora do expediente.",
      writing:
        "Reflexões sobre carreira, tecnologia e os bastidores das minhas palestras.",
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
      contact:
        "Have a role in mind, a speaking invitation or a question about a project?",
      projects: "Veylis, Ascension and the making of ceagah.dev.",
      career: "My experience building interfaces for the web and mobile apps.",
      lab: "Technology and gaming experiments in my spare time.",
      writing: "Thoughts on careers, technology and how I prepare my talks.",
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
      contact:
        "¿Tienes una oportunidad, una invitación para dar una charla o una pregunta sobre un proyecto?",
      projects: "Veylis, Ascension y el desarrollo de ceagah.dev.",
      career: "Mi experiencia creando interfaces web y aplicaciones móviles.",
      lab: "Experimentos con tecnología y videojuegos en mi tiempo libre.",
      writing:
        "Reflexiones sobre carrera, tecnología y cómo preparo mis charlas.",
    },
  },
};
