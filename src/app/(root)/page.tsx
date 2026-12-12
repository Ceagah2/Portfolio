import { LanguageLinks } from "@/components/shared/language";
export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-[89%] max-w-3xl flex-col justify-center">
      <h1 className="text-5xl font-bold tracking-tighter">
        ceagah<span className="text-primary">.dev</span>
      </h1>
      <p className="my-6">
        Escolha o idioma · <span lang="en">Choose your language</span> ·{" "}
        <span lang="es">Elige tu idioma</span>
      </p>
      <nav aria-label="Idiomas" className="flex flex-wrap gap-2 text-primary">
        <LanguageLinks />
      </nav>
    </main>
  );
}
