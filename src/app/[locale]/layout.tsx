import { DocumentShell } from "@/app/document-shell";
import { SiteHeader, SiteFooter } from "@/components/shared/navigation";

import { homeMetadata } from "@/app/home-metadata";
import { locales, isLocale } from "@/lib/i18n/catalog";
import { notFound } from "next/navigation";
export const dynamicParams = false;
export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}
type Props = { params: Promise<{ locale: string }> };
export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return homeMetadata(locale);
}
export default async function Layout({
  params,
  children,
}: Props & { children: React.ReactNode }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return (
    <DocumentShell locale={locale}>
      <SiteHeader locale={locale} />
      {children}
      <SiteFooter locale={locale} />
    </DocumentShell>
  );
}
