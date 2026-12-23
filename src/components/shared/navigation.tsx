import { ArrowUp, Menu } from "lucide-react";
import { home, translate, type Locale } from "@/lib/i18n/catalog";
import { navigation, sections } from "@/lib/i18n/navigation";
import { Disclosure, LocaleSwitcher } from "./language";
import { ThemeSwitcher } from "./theme-switcher";
import { tr } from "@/lib/portfolio";
type Props = { locale: Locale; routes?: Record<Locale, string> };
const width = "mx-auto w-[89%] max-w-[1160px]";
function Brand({ locale }: Props) {
  return (
    <a
      className="inline-flex min-h-11 items-center text-2xl font-bold tracking-tight"
      aria-label={"ceagah.dev · " + navigation[locale].start}
      href={home(locale)}
    >
      ceagah<span className="text-primary">.dev</span>
    </a>
  );
}
function Links({ locale, routes }: Props) {
  return (
    <>
      {sections.map((id) => (
        <a
          key={id}
          className="flex min-h-11 items-center rounded-lg px-2.5 text-base hover:bg-muted hover:text-primary"
          href={(routes ? home(locale) : "") + "#" + id}
        >
          {navigation[locale][id]}
        </a>
      ))}
    </>
  );
}
export function SiteHeader({ locale, routes }: Props) {
  const n = navigation[locale],
    t = translate(locale);
  return (
    <>
      <a
        href="#content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-primary focus:p-3 focus:text-primary-foreground"
      >
        {n.skip}
      </a>
      <header
        id="top"
        tabIndex={-1}
        className={
          width +
          " flex flex-wrap items-center justify-between gap-3 border-b border-border py-4"
        }
      >
        <Brand locale={locale} />
        <nav aria-label={n.main} className="hidden xl:flex">
          <Links routes={routes} locale={locale} />
        </nav>
        <nav aria-label={n.main} className="xl:hidden">
          <Disclosure
            label={n.menu}
            trigger={
              <>
                <Menu size={18} aria-hidden />
                {n.menu}
              </>
            }
          >
            <Links routes={routes} locale={locale} />
          </Disclosure>
        </nav>
        <div className="flex w-full flex-wrap items-center justify-end gap-2 sm:w-auto">
          <ThemeSwitcher
            labels={{
              theme: t("theme"),
              light: t("light"),
              dark: t("dark"),
              system: t("system"),
            }}
          />
          <LocaleSwitcher
            routes={routes}
            locale={locale}
            label={t("language")}
          />
        </div>
      </header>
    </>
  );
}
export function SiteFooter({ locale, routes }: Props) {
  const n = navigation[locale];

  const signature = tr(
    "Uma xícara de café e algumas linhas de comando.",
    "A cup of coffee and a few command lines.",
    "Una taza de café y unas líneas de comandos.",
  )[locale];

  return (
    <footer className={width + " border-t border-border py-8"}>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <div className="flex flex-col gap-1">
          <Brand locale={locale} />

          <p className="text-sm italic text-muted-foreground">{signature}</p>
        </div>

        <nav aria-label={n.footer} className="flex flex-wrap">
          <Links routes={routes} locale={locale} />
        </nav>

        <a
          className="inline-flex min-h-11 items-center gap-2 text-primary"
          href="#top"
        >
          {n.top}
          <ArrowUp size={16} aria-hidden />
        </a>
      </div>
    </footer>
  );
}
