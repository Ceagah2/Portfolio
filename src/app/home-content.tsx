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
        label="Front-end & Mobile Developer"
        title={
          <>
            {
              tr(
                "Eu sou Carlos, mas pode me chamar de",
                "I'm Carlos, but you can call me",
                "Soy Carlos, pero puedes llamarme",
              )[l]
            }{" "}
            <span className="text-primary">Ceagah.</span>
          </>
        }
        description={
          tr(
            "Sou o cara das telinhas. Trabalho com aplicativos, aplicações web, alinhamentos, cores e tamanhos corretos. É o que faço para viver. Por aqui, você vai conhecer também as coisas que vivo para fazer.",
            "I'm the UI guy. I work on mobile apps, web applications, and getting alignments, colors, and sizes just right. That's what I do for a living. Here, you'll also discover the things I live to do.",
            "Soy el tipo de las pantallas. Trabajo con aplicaciones móviles, aplicaciones web, alineaciones, colores y tamaños correctos. Es lo que hago para ganarme la vida. Aquí también conocerás las cosas que vivo para hacer.",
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
              "O trabalho começa antes da primeira linha de código.",
              "Work begins before the first line of code.",
              "El trabajo comienza antes de la primera línea de código.",
            )[l]
          }
        />

        <div>
          <p className="mb-4">
            {
              tr(
                "Antes de sentar para programar, procuro entender a tarefa como um todo. Seja uma nova funcionalidade ou um bug antigo, quero entender sua necessidade, seu impacto e quais problemas ela pode gerar no futuro.",
                "Before sitting down to code, I try to understand the task as a whole. Whether it's a new feature or an old bug, I want to understand why it's needed, its impact, and what problems it might create in the future.",
                "Antes de sentarme a programar, intento comprender la tarea en su totalidad. Ya sea una nueva funcionalidad o un error antiguo, quiero entender su necesidad, su impacto y qué problemas puede generar en el futuro.",
              )[l]
            }
          </p>

          <p className="mb-4">
            {
              tr(
                "Já perdi muito tempo por começar a programar antes de entender o problema. Hoje, prefiro investir esse tempo no planejamento.",
                "I've wasted a lot of time by starting to code before understanding the problem. Today, I prefer to invest that time in planning.",
                "He perdido mucho tiempo por empezar a programar antes de entender el problema. Hoy, prefiero invertir ese tiempo en la planificación.",
              )[l]
            }
          </p>

          <ExpandableContent
            summary={
              tr(
                "Entender antes de implementar",
                "Understand before implementing",
                "Entender antes de implementar",
              )[l]
            }
          >
            <div className="space-y-3">
              <p>
                {
                  tr(
                    "No início da minha carreira, eu sentava para programar sem entender completamente a tarefa. No meio da implementação, surgiam dúvidas, precisava interromper o trabalho e, muitas vezes, refazer o que já estava pronto.",
                    "Early in my career, I would sit down to code without fully understanding the task. Questions would arise halfway through implementation, forcing me to interrupt my work and often redo what I had already completed.",
                    "Al inicio de mi carrera, me sentaba a programar sin comprender completamente la tarea. Durante la implementación surgían dudas, tenía que interrumpir el trabajo y, muchas veces, rehacer lo que ya estaba terminado.",
                  )[l]
                }
              </p>

              <p>
                {
                  tr(
                    "Hoje, procuro entender a necessidade da tarefa, quais telas e componentes serão impactados e se uma decisão tomada agora pode se tornar um débito técnico no futuro.",
                    "Today, I try to understand why the task is needed, which screens and components will be affected, and whether a decision made now could become technical debt in the future.",
                    "Hoy, intento comprender la necesidad de la tarea, qué pantallas y componentes se verán afectados y si una decisión tomada ahora puede convertirse en deuda técnica en el futuro.",
                  )[l]
                }
              </p>

              <p>
                {
                  tr(
                    "Para mim, parar no meio do processo por uma dúvida que poderia ter sido resolvida antes é uma perda de tempo. Foi um dos aprendizados que mais mudou minha forma de trabalhar.",
                    "To me, interrupting the development process over a question that could have been answered beforehand is a waste of time. It was one of the lessons that changed the way I work the most.",
                    "Para mí, detener el proceso por una duda que podría haberse resuelto antes es una pérdida de tiempo. Fue uno de los aprendizajes que más cambió mi forma de trabajar.",
                  )[l]
                }
              </p>
            </div>
          </ExpandableContent>

          <ExpandableContent
            summary={
              tr(
                "Minha relação com a inteligência artificial",
                "My relationship with artificial intelligence",
                "Mi relación con la inteligencia artificial",
              )[l]
            }
          >
            <div className="space-y-3">
              <p>
                {
                  tr(
                    "Inicialmente, eu era contra o uso da inteligência artificial no desenvolvimento. Queria demonstrar que sabia trabalhar, que conseguia resolver os problemas por conta própria e tinha receio de que a IA criasse mais bugs do que resolvesse.",
                    "Initially, I was against using artificial intelligence in development. I wanted to prove that I knew what I was doing, that I could solve problems on my own, and I was concerned that AI would introduce more bugs than it fixed.",
                    "Inicialmente, estaba en contra del uso de la inteligencia artificial en el desarrollo. Quería demostrar que sabía trabajar, que podía resolver los problemas por mi cuenta y temía que la IA generara más errores de los que solucionaba.",
                  )[l]
                }
              </p>

              <p>
                {
                  tr(
                    "Com o tempo, aprendi a trabalhar em conjunto com ela.",
                    "Over time, I learned how to work alongside it.",
                    "Con el tiempo, aprendí a trabajar junto a ella.",
                  )[l]
                }
              </p>

              <p>
                {
                  tr(
                    "Hoje, utilizo a inteligência artificial como uma parceira de trabalho. Eu planejo, defino os objetivos, estabeleço as especificações e utilizo a IA para acelerar a implementação, sem abrir mão da revisão técnica e da responsabilidade pelo código entregue.",
                    "Today, I use artificial intelligence as a working partner. I plan, define objectives, establish specifications, and use AI to accelerate implementation without giving up technical review or responsibility for the code I deliver.",
                    "Hoy, utilizo la inteligencia artificial como una compañera de trabajo. Planifico, defino los objetivos, establezco las especificaciones y utilizo la IA para acelerar la implementación, sin renunciar a la revisión técnica ni a la responsabilidad sobre el código entregado.",
                  )[l]
                }
              </p>
            </div>
          </ExpandableContent>

          <ExpandableContent
            summary={
              tr(
                "Especificar, desenvolver e validar",
                "Specify, develop, and validate",
                "Especificar, desarrollar y validar",
              )[l]
            }
          >
            <div className="space-y-3">
              <p>
                {
                  tr(
                    'Existe uma diferença entre pedir para uma inteligência artificial criar "um aplicativo revolucionário sem erros" e utilizá-la dentro de um processo de desenvolvimento.',
                    'There is a difference between asking artificial intelligence to create "a revolutionary app with no bugs" and using it within a development process.',
                    'Existe una diferencia entre pedirle a una inteligencia artificial que cree "una aplicación revolucionaria sin errores" y utilizarla dentro de un proceso de desarrollo.',
                  )[l]
                }
              </p>

              <p>
                {
                  tr(
                    "O tempo que invisto pensando nas especificações, nos critérios de aceite e nas possíveis consequências de uma implementação é recuperado durante o desenvolvimento.",
                    "The time I invest in specifications, acceptance criteria, and the potential consequences of an implementation is recovered during development.",
                    "El tiempo que invierto en las especificaciones, los criterios de aceptación y las posibles consecuencias de una implementación se recupera durante el desarrollo.",
                  )[l]
                }
              </p>

              <p>
                {
                  tr(
                    "Essa é a base do Spec Driven Development (SDD) na minha rotina: entender o problema, especificar o que precisa ser feito, implementar, revisar e validar com testes.",
                    "This is the foundation of Spec Driven Development (SDD) in my daily work: understand the problem, specify what needs to be done, implement, review, and validate through testing.",
                    "Esta es la base de Spec Driven Development (SDD) en mi rutina: entender el problema, especificar lo que debe hacerse, implementar, revisar y validar mediante pruebas.",
                  )[l]
                }
              </p>
            </div>
          </ExpandableContent>

          <p className="mt-6 font-medium text-primary">
            {
              tr(
                "A inteligência artificial mudou a velocidade com que trabalho, mas não mudou minha responsabilidade sobre o resultado.",
                "Artificial intelligence has changed the speed at which I work, but it hasn't changed my responsibility for the outcome.",
                "La inteligencia artificial ha cambiado la velocidad con la que trabajo, pero no ha cambiado mi responsabilidad sobre el resultado.",
              )[l]
            }
          </p>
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
