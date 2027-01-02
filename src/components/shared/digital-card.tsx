import Image from "next/image";
import {
  ArrowDownToLine,
  BriefcaseBusiness,
  ChevronRight,
  CodeXml,
  Laptop,
  Mail,
  Moon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cardCopy, cardProfile, cardRoutes } from "@/lib/card";
import { home, translate, type Locale } from "@/lib/i18n/catalog";
import { navigation } from "@/lib/i18n/navigation";
import { url } from "@/lib/portfolio";
import { Disclosure, LocaleSwitcher } from "./language";
import { ThemeSwitcher } from "./theme-switcher";

export function DigitalCard({ locale }: { locale: Locale }) {
  const t = translate(locale);
  const n = navigation[locale];
  const links = [
    { href: home(locale), text: cardCopy.portfolio[locale], icon: Laptop },
    { href: cardProfile.linkedin, text: "LinkedIn", icon: BriefcaseBusiness },
    { href: cardProfile.github, text: "GitHub", icon: CodeXml },
    {
      href: url(locale, "contact"),
      text: cardCopy.contact[locale],
      icon: Mail,
    },
  ];

  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:p-3 focus:text-primary-foreground"
      >
        {n.skip}
      </a>
      <header className="wrap flex flex-wrap items-center justify-between gap-2 border-b border-border py-4">
        <a
          className="inline-flex min-h-11 items-center gap-2 font-bold tracking-tight"
          aria-label={"ceagah.dev · " + n.start}
          href={home(locale)}
        >
          <Image
            src={cardProfile.logo}
            width={32}
            height={32}
            alt=""
            className="rounded-full"
          />
          <span>
            ceagah<span className="text-primary">.dev</span>
          </span>
        </a>
        <div className="flex flex-wrap items-center gap-2">
          <LocaleSwitcher
            routes={cardRoutes}
            locale={locale}
            label={t("language")}
          />
          <Disclosure
            label={t("theme")}
            trigger={<Moon size={18} aria-hidden />}
          >
            <ThemeSwitcher
              labels={{
                theme: t("theme"),
                light: t("light"),
                dark: t("dark"),
                system: t("system"),
              }}
            />
          </Disclosure>
        </div>
      </header>
      <main
        id="content"
        tabIndex={-1}
        className="wrap flex flex-1 flex-col items-center justify-center py-8 sm:py-10"
      >
        <div className="w-full max-w-[30rem]">
          <div className="text-center">
            <Image
              src={cardProfile.logo}
              width={96}
              height={96}
              alt=""
              className="mx-auto size-20 rounded-full sm:size-24"
            />
            <h1 className="mt-4 text-3xl leading-tight font-bold tracking-tight sm:text-4xl">
              {cardProfile.name}
            </h1>
            <p className="mt-1 text-lg font-bold text-primary sm:text-xl">
              {cardProfile.role}
            </p>
            <p className="mt-2 text-base text-muted-foreground">
              {cardCopy.description[locale]}
            </p>
          </div>
          <div className="mt-7 grid gap-2.5">
            <Button asChild className="min-h-12">
              <a href={cardProfile.vcard} download>
                <ArrowDownToLine size={20} aria-hidden />
                {cardCopy.save[locale]}
              </a>
            </Button>
            {links.map(({ href, text, icon: Icon }) => (
              <Button
                key={href}
                asChild
                variant="outline"
                className="min-h-12 justify-start border-border bg-muted/30 px-4 text-left text-foreground"
              >
                <a href={href}>
                  <Icon size={20} aria-hidden className="shrink-0" />
                  <span className="flex-1">{text}</span>
                  <ChevronRight size={18} aria-hidden className="shrink-0" />
                </a>
              </Button>
            ))}
          </div>
        </div>
      </main>
      <footer className="wrap border-t border-border py-4 text-center text-sm text-muted-foreground">
        ceagah.dev
      </footer>
    </div>
  );
}
