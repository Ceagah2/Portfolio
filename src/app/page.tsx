import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PageHero,
  SectionHeading,
  ExpandableContent,
} from "@/components/shared/editorial";
import { ThemedHero } from "@/components/shared/theme-switcher";
export default function Home() {
  return (
    <main className="mx-auto w-[89%] max-w-[1160px]">
      <PageHero
        label="Meta 03 / Temas"
        title={
          <>
            ceagah<span className="text-primary">.dev</span>
          </>
        }
        description="Portfólio em construção. Escolha o tema no topo da página."
        media={
          <ThemedHero alt="Carlos entre os monitores do estúdio, com o console na bancada." />
        }
      >
        <Button asChild>
          <a href="#componentes">
            Explorar componentes <ArrowDown size={18} aria-hidden />
          </a>
        </Button>
      </PageHero>
      <section className="border-t border-border py-12" id="componentes">
        <SectionHeading label="Prévia" title="Componentes de interface" />
        <div className="mt-6">
          <ExpandableContent summary="Como testar o tema?">
            Escolha Claro ou Escuro para fixar o tema. Em Sistema, as cores e a
            ilustração acompanham as preferências do dispositivo.
          </ExpandableContent>
          <ExpandableContent summary="Como navegar pelo teclado?">
            Use Tab para avançar, Shift + Tab para voltar e Enter para abrir
            cada seção.
          </ExpandableContent>
        </div>
      </section>
    </main>
  );
}
