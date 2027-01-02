import { notFound } from "next/navigation";
import { DigitalCard } from "@/components/shared/digital-card";
import { cardMetadata } from "@/lib/card";
import { isLocale } from "@/lib/i18n/catalog";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return cardMetadata(locale);
}

export default async function Card({ params }: Props) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <DigitalCard locale={locale} />;
}
