"use client";
import { Globe } from "lucide-react";
import { useEffect, useRef, useSyncExternalStore } from "react";
import { home, languages, locales, type Locale } from "@/lib/i18n/catalog";
import { sections } from "@/lib/i18n/navigation";
function subscribeHash(update: () => void) {
  window.addEventListener("hashchange", update);
  return () => window.removeEventListener("hashchange", update);
}
function currentSection() {
  const hash = window.location.hash;
  return [...sections, "work", "content", "top"].some((id) => hash === "#" + id)
    ? hash
    : "";
}
const key = "ceagah.locale";
function save(locale: Locale) {
  try {
    localStorage.setItem(key, locale);
  } catch {
    /* URL remains authoritative. */
  }
}
export function LanguageLinks({
  current,
  routes,
}: {
  current: Locale;
  routes?: Record<Locale, string>;
}) {
  const section = useSyncExternalStore(subscribeHash, currentSection, () => "");
  return (
    <>
      {locales.map((id) => (
        <a
          key={id}
          className="block min-h-11 rounded-lg px-4 py-3 hover:bg-muted aria-[current=page]:font-bold aria-[current=page]:text-primary"
          href={routes?.[id] ?? home(id) + section}
          hrefLang={languages[id].lang}
          lang={languages[id].lang}
          aria-current={id === current ? "page" : undefined}
          onClick={() => save(id)}
        >
          {languages[id].name}
        </a>
      ))}
    </>
  );
}
export function LocaleSwitcher({
  routes,
  locale,
  label,
}: {
  routes?: Record<Locale, string>;
  locale: Locale;
  label: string;
}) {
  return (
    <Disclosure
      label={
        languages[locale].short + " · " + label + " · " + languages[locale].name
      }
      trigger={
        <>
          <Globe size={18} aria-hidden />
          {languages[locale].short}
        </>
      }
    >
      <LanguageLinks routes={routes} current={locale} />
    </Disclosure>
  );
}
export function Disclosure({
  label,
  trigger,
  children,
}: {
  label: string;
  trigger: React.ReactNode;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    function close(e: Event) {
      if (
        e.target instanceof Node &&
        ref.current &&
        !ref.current.contains(e.target)
      )
        ref.current.open = false;
    }
    document.addEventListener("pointerdown", close);
    document.addEventListener("focusin", close);
    return () => {
      document.removeEventListener("pointerdown", close);
      document.removeEventListener("focusin", close);
    };
  }, []);
  return (
    <details
      ref={ref}
      onClick={(event) => {
        if (event.target instanceof Element && event.target.closest("a"))
          event.currentTarget.open = false;
      }}
      className="relative"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary
        className="flex min-h-11 cursor-pointer items-center gap-2 rounded-xl border border-border px-3 font-bold text-primary"
        aria-label={label}
      >
        {trigger}
      </summary>
      <div className="absolute right-0 z-20 mt-2 w-48 max-h-[65dvh] overflow-y-auto rounded-xl border border-border bg-background p-2 shadow-xl">
        {children}
      </div>
    </details>
  );
}
