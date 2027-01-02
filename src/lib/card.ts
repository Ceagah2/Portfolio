import type { Metadata } from "next";
import type { Locale } from "./i18n/catalog";
import { tr } from "./portfolio";

export const cardRoutes = tr("/card/", "/en/card/", "/es/card/");
export const cardProfile = {
  name: "Carlos Ceagah",
  role: "Front-end & Mobile",
  logo: "/favicon-192.png",
  vcard: "/carlos-ceagah.vcf",
  linkedin: "https://www.linkedin.com/in/carlosceagah/",
  github: "https://github.com/Ceagah2",
};
export const cardCopy = {
  title: tr("Cartão de visita", "Business card", "Tarjeta de visita"),
  description: tr(
    "Desenvolvo interfaces para a web e para o celular.",
    "I build interfaces for the web and mobile.",
    "Desarrollo interfaces para la web y el móvil.",
  ),
  save: tr("Salvar contato", "Save contact", "Guardar contacto"),
  portfolio: tr(
    "Explorar portfólio",
    "Explore portfolio",
    "Explorar portafolio",
  ),
  contact: tr("Entrar em contato", "Get in touch", "Ponte en contacto"),
};
export function cardMetadata(locale: Locale): Metadata {
  return {
    title: cardProfile.name + " · " + cardCopy.title[locale] + " | ceagah.dev",
    description: cardCopy.description[locale],
    metadataBase: new URL("https://ceagah.dev"),
    robots: { index: false, follow: false },
    alternates: { canonical: cardRoutes[locale] },
  };
}
