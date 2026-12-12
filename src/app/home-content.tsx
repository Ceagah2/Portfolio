import { writings } from "@/lib/writing";
import { ArrowRight, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  PageHero,
  SectionHeading,
  ExpandableContent,
} from "@/components/shared/editorial";
import { ThemedHero, Scene } from "@/components/shared/theme-switcher";
import { ProjectGrid } from "@/components/shared/projects";
import { translate, type Locale } from "@/lib/i18n/catalog";
import { navigation } from "@/lib/i18n/navigation";
import { features, url, tr } from "@/lib/portfolio";
export function HomeContent({ locale: l }: { locale: Locale }) {
  const n = navigation[l];
  const latest = writings()[0];
  const work = tr("Como eu trabalho", "How I work", "Cómo trabajo")[l];
  return (
    <main id="content" tabIndex={-1} className="wrap home">
      <PageHero
        label="Front-end & mobile"
        title={
          <>
            {tr("Oi, eu sou o", "Hi, I’m", "Hola, soy")[l]}{" "}
            <span className="text-primary">Carlos.</span>
          </>
        }
        description={
          tr(
            "Desenvolvo interfaces para a web e para o celular. Aqui eu conto como as ideias viram produtos e o que aprendo pelo caminho.",
            "I build interfaces for the web and mobile. Here I share how ideas become products and what I learn along the way.",
            "Desarrollo interfaces web y móviles. Aquí cuento cómo las ideas se convierten en productos y qué aprendo en el camino.",
          )[l]
        }
        media={<ThemedHero alt={translate(l)("alt")} />}
      >
        <div className="flex flex-wrap gap-3">
          <Button asChild>
            <a href="#projects">
              {tr("Ver projetos", "View projects", "Ver proyectos")[l]}
              <ArrowDown size={17} aria-hidden />
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="#work">{work}</a>
          </Button>
        </div>
      </PageHero>
      <section id="projects" tabIndex={-1}>
        <SectionHeading
          label={n.projects}
          title={
            tr(
              "O que estou construindo",
              "What I’m building",
              "Lo que estoy construyendo",
            )[l]
          }
        />
        <ProjectGrid locale={l} />
        <a className="go mt-6" href={url(l, "projects")}>
          {tr("Todos os projetos", "All projects", "Todos los proyectos")[l]}{" "}
          <ArrowRight aria-hidden size={18} />
        </a>
      </section>
      <section id="work" tabIndex={-1} className="pair">
        <SectionHeadingBlock
          label={work}
          title={
            tr(
              "Da ideia ao teste",
              "From idea to test",
              "De la idea a la prueba",
            )[l]
          }
        />
        <div>
          <p className="mb-4">
            {
              tr(
                "Antes de abrir o editor, escrevo o que a pessoa precisa conseguir fazer e como vou verificar isso. É a base do Spec Driven Development (SDD).",
                "Before opening the editor, I write down what someone needs to do and how I’ll verify it. That’s the basis of Spec Driven Development (SDD).",
                "Antes de abrir el editor, escribo qué necesita hacer la persona y cómo lo voy a verificar. Es la base de Spec Driven Development (SDD).",
              )[l]
            }
          </p>
          <ExpandableContent
            summary={
              tr(
                "O que acontece no primeiro acesso ao Veylis?",
                "What happens on the first Veylis login?",
                "¿Qué pasa al entrar en Veylis por primera vez?",
              )[l]
            }
          >
            {
              tr(
                "A conta nasce no primeiro acesso autenticado. Se a mesma pessoa voltar, deve encontrar a conta original. Esse segundo acesso vira um teste contra duplicações.",
                "The first authenticated visit creates an account. The same person must find that account on return. That second visit becomes a test for duplicates.",
                "La primera visita autenticada crea una cuenta. Al volver, la persona debe encontrar esa misma cuenta. La segunda visita se convierte en una prueba contra duplicados.",
              )[l]
            }
          </ExpandableContent>
          <ExpandableContent
            summary={
              tr(
                "Onde entra a IA?",
                "Where does AI fit in?",
                "¿Dónde entra la IA?",
              )[l]
            }
          >
            {
              tr(
                "Uso IA para explorar alternativas e escrever código a partir da especificação. Eu reviso as mudanças, ajusto a implementação e valido o resultado.",
                "I use AI to explore alternatives and write code from the spec. I review changes, refine the implementation and verify the result.",
                "Uso IA para explorar alternativas y escribir código a partir de la especificación. Reviso los cambios, ajusto la implementación y valido el resultado.",
              )[l]
            }
          </ExpandableContent>
        </div>
      </section>
      {features.map(({ key, title, alt, art, action }) => (
        <section key={key} id={key} tabIndex={-1} className="pair">
          <div>
            <SectionHeading
              label={n[key]}
              title={key === "writing" && latest ? latest.title[l] : title[l]}
            />
            <p className="my-5 text-muted-foreground">
              {key === "writing" && latest ? latest.summary[l] : n.notes[key]}
            </p>
            <a className="go" href={url(l, key)}>
              {action[l]}
              <ArrowRight aria-hidden size={18} />
            </a>
          </div>
          <div className={key !== "lab" ? "md:order-first" : ""}>
            <Scene name={art} alt={alt[l]} />
          </div>
        </section>
      ))}
      <section id="contact" tabIndex={-1}>
        <h2 className="text-4xl font-bold tracking-tight">
          {tr("Vamos conversar?", "Let’s talk", "¿Hablamos?")[l]}
        </h2>
        <div className="flex flex-wrap gap-5 items-center my-6">
          <Button asChild>
            <a href={url(l, "contact")}>
              {tr("Enviar mensagem", "Send a message", "Enviar mensaje")[l]}{" "}
              <ArrowRight size={18} aria-hidden />
            </a>
          </Button>
          <Button variant="outline" asChild>
            <a href="https://github.com/Ceagah2">
              GitHub <ArrowRight size={18} aria-hidden />
            </a>
          </Button>
        </div>
        <div className="closing">
          <Scene
            name="closing"
            alt={
              tr(
                "Carlos de costas, contemplando o castelo do outro lado do vale",
                "Carlos looking towards a castle across the valley",
                "Carlos de espaldas mirando el castillo al otro lado del valle",
              )[l]
            }
          />
        </div>
      </section>
    </main>
  );
}
function SectionHeadingBlock(props: { label: string; title: string }) {
  return (
    <div>
      <SectionHeading {...props} />
    </div>
  );
}
