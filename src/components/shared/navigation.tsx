import { ArrowUp, Menu, ArrowUpRight } from "lucide-react";
import { home, translate, type Locale } from "@/lib/i18n/catalog";
import { navigation, sections } from "@/lib/i18n/navigation";
import { Disclosure, LocaleSwitcher } from "./language";
import { ThemeSwitcher } from "./theme-switcher";
type Props = { locale: Locale };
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
function Links({ locale }: Props) {
  return (
    <>
      {sections.map((id) => (
        <a
          key={id}
          className="flex min-h-11 items-center rounded-lg px-2.5 text-base hover:bg-muted hover:text-primary"
          href={"#" + id}
        >
          {navigation[locale][id]}
        </a>
      ))}
    </>
  );
}
export function SiteHeader({ locale }: Props) {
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
          <Links locale={locale} />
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
            <Links locale={locale} />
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
          <LocaleSwitcher locale={locale} label={t("language")} />
        </div>
      </header>
    </>
  );
}
export function SiteFooter({ locale }: Props) {
  const n = navigation[locale];
  return (
    <footer className={width + " border-t border-border py-8"}>
      <div className="flex flex-wrap items-center justify-between gap-5">
        <Brand locale={locale} />
        <nav aria-label={n.footer} className="flex flex-wrap">
          <Links locale={locale} />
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
export function SectionPreviews({ locale }: Props) {
  const n = navigation[locale];
  return (
    <div className="grid gap-x-12 md:grid-cols-2">
      {sections.map((id) => (
        <section
          id={id}
          tabIndex={-1}
          key={id}
          className="scroll-mt-6 border-t border-border py-8 last:col-span-full"
        >
          <h2 className="mb-3 text-3xl font-bold tracking-tight">{n[id]}</h2>
          {id === "contact" ? (
            <a
              className="inline-flex min-h-11 items-center gap-2 text-primary"
              href="https://github.com/Ceagah2"
            >
              GitHub <ArrowUpRight size={16} aria-hidden />
            </a>
          ) : (
            <p className="text-muted-foreground">{n.notes[id]}</p>
          )}
        </section>
      ))}
    </div>
  );
}
