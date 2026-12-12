export function HeroArt({
  alt,
  theme = "system",
}: {
  alt: string;
  theme?: "light" | "dark" | "system";
}) {
  const fallback = theme === "dark" ? "dark" : "light";
  const sizes = "(min-width: 1300px) 812px, (min-width: 768px) 63vw, 89vw";
  const sources = (mode: string, ext: string) =>
    [640, 1200].map((w) => `/images/hero-${mode}-${w}.${ext} ${w}w`).join(", ");
  return (
    <picture>
      {theme === "system" &&
        ["avif", "webp"].map((fmt) => (
          <source
            key={fmt}
            type={"image/" + fmt}
            media="(prefers-color-scheme: dark)"
            sizes={sizes}
            srcSet={sources("dark", fmt)}
          />
        ))}
      <source
        type="image/avif"
        sizes={sizes}
        srcSet={sources(fallback, "avif")}
      />
      {/* picture seleciona o formato e o recorte estático antes da hidratação. */}
      <img
        className="block aspect-video w-full rounded-2xl object-cover"
        src={`/images/hero-${fallback}-640.webp`}
        srcSet={sources(fallback, "webp")}
        sizes={sizes}
        width={640}
        height={360}
        alt={alt}
        fetchPriority="high"
      />
    </picture>
  );
}
