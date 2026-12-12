import { createTranslator } from "next-intl";
export const locales = ["pt-br", "en", "es"] as const;
export type Locale = (typeof locales)[number];
export const languages = {
  "pt-br": { lang: "pt-BR", name: "Português", short: "PT" },
  en: { lang: "en", name: "English", short: "EN" },
  es: { lang: "es", name: "Español", short: "ES" },
};
export function isLocale(value: string): value is Locale {
  return locales.some((l) => l === value);
}
export const home = (locale: Locale) => "/" + locale + "/";
export function localizedPath(
  locale: Locale,
  slugs: Partial<Record<Locale, string>>,
) {
  const slug = slugs[locale];
  return slug ? home(locale) + slug + "/" : undefined;
}
const pt = {
  title: "ceagah.dev — Além do Código",
  description:
    "Portfólio de Carlos Henrique, desenvolvedor front-end e mobile.",
  intro:
    "Portfólio em construção. Escolha o tema e o idioma no topo da página.",
  label: "Prévia / Design System",
  alt: "Carlos entre os monitores do estúdio, com o console na bancada.",
  explore: "Explorar componentes",
  preview: "Prévia",
  components: "Componentes de interface",
  theme: "Tema da página",
  light: "Claro",
  dark: "Escuro",
  system: "Sistema",
  language: "Idioma",
  themeQuestion: "Como testar o tema?",
  themeAnswer:
    "Escolha Claro ou Escuro para fixar o tema. Em Sistema, as cores e a ilustração acompanham as preferências do dispositivo.",
  keyboard: "Como navegar pelo teclado?",
  keys: "Use Tab para avançar, Shift + Tab para voltar e Enter para abrir cada seção.",
};
export type Messages = typeof pt;
const catalogs: Record<Locale, Messages> = {
  "pt-br": pt,
  en: {
    title: "ceagah.dev — Beyond the Code",
    description:
      "Portfolio of Carlos Henrique, front-end and mobile developer.",
    intro:
      "Portfolio under construction. Choose your theme and language at the top of the page.",
    label: "Preview / Design System",
    alt: "Carlos between studio monitors, with a game console on the desk.",
    explore: "Explore components",
    preview: "Preview",
    components: "Interface components",
    theme: "Page theme",
    light: "Light",
    dark: "Dark",
    system: "System",
    language: "Language",
    themeQuestion: "How do I test the theme?",
    themeAnswer:
      "Choose Light or Dark to keep a fixed theme. System adapts the colors and illustration to your device settings.",
    keyboard: "How do I navigate with a keyboard?",
    keys: "Use Tab to move forward, Shift + Tab to go back and Enter to open each section.",
  },
  es: {
    title: "ceagah.dev — Más allá del código",
    description:
      "Portafolio de Carlos Henrique, desarrollador front-end y móvil.",
    intro:
      "Portafolio en construcción. Elige el tema y el idioma en la parte superior de la página.",
    label: "Vista previa / Sistema de diseño",
    alt: "Carlos entre los monitores del estudio, con la consola sobre el escrwitorio.",
    explore: "Explorar componentes",
    preview: "Vista previa",
    components: "Componentes de interfaz",
    theme: "Tema de la página",
    light: "Claro",
    dark: "Oscuro",
    system: "Sistema",
    language: "Idioma",
    themeQuestion: "¿Cómo pruebo el tema?",
    themeAnswer:
      "Elige Claro u Oscuro para fijar el tema. Sistema adapta los colores y la ilustración a las preferencias de tu dispositivo.",
    keyboard: "¿Cómo navego con el teclado?",
    keys: "Usa Tab para avanzar, Mayús + Tab para volver y Enter para abrir cada sección.",
  },
};
export const translate = (locale: Locale) =>
  createTranslator({
    locale: languages[locale].lang,
    messages: catalogs[locale],
  });
