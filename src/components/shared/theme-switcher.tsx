"use client";
import { useSyncExternalStore } from "react";
import { Sun, Moon, Monitor } from "lucide-react";
import { type Theme, themeKey } from "@/lib/theme";
import { HeroArt } from "./hero-art";

const options = [
  ["light", Sun],
  ["dark", Moon],
  ["system", Monitor],
] as const;
const change = "ceagah:theme";
function subscribe(callback: () => void) {
  window.addEventListener(change, callback);
  return () => window.removeEventListener(change, callback);
}
function read(): Theme {
  const t = document.documentElement.dataset.theme;
  return t === "light" || t === "dark" ? t : "system";
}
function choose(value: Theme) {
  document.documentElement.dataset.theme = value;
  try {
    localStorage.setItem(themeKey, value);
  } catch {
    /* A escolha ainda funciona na aba atual. */
  }
  window.dispatchEvent(new Event(change));
}
export function useTheme() {
  return useSyncExternalStore(subscribe, read, () => null);
}

export function ThemeSwitcher({
  labels,
}: {
  labels: Record<Theme | "theme", string>;
}) {
  const current = useTheme();
  return (
    <div className="flex min-h-14">
      {current && (
        <fieldset className="flex flex-wrap items-center rounded-2xl border border-border bg-muted p-1">
          <legend className="sr-only">{labels.theme}</legend>
          {options.map(([value, Icon]) => (
            <label key={value} className="cursor-pointer">
              <input
                type="radio"
                name="theme"
                value={value}
                checked={current === value}
                onChange={() => choose(value)}
                className="peer sr-only"
              />
              <span className="flex min-h-11 items-center gap-1.5 rounded-xl px-2 text-sm text-muted-foreground peer-checked:bg-primary peer-checked:font-bold peer-checked:text-primary-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-ring sm:px-4">
                <Icon size={16} aria-hidden />
                {labels[value]}
              </span>
            </label>
          ))}
        </fieldset>
      )}
    </div>
  );
}
export function ThemedHero({ alt }: { alt: string }) {
  const theme = useTheme();
  if (!theme)
    return (
      <div className="aspect-video">
        <noscript>
          <HeroArt alt={alt} />
        </noscript>
      </div>
    );
  return <HeroArt alt={alt} theme={theme} />;
}

export function Scene({
  name,
  alt,
}: {
  name: "career" | "lab" | "writings" | "closing";
  alt: string;
}) {
  const theme = useTheme();
  const aspect =
    name === "writings" || name === "closing"
      ? "aspect-[3.55]"
      : "aspect-video";
  const art = (
    <picture>
      {(!theme || theme === "system") && (
        <source
          media="(prefers-color-scheme: dark)"
          srcSet={"/images/" + name + "-dark.webp"}
        />
      )}
      <img
        className={"w-full object-cover rounded-2xl " + aspect}
        src={
          "/images/" + name + (theme === "dark" ? "-dark" : "-light") + ".webp"
        }
        width={900}
        height={506}
        loading="lazy"
        alt={alt}
      />
    </picture>
  );
  return theme ? (
    art
  ) : (
    <div className={aspect}>
      <noscript>{art}</noscript>
    </div>
  );
}
