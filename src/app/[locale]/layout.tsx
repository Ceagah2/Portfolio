import { DocumentShell } from "@/app/document-shell";
import { LocaleSwitcher } from "@/components/shared/language";
import { ThemeSwitcher } from "@/components/shared/theme-switcher";
import {
  locales,
  translate,
  isLocale,
  home,
  languages,
} from "@/lib/i18n/catalog";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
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
export default async function Layout({
  params,
  children,
}: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = translate(locale);
  return (
    <DocumentShell locale={locale}>
      <header className="mx-auto flex w-[89%] max-w-[1160px] flex-wrap items-center justify-end gap-3 pt-5">
        <ThemeSwitcher
          labels={{
            theme: t("theme"),
            light: t("light"),
            dark: t("dark"),
            system: t("system"),
          }}
        />
        <LocaleSwitcher locale={locale} label={t("language")} />
      </header>
      {children}
    </DocumentShell>
  );
}
