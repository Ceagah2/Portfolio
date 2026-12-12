import { SiteHeader, SiteFooter } from "@/components/shared/navigation";
import { HomeContent } from "@/app/home-content";
import { isLocale } from "@/lib/i18n/catalog";
import { notFound } from "next/navigation";
export default async function Home({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <>
      <SiteHeader locale={locale} />
      <HomeContent locale={locale} />
      <SiteFooter locale={locale} />
    </>
  );
}
