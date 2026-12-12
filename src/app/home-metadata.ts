import {
  locales,
  translate,
  home,
  languages,
  type Locale,
} from "@/lib/i18n/catalog";
export function homeMetadata(locale: Locale) {
  const t = translate(locale);
  return {
    title: t("title"),
    description: t("description"),
    robots: { index: false, follow: false },
    metadataBase: new URL("https://ceagah.dev"),
    alternates: {
      canonical: home(locale),
      languages: {
        ...Object.fromEntries(
          locales.map((id) => [languages[id].lang, home(id)]),
        ),
        "x-default": "/",
      },
    },
  };
}
