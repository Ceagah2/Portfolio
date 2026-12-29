import { tr } from "./portfolio";
export type Experience = {
  id: string;
  company: string;
  start: number;
  end?: number;
  role: ReturnType<typeof tr>;
  context: ReturnType<typeof tr>;
  lesson: ReturnType<typeof tr>;
};
export function timeline(items: Experience[]) {
      const ids = new Set<string>();

      for (const item of items) {
            if (ids.has(item.id) || item.start > (item.end ?? Infinity)) {
                  throw Error(item.id);
            }

            ids.add(item.id);
      }

      return [...items];
}
export const career = timeline([
  {
    id: "oceaning",
    company: "Oceaning Marketing e Treinamentos",
    start: 2020,
    end: 2021,
    role: tr(
      "Desenvolvedor Front-end",
      "Front-end Developer",
      "Desarrollador Front-end",
    ),
    context: tr(
      `Minha primeira oportunidade profissional surgiu através da indicação de um casal de amigos que trabalhava na Oceaning. Na época, eu estava me preparando para trabalhar como desenvolvedor web, mas acabei sendo alocado como desenvolvedor mobile.

Eu tinha algumas noções de desenvolvimento mobile por conta das imersões das quais havia participado, mas nada que me preparasse para colocar um aplicativo em produção. Mesmo assim, aceitei o desafio.

Enquanto trabalhava, aprendia. E para cada novo desafio, vinha um novo aprendizado.

KiosksFoods

Em meio à pandemia de 2020, trabalhei no desenvolvimento de um aplicativo de cardápio digital. A proposta era permitir que clientes de restaurantes escaneassem um QR Code na mesa, realizassem seus pedidos e efetuassem o pagamento sem precisar chamar um garçom.

Eu era o responsável pelo desenvolvimento mobile do aplicativo e praticamente tudo era um desafio.

Desde o Intro Slider, que implementei na mão por não conhecer uma biblioteca que já resolvia aquele problema, até a funcionalidade de pagamento compartilhado, cuja lógica eu não consegui desenvolver sozinho e precisei da contribuição de outro desenvolvedor.

Também precisei de ajuda para implementar o backend. Tive amigos que me auxiliaram com dúvidas, bibliotecas e funcionalidades que eu ainda não sabia desenvolver.

Método You

Foi no Método You, uma aplicação web voltada ao desenvolvimento pessoal, que trabalhei como membro de uma equipe de desenvolvimento pela primeira vez.

Éramos três desenvolvedores, com tarefas, responsabilidades e prazos definidos. Diferentemente do KiosksFoods, minhas entregas agora também impactavam diretamente o trabalho de outros desenvolvedores.

Se uma tarefa minha não avançasse, outro desenvolvedor poderia ficar impedido de começar a dele. O card ficava parado, a entrega atrasava e, eventualmente, isso se tornava um problema para o cliente.

Na parte técnica, trabalhei com a implementação de regras de acesso baseadas em diferentes perfis de usuários. A plataforma também contava com calendários, notificações, agendas de reuniões e metas de aperfeiçoamento pessoal.

Foi nesse projeto que comecei a entender que desenvolver software em equipe exige mais do que conhecimento técnico. Exige comunicação, organização e responsabilidade com o trabalho dos outros.`,

      `My first professional opportunity came through a referral from two friends who worked at Oceaning. At the time, I was preparing to work as a web developer, but I ended up being assigned to mobile development.

I had some knowledge of mobile development from intensive courses I had attended, but nothing that prepared me to release an application into production. Even so, I accepted the challenge.

I learned as I worked. Every new challenge came with a new lesson.

KiosksFoods

During the 2020 pandemic, I worked on developing a digital menu application. The idea was to allow restaurant customers to scan a QR code at their table, place their orders, and pay without having to call a waiter.

I was responsible for the application's mobile development, and practically everything was a challenge.

From the intro slider, which I built from scratch because I didn't know there was a library that already solved that problem, to the split payment feature, whose logic I couldn't implement on my own and needed another developer's contribution.

I also needed help implementing the backend. Friends helped me with questions, libraries, and features I didn't yet know how to develop.

Método You

Método You, a personal development web application, was my first experience working as part of a development team.

There were three developers, with clearly defined tasks, responsibilities, and deadlines. Unlike KiosksFoods, my deliveries now directly affected the work of other developers.

If one of my tasks wasn't progressing, another developer might be unable to start theirs. The ticket would remain blocked, the delivery would be delayed, and eventually, it would become a problem for the client.

On the technical side, I worked on implementing role-based access rules for different user profiles. The platform also included calendars, notifications, meeting schedules, and personal development goals.

It was during this project that I began to understand that developing software as a team requires more than technical knowledge. It requires communication, organization, and responsibility for how your work affects others.`,

      `Mi primera oportunidad profesional surgió gracias a la recomendación de dos amigos que trabajaban en Oceaning. En aquella época, me estaba preparando para trabajar como desarrollador web, pero terminé siendo asignado al desarrollo móvil.

Tenía algunos conocimientos de desarrollo móvil gracias a los cursos intensivos en los que había participado, pero nada que me preparara para publicar una aplicación en producción. Aun así, acepté el desafío.

Aprendía mientras trabajaba. Y cada nuevo desafío traía consigo un nuevo aprendizaje.

KiosksFoods

En plena pandemia de 2020, trabajé en el desarrollo de una aplicación de menú digital. La propuesta era permitir que los clientes de los restaurantes escanearan un código QR en la mesa, realizaran sus pedidos y pagaran sin necesidad de llamar a un camarero.

Era el responsable del desarrollo móvil de la aplicación y prácticamente todo era un desafío.

Desde el carrusel de introducción, que implementé desde cero porque no conocía una biblioteca que ya resolviera ese problema, hasta la funcionalidad de pago compartido, cuya lógica no pude desarrollar por mi cuenta y para la que necesité la colaboración de otro desarrollador.

También necesité ayuda para implementar el backend. Algunos amigos me ayudaron con dudas, bibliotecas y funcionalidades que todavía no sabía desarrollar.

Método You

Fue en Método You, una aplicación web orientada al desarrollo personal, donde trabajé por primera vez como miembro de un equipo de desarrollo.

Éramos tres desarrolladores, con tareas, responsabilidades y plazos definidos. A diferencia de KiosksFoods, mis entregas ahora también afectaban directamente al trabajo de otros desarrolladores.

Si una de mis tareas no avanzaba, otro desarrollador podía verse impedido de comenzar la suya. La tarea quedaba bloqueada, la entrega se retrasaba y, eventualmente, esto se convertía en un problema para el cliente.

En la parte técnica, trabajé en la implementación de reglas de acceso basadas en diferentes perfiles de usuario. La plataforma también incluía calendarios, notificaciones, agendas de reuniones y objetivos de desarrollo personal.

Fue en este proyecto donde empecé a comprender que desarrollar software en equipo exige más que conocimientos técnicos. Exige comunicación, organización y responsabilidad con el trabajo de los demás.`,
    ),
    lesson: tr(
      `Cuando estamos começando, queremos mostrar que somos capazes. Queremos resolver tudo sozinhos, como se pedir ajuda fosse uma demonstração de incapacidade.

Foi na Oceaning que aprendi que não precisava ser assim.

É melhor pedir ajuda, entender a solução e resolver o problema do que passar horas batendo cabeça e atrasar uma entrega apenas para provar que consigo fazer tudo sozinho.

Aprendi que minha responsabilidade não terminava no código que eu escrevia. Minhas decisões também impactavam meus colegas, o andamento do projeto e o cliente.

Esse foi um dos primeiros aprendizados profissionais que carrego comigo até hoje.

Pedir ajuda também faz parte de saber trabalhar.`.replace(
        "Cuando estamos",
        "Quando estamos",
      ),

      `When we're starting out, we want to prove that we're capable. We want to solve everything on our own, as if asking for help were a sign of incompetence.

At Oceaning, I learned that it didn't have to be that way.

It's better to ask for help, understand the solution, and solve the problem than to spend hours struggling and delay a delivery just to prove that I can do everything on my own.

I learned that my responsibility didn't end with the code I wrote. My decisions also affected my colleagues, the project's progress, and the client.

This was one of the first professional lessons I still carry with me today.

Knowing when to ask for help is part of knowing how to work.`,

      `Cuando estamos empezando, queremos demostrar que somos capaces. Queremos resolverlo todo por nuestra cuenta, como si pedir ayuda fuera una muestra de incapacidad.

En Oceaning aprendí que no tenía por qué ser así.

Es mejor pedir ayuda, entender la solución y resolver el problema que pasar horas intentando solucionarlo y retrasar una entrega solo para demostrar que puedo hacerlo todo por mi cuenta.

Aprendí que mi responsabilidad no terminaba en el código que escribía. Mis decisiones también afectaban a mis compañeros, al progreso del proyecto y al cliente.

Este fue uno de los primeros aprendizajes profesionales que sigo llevando conmigo hasta hoy.

Saber pedir ayuda también forma parte de saber trabajar.`,
    ),
  },
  {
    id: "wt2",
    company: "WT2 Blockchain and Software",
    start: 2021,
    end: 2021,
    role: tr("Desenvolvedor Mobile", "Mobile Developer", "Desarrollador Móvil"),
    context: tr(
      `Minha passagem pela Oceaning terminou quando o projeto em que trabalhava estava próximo da conclusão. Com a saída dos desenvolvedores que faziam parte da equipe, a empresa decidiu encerrá-la. Eu ainda não tinha experiência suficiente para assumir aquela responsabilidade sozinho ou orientar novos desenvolvedores que eventualmente chegassem.

Pouco tempo depois, através da indicação de outro amigo, surgiu a oportunidade de trabalhar na WT2.

Smart Houses

A WT2 não era exatamente uma empresa tradicional de desenvolvimento de software. Seu proprietário era um empreendedor que participava de diferentes negócios na região, incluindo uma construtora.

Foi dessa experiência com a construção civil que surgiu a ideia do Smart Houses: um aplicativo que permitisse aos clientes acompanhar o andamento de suas obras sem precisar visitar o local constantemente.

Quando cheguei, existia um backend desenvolvido em PHP. Minha responsabilidade era transformar aquela ideia em um aplicativo.

Trabalhava diretamente com o proprietário. Eu desenvolvia, apresentava as telas e recebia seu feedback. Era um processo de desenvolvimento bastante direto, sem grandes estruturas ou hierarquias.

Pela primeira vez, tive autonomia para decidir toda a estrutura de um aplicativo. A escolha das bibliotecas, a arquitetura do front-end, a identidade visual, a componentização e o design system estavam sob minha responsabilidade.

Eu ainda era júnior e não tinha conhecimento aprofundado sobre Clean Architecture, Clean Code ou TDD. Mas já tinha algumas noções de boas práticas e procurei aplicar tudo o que sabia naquele projeto.

O aplicativo era relativamente simples. Possuía autenticação com credenciais disponibilizadas pelo proprietário, interfaces componentizadas e informações sobre o andamento das obras, consumidas através do backend existente.

Não foi o projeto mais complexo tecnicamente, mas foi o primeiro em que pude tomar tantas decisões por conta própria.

Uma passagem curta

Minha passagem pela WT2 durou aproximadamente um mês. O projeto era pequeno e, após sua conclusão, não havia outro produto no qual eu pudesse trabalhar.

O proprietário era bastante pragmático em relação aos seus negócios. Manter um desenvolvedor sem um projeto era um custo que a empresa não precisava assumir naquele momento.

Assim, encerrei minha segunda experiência profissional.`,

      `My time at Oceaning ended when the project I was working on was nearing completion. After the other developers left, the company decided to disband the team. I didn't yet have enough experience to take on that responsibility alone or onboard new developers who might join.

Shortly afterward, through a referral from another friend, I received an opportunity to work at WT2.

Smart Houses

WT2 wasn't exactly a traditional software development company. Its owner was an entrepreneur involved in several local businesses, including a construction company.

His experience in construction inspired Smart Houses: an application that allowed clients to monitor the progress of their construction projects without constantly visiting the site.

When I joined, there was already a backend built with PHP. My responsibility was to turn that idea into a mobile application.

I worked directly with the owner. I developed the application, presented the screens, and received his feedback. It was a straightforward development process, without complex organizational structures or hierarchies.

For the first time, I had the autonomy to decide the entire structure of an application. Choosing libraries, defining the front-end architecture, establishing the visual identity, building reusable components, and creating the design system were all my responsibility.

I was still a junior developer and didn't have an in-depth understanding of Clean Architecture, Clean Code, or TDD. However, I was already familiar with some best practices and tried to apply everything I knew to the project.

The application was relatively simple. It featured authentication using credentials provided by the owner, component-based interfaces, and construction progress information retrieved from the existing backend.

It wasn't my most technically complex project, but it was the first one in which I could make so many decisions independently.

A short experience

My time at WT2 lasted approximately one month. The project was small, and once it was completed, there was no other product for me to work on.

The owner was quite pragmatic about his businesses. Keeping a developer without a project was an expense the company didn't need to take on at that moment.

And that was how my second professional experience came to an end.`,

      `Mi etapa en Oceaning terminó cuando el proyecto en el que trabajaba estaba cerca de su finalización. Tras la salida de los demás desarrolladores, la empresa decidió disolver el equipo. Todavía no tenía suficiente experiencia para asumir aquella responsabilidad por mi cuenta ni orientar a nuevos desarrolladores que pudieran incorporarse.

Poco tiempo después, gracias a la recomendación de otro amigo, surgió la oportunidad de trabajar en WT2.

Smart Houses

WT2 no era exactamente una empresa tradicional de desarrollo de software. Su propietario era un emprendedor que participaba en diferentes negocios de la región, entre ellos una empresa constructora.

De su experiencia en la construcción surgió la idea de Smart Houses: una aplicación que permitía a los clientes seguir el progreso de sus obras sin tener que visitar constantemente el lugar.

Cuando llegué, ya existía un backend desarrollado en PHP. Mi responsabilidad era transformar aquella idea en una aplicación móvil.

Trabajaba directamente con el propietario. Desarrollaba la aplicación, presentaba las pantallas y recibía sus comentarios. Era un proceso de desarrollo bastante directo, sin grandes estructuras organizativas ni jerarquías.

Por primera vez, tuve autonomía para decidir toda la estructura de una aplicación. La elección de las bibliotecas, la arquitectura del front-end, la identidad visual, la creación de componentes reutilizables y el sistema de diseño estaban bajo mi responsabilidad.

Todavía era un desarrollador junior y no tenía conocimientos profundos sobre Clean Architecture, Clean Code o TDD. Sin embargo, ya conocía algunas buenas prácticas e intenté aplicar todo lo que sabía en aquel proyecto.

La aplicación era relativamente sencilla. Contaba con autenticación mediante credenciales proporcionadas por el propietario, interfaces basadas en componentes e información sobre el progreso de las obras, obtenida a través del backend existente.

No fue mi proyecto más complejo desde el punto de vista técnico, pero fue el primero en el que pude tomar tantas decisiones por mi cuenta.

Una etapa breve

Mi etapa en WT2 duró aproximadamente un mes. El proyecto era pequeño y, una vez finalizado, no había otro producto en el que pudiera trabajar.

El propietario era bastante pragmático respecto a sus negocios. Mantener a un desarrollador sin un proyecto era un gasto que la empresa no necesitaba asumir en aquel momento.

Así terminó mi segunda experiencia profesional.`,
    ),
    lesson: tr(
      `Foi na WT2 que tive meu primeiro contato com aquilo que hoje chamamos de ownership.

Na época, eu nem conhecia esse termo. Sabia apenas que tinha recebido uma ideia, um backend e a responsabilidade de construir um aplicativo.

As decisões técnicas eram minhas. A organização do código era minha. Se alguma coisa não funcionasse, cabia a mim investigar e resolver.

Aprendi que ter autonomia para tomar decisões também significa assumir a responsabilidade pelas consequências dessas decisões.`,

      `It was at WT2 that I first experienced what we now call ownership.

At the time, I didn't even know the term. All I knew was that I had been given an idea, a backend, and the responsibility of building an application.

The technical decisions were mine. The organization of the code was mine. If something didn't work, it was my responsibility to investigate and fix it.

I learned that having the autonomy to make decisions also means taking responsibility for their consequences.`,

      `Fue en WT2 donde tuve mi primer contacto con aquello que hoy llamamos ownership.

En aquella época, ni siquiera conocía ese término. Solo sabía que había recibido una idea, un backend y la responsabilidad de construir una aplicación.

Las decisiones técnicas eran mías. La organización del código era mía. Si algo no funcionaba, me correspondía investigar y resolverlo.

Aprendí que tener autonomía para tomar decisiones también significa asumir la responsabilidad por sus consecuencias.`,
    ),
  },
  {
    id: "lks",
    company: "LKS Health and Wellness Technologies",
    start: 2021,
    end: 2021,
    role: tr("Desenvolvedor Mobile", "Mobile Developer", "Desarrollador Móvil"),
    context: tr(
      `Depois de encerrar minha passagem pela WT2, comecei a procurar novas oportunidades pelo LinkedIn. Dessa vez, não foi através de uma indicação que consegui meu emprego.

Quando participei do processo seletivo da LKS, já tinha experiências profissionais para compartilhar. Além do que havia aprendido nas empresas anteriores, continuava estudando, fazendo cursos, assistindo a vídeos e buscando conhecimento por conta própria.

Dessa vez, eu tinha algo para apresentar além da vontade de aprender.

Posto7

O Posto7 era um aplicativo voltado à alimentação saudável e ao bem-estar, com desafios, cardápios e acompanhamento profissional. Diferentemente dos produtos em que havia trabalhado anteriormente, o aplicativo já estava publicado e possuía uma base de usuários estabelecida.

Inicialmente, a equipe era composta por dois desenvolvedores: eu e o líder técnico, que havia desenvolvido o aplicativo sozinho até minha chegada.

Minhas primeiras tarefas estavam relacionadas à otimização do produto. Existiam chamadas à API que poderiam ser realizadas apenas uma vez, fluxos de chat que carregavam toda a conversa do dia e diversos pontos que poderiam ser melhorados.

Foi uma experiência diferente de construir um aplicativo do zero. Agora, eu precisava entender um código que não havia escrito e melhorar funcionalidades que já estavam sendo utilizadas por pessoas reais.

Rebranding

Em determinado momento, a empresa contratou uma designer profissional para reformular a identidade visual do produto.

Novas cores, novos ícones e uma nova linguagem visual. Na prática, isso significou refazer grande parte das telas e dos componentes do aplicativo.

Foi uma oportunidade de trabalhar na implementação de uma identidade visual profissional dentro de um produto existente, preservando suas funcionalidades enquanto transformávamos a experiência visual.

Monetização

A última grande etapa em que trabalhei foi a monetização do aplicativo.

Atuei na implementação de funcionalidades relacionadas à comercialização de moedas virtuais, itens adquiridos com dinheiro real, assinaturas e agendamentos com nutricionistas.

Cheguei a implementar todo um fluxo de agendamento e reuniões individuais entre usuários e profissionais. Infelizmente, essa funcionalidade não chegou a entrar em produção, pois a operação da empresa foi encerrada antes do lançamento.

Com o crescimento das responsabilidades, dividimos nossas áreas de atuação. O líder técnico passou a concentrar seus esforços no backend, nas cobranças e nas regras de monetização, enquanto eu assumi uma responsabilidade maior pelo aplicativo mobile.

Mais uma vez, tive a oportunidade de exercer ownership sobre um produto, mas agora dentro de uma equipe e de uma aplicação em produção.

Uma empresa que valorizava suas pessoas

Até hoje, considero a LKS a melhor empresa em que trabalhei.

Éramos cobrados por nossas entregas, como em qualquer empresa, mas também éramos reconhecidos pelo trabalho que realizávamos. Pouco tempo depois da minha contratação, recebi um aumento salarial e um presente pelo meu desempenho.

A diretora da empresa fazia questão de promover um happy hour na última sexta-feira de cada mês. Mesmo trabalhando remotamente, recebíamos em casa uma caixa com a bebida escolhida para aquele mês e participávamos daquele momento juntos.

Eram pequenos gestos, mas que faziam diferença.

O ambiente era agradável, as pessoas gostavam de trabalhar juntas e existiam oportunidades de crescimento. Era uma empresa na qual eu conseguia imaginar meu futuro profissional.

O encerramento de um ciclo

Como muitas startups, a LKS dependia de rodadas de investimento para continuar sua operação.

A monetização do produto ainda estava sendo implementada, e o retorno financeiro esperado pelos investidores não havia sido alcançado. Sem novos aportes, a empresa encerrou suas atividades.

Infelizmente, nem todo bom produto, boa equipe ou bom ambiente de trabalho é suficiente para garantir a continuidade de um negócio.

Acredito que, se não fosse pelo encerramento da operação, o Posto7 poderia estar online até hoje. E, muito provavelmente, eu ainda estaria trabalhando lá.`,

      `After my time at WT2 came to an end, I started looking for new opportunities on LinkedIn. This time, I didn't get my job through a referral.

When I went through the hiring process at LKS, I already had professional experiences to share. In addition to what I had learned at previous companies, I continued studying, taking courses, watching videos, and pursuing knowledge on my own.

This time, I had something to offer beyond my willingness to learn.

Posto7

Posto7 was an application focused on healthy eating and well-being, offering challenges, meal plans, and professional support. Unlike the products I had previously worked on, the application was already live and had an established user base.

Initially, the team consisted of two developers: myself and the technical lead, who had built the application on his own before I joined.

My first tasks focused on product optimization. There were API calls that only needed to be made once, chat flows that loaded an entire day's conversation, and several areas that could be improved.

It was a different experience from building an application from scratch. I now needed to understand code I hadn't written and improve features that real people were already using.

Rebranding

At one point, the company hired a professional designer to redefine the product's visual identity.

New colors, new icons, and a new visual language. In practice, this meant rebuilding a large portion of the application's screens and components.

It was an opportunity to implement a professional visual identity within an existing product, preserving its functionality while transforming the visual experience.

Monetization

The last major stage I worked on was the application's monetization.

I contributed to features involving the sale of virtual currencies, items purchased with real money, subscriptions, and appointment scheduling with nutritionists.

I implemented an entire scheduling and one-on-one meeting flow between users and professionals. Unfortunately, this feature never reached production because the company's operations ended before its release.

As our responsibilities grew, we divided our areas of focus. The technical lead concentrated on the backend, billing, and monetization rules, while I took on greater responsibility for the mobile application.

Once again, I had the opportunity to exercise ownership over a product, but this time within a team and an application already in production.

A company that valued its people

To this day, I consider LKS the best company I've worked for.

We were held accountable for our deliveries, just like at any other company, but we were also recognized for our work. Shortly after joining, I received a salary increase and a gift in recognition of my performance.

The company's director made a point of organizing a happy hour on the last Friday of every month. Even though we worked remotely, we received a box at home containing the drink selected for that month and enjoyed the occasion together.

They were small gestures, but they made a difference.

The working environment was pleasant, people enjoyed working together, and there were opportunities for growth. It was a company where I could imagine my professional future.

The end of a chapter

Like many startups, LKS depended on investment rounds to sustain its operations.

The product's monetization was still being implemented, and the financial returns expected by investors had not been achieved. Without further funding, the company ceased operations.

Unfortunately, a good product, a good team, and a positive working environment aren't always enough to guarantee the survival of a business.

I believe that, had the company not ceased operations, Posto7 could still be online today. And I would very likely still be working there.`,

      `Después de finalizar mi etapa en WT2, comencé a buscar nuevas oportunidades a través de LinkedIn. Esta vez, no conseguí mi empleo gracias a una recomendación.

Cuando participé en el proceso de selección de LKS, ya tenía experiencias profesionales que compartir. Además de lo aprendido en las empresas anteriores, seguía estudiando, realizando cursos, viendo vídeos y adquiriendo conocimientos por mi cuenta.

Esta vez, tenía algo que ofrecer más allá de las ganas de aprender.

Posto7

Posto7 era una aplicación enfocada en la alimentación saludable y el bienestar, con desafíos, planes de alimentación y acompañamiento profesional. A diferencia de los productos en los que había trabajado anteriormente, la aplicación ya estaba publicada y contaba con una base de usuarios establecida.

Inicialmente, el equipo estaba compuesto por dos desarrolladores: el líder técnico y yo. Él había desarrollado la aplicación por su cuenta hasta mi llegada.

Mis primeras tareas estaban relacionadas con la optimización del producto. Había llamadas a la API que podían realizarse una sola vez, flujos de chat que cargaban toda la conversación del día y diversos aspectos que podían mejorarse.

Fue una experiencia diferente a construir una aplicación desde cero. Ahora necesitaba comprender código que no había escrito y mejorar funcionalidades que ya estaban siendo utilizadas por personas reales.

Rebranding

En determinado momento, la empresa contrató a una diseñadora profesional para reformular la identidad visual del producto.

Nuevos colores, nuevos iconos y un nuevo lenguaje visual. En la práctica, esto significó rehacer gran parte de las pantallas y los componentes de la aplicación.

Fue una oportunidad para implementar una identidad visual profesional dentro de un producto existente, preservando sus funcionalidades mientras transformábamos la experiencia visual.

Monetización

La última gran etapa en la que trabajé fue la monetización de la aplicación.

Participé en la implementación de funcionalidades relacionadas con la venta de monedas virtuales, artículos adquiridos con dinero real, suscripciones y programación de citas con nutricionistas.

Llegué a implementar un flujo completo de programación de citas y reuniones individuales entre usuarios y profesionales. Lamentablemente, esta funcionalidad nunca llegó a producción, ya que las operaciones de la empresa finalizaron antes de su lanzamiento.

Con el aumento de nuestras responsabilidades, dividimos nuestras áreas de actuación. El líder técnico pasó a concentrar sus esfuerzos en el backend, la facturación y las reglas de monetización, mientras yo asumía una mayor responsabilidad sobre la aplicación móvil.

Una vez más, tuve la oportunidad de ejercer ownership sobre un producto, pero esta vez dentro de un equipo y de una aplicación que ya estaba en producción.

Una empresa que valoraba a sus personas

Hasta hoy, considero que LKS fue la mejor empresa en la que he trabajado.

Se nos exigía cumplir con nuestras entregas, como en cualquier empresa, pero también se reconocía el trabajo que realizábamos. Poco después de mi contratación, recibí un aumento salarial y un regalo en reconocimiento a mi desempeño.

La directora de la empresa se encargaba de organizar un happy hour el último viernes de cada mes. Incluso trabajando de forma remota, recibíamos en casa una caja con la bebida elegida para ese mes y disfrutábamos juntos de aquel momento.

Eran pequeños gestos, pero marcaban la diferencia.

El ambiente laboral era agradable, las personas disfrutaban trabajando juntas y existían oportunidades de crecimiento. Era una empresa en la que podía imaginar mi futuro profesional.

El cierre de una etapa

Como muchas startups, LKS dependía de rondas de inversión para mantener sus operaciones.

La monetización del producto todavía estaba en proceso de implementación y no se había alcanzado el retorno financiero esperado por los inversores. Sin nuevas inversiones, la empresa cesó sus actividades.

Lamentablemente, un buen producto, un buen equipo y un ambiente laboral positivo no siempre son suficientes para garantizar la continuidad de un negocio.

Creo que, si la empresa no hubiera cesado sus operaciones, Posto7 podría seguir en línea hasta hoy. Y, muy probablemente, yo seguiría trabajando allí.`,
    ),
    lesson: tr(
      `Foi na LKS que comecei a entender melhor a importância do Code Review e da qualidade de código em um ambiente compartilhado.

Quando você trabalha sobre o código de outra pessoa, percebe rapidamente a importância de uma implementação clara, organizada e compreensível. O código precisa fazer sentido não apenas para quem o escreveu, mas também para quem dará continuidade ao trabalho.

Também aprendi que um produto precisa de mais do que boas funcionalidades. Precisa ser sustentável como negócio.

E, acima de tudo, descobri o tipo de ambiente profissional que valorizo: aquele em que somos cobrados pelas nossas responsabilidades, reconhecidos pelas nossas entregas e incentivados a crescer.

Uma empresa pode cobrar resultados e, ao mesmo tempo, cuidar das pessoas responsáveis por entregá-los.`,

      `It was at LKS that I began to better understand the importance of Code Review and code quality in a shared development environment.

When you work on someone else's code, you quickly realize the importance of clear, organized, and understandable implementations. Code needs to make sense not only to the person who wrote it, but also to those who will continue working on it.

I also learned that a product needs more than good features. It needs to be sustainable as a business.

Above all, I discovered the kind of professional environment I value: one where we are held accountable for our responsibilities, recognized for our deliveries, and encouraged to grow.

A company can demand results while also taking care of the people responsible for delivering them.`,

      `Fue en LKS donde comencé a comprender mejor la importancia del Code Review y de la calidad del código en un entorno de desarrollo compartido.

Cuando trabajas sobre el código de otra persona, comprendes rápidamente la importancia de una implementación clara, organizada y comprensible. El código debe tener sentido no solo para quien lo escribió, sino también para quienes continuarán trabajando en él.

También aprendí que un producto necesita algo más que buenas funcionalidades. Necesita ser sostenible como negocio.

Y, sobre todo, descubrí el tipo de ambiente profesional que valoro: aquel en el que se nos exige cumplir con nuestras responsabilidades, se reconocen nuestras entregas y se nos anima a crecer.

Una empresa puede exigir resultados y, al mismo tiempo, cuidar de las personas responsables de conseguirlos.`,
    ),
  },
  {
    id: "tecla-t",
    company: "Tecla T Software Solutions",
    start: 2021,
    end: 2022,
    role: tr(
      "Desenvolvedor Front-end",
      "Front-end Developer",
      "Desarrollador Front-end",
    ),
    context: tr(
      `Após o encerramento das atividades da LKS, voltei a procurar oportunidades pelo LinkedIn. Foi assim que cheguei à Tecla T.

Naquele momento, ainda me considerava um desenvolvedor júnior. Embora já tivesse trabalhado com diferentes funcionalidades e enfrentado alguns desafios técnicos, sabia que minha experiência profissional ainda era limitada.

De volta ao desenvolvimento web

Depois de passar boa parte do início da minha carreira desenvolvendo aplicativos mobile, retornar ao desenvolvimento web exigiu um período de readaptação.

Precisei relembrar conceitos de semântica HTML, particularidades do React e a estrutura de aplicações desenvolvidas com Create React App.

Não eram tecnologias desconhecidas, mas conhecimentos que eu não utilizava com tanta frequência. Aos poucos, fui recuperando a familiaridade com o desenvolvimento web.

Trabalhando com código de outras equipes

Na Tecla T, trabalhei principalmente na manutenção de uma aplicação voltada à área da saúde.

O produto já existia e não possuía uma demanda tão grande por novas funcionalidades. Minha atuação estava concentrada na manutenção de um código que havia passado pelas mãos de diferentes desenvolvedores e equipes.

Na LKS, eu havia aprendido a trabalhar sobre o código de outro desenvolvedor. Aqui, o cenário era diferente.

Precisava compreender decisões arquiteturais de pessoas com quem nunca havia trabalhado, me orientar em projetos com muitos arquivos, entender a relação entre componentes e acompanhar diferentes chamadas de serviços.

Nem sempre o desafio estava em escrever código. Muitas vezes, estava em descobrir onde uma alteração deveria ser feita e compreender como aquela parte do sistema se relacionava com o restante da aplicação.

A baixa demanda por novas funcionalidades também proporcionava momentos de estudo e troca de conhecimento com outros desenvolvedores.

Um processo de desenvolvimento mais estruturado

Foi na Tecla T que tive contato com uma organização mais formal do processo de desenvolvimento.

Fazia parte de uma equipe que recebia suas demandas através de um Product Owner, responsável pela comunicação com o cliente. As tarefas eram organizadas em cards e, após a implementação, passavam por um processo de Code Review realizado pelo líder técnico.

Muitas dessas práticas já faziam parte da minha rotina na LKS, embora de maneira menos formal.

Na Tecla T, comecei a conhecer melhor as responsabilidades, as etapas e as nomenclaturas que fazem parte do desenvolvimento de software em equipes estruturadas.

O encerramento do contrato

Com a baixa demanda do projeto, a empresa tentou me realocar para outra equipe. Entretanto, o cliente responsável pelo outro projeto não aceitou a inclusão de um novo desenvolvedor.

Sem outra oportunidade de alocação naquele momento, meu contrato foi encerrado.`,

      `After LKS ceased operations, I started looking for new opportunities on LinkedIn again. That's how I joined Tecla T.

At that point, I still considered myself a junior developer. Although I had already worked on different features and faced several technical challenges, I knew my professional experience was still limited.

Returning to web development

After spending much of my early career developing mobile applications, returning to web development required a period of readjustment.

I needed to revisit HTML semantics, the particularities of React, and the structure of applications built with Create React App.

These weren't unfamiliar technologies, but rather knowledge I hadn't used as frequently. Gradually, I regained my familiarity with web development.

Working with code from other teams

At Tecla T, I primarily worked on maintaining a healthcare application.

The product already existed and had relatively little demand for new features. My work focused on maintaining a codebase that had passed through the hands of different developers and teams.

At LKS, I had learned to work on another developer's code. Here, the situation was different.

I needed to understand architectural decisions made by people I had never worked with, navigate projects with many files, understand the relationships between components, and trace different service calls.

The challenge wasn't always about writing code. Often, it was about finding where a change needed to be made and understanding how that part of the system related to the rest of the application.

The low demand for new features also provided opportunities to study and exchange knowledge with other developers.

A more structured development process

It was at Tecla T that I experienced a more formal approach to organizing the development process.

I was part of a team that received its requirements through a Product Owner, who was responsible for communicating with the client. Tasks were organized into tickets and, after implementation, went through a Code Review performed by the technical lead.

Many of these practices had already been part of my routine at LKS, although in a less formal way.

At Tecla T, I became more familiar with the responsibilities, stages, and terminology involved in software development within structured teams.

The end of the contract

Due to the project's low demand, the company attempted to reassign me to another team. However, the client responsible for the other project did not agree to bring in a new developer.

With no other assignment available at the time, my contract came to an end.`,

      `Tras el cierre de las operaciones de LKS, volví a buscar oportunidades a través de LinkedIn. Así fue como llegué a Tecla T.

En aquel momento, todavía me consideraba un desarrollador junior. Aunque ya había trabajado en diferentes funcionalidades y enfrentado varios desafíos técnicos, sabía que mi experiencia profesional aún era limitada.

De vuelta al desarrollo web

Después de dedicar buena parte del inicio de mi carrera al desarrollo de aplicaciones móviles, regresar al desarrollo web requirió un período de readaptación.

Tuve que repasar conceptos de semántica HTML, particularidades de React y la estructura de las aplicaciones desarrolladas con Create React App.

No eran tecnologías desconocidas, sino conocimientos que no utilizaba con tanta frecuencia. Poco a poco, fui recuperando mi familiaridad con el desarrollo web.

Trabajando con código de otros equipos

En Tecla T, trabajé principalmente en el mantenimiento de una aplicación orientada al sector de la salud.

El producto ya existía y no tenía una gran demanda de nuevas funcionalidades. Mi trabajo se centraba en mantener una base de código que había pasado por las manos de diferentes desarrolladores y equipos.

En LKS, había aprendido a trabajar sobre el código de otro desarrollador. Aquí, la situación era diferente.

Necesitaba comprender decisiones arquitectónicas tomadas por personas con las que nunca había trabajado, orientarme en proyectos con numerosos archivos, entender la relación entre componentes y seguir diferentes llamadas a servicios.

El desafío no siempre consistía en escribir código. Muchas veces, consistía en descubrir dónde debía realizarse una modificación y comprender cómo esa parte del sistema se relacionaba con el resto de la aplicación.

La baja demanda de nuevas funcionalidades también proporcionaba oportunidades para estudiar e intercambiar conocimientos con otros desarrolladores.

Un proceso de desarrollo más estructurado

Fue en Tecla T donde tuve contacto con una organización más formal del proceso de desarrollo.

Formaba parte de un equipo que recibía sus requisitos a través de un Product Owner, responsable de la comunicación con el cliente. Las tareas se organizaban en tarjetas y, después de la implementación, pasaban por un proceso de Code Review realizado por el líder técnico.

Muchas de estas prácticas ya formaban parte de mi rutina en LKS, aunque de una manera menos formal.

En Tecla T, comencé a conocer mejor las responsabilidades, las etapas y la terminología que forman parte del desarrollo de software en equipos estructurados.

El fin del contrato

Debido a la baja demanda del proyecto, la empresa intentó reasignarme a otro equipo. Sin embargo, el cliente responsable del otro proyecto no aceptó la incorporación de un nuevo desarrollador.

Al no existir otra oportunidad de asignación en aquel momento, mi contrato llegó a su fin.`,
    ),
    lesson: tr(
      `A Tecla T não foi uma experiência marcada por grandes descobertas tecnológicas. Foi um período de consolidação dos conhecimentos que havia adquirido nas empresas anteriores.

Aprendi a navegar por aplicações maiores, compreender diferentes estilos de código e trabalhar dentro de um processo de desenvolvimento mais organizado.

Também percebi que, em uma carreira de desenvolvimento de software, nem sempre teremos a oportunidade de construir algo do zero. Muitas vezes, nosso trabalho será compreender, manter e evoluir aquilo que outras pessoas construíram antes de nós.

Aprender a ler código é tão importante quanto aprender a escrevê-lo.`,

      `My time at Tecla T wasn't defined by major technological discoveries. It was a period of consolidating the knowledge I had acquired at previous companies.

I learned to navigate larger applications, understand different coding styles, and work within a more organized development process.

I also realized that, throughout a software development career, we won't always have the opportunity to build something from scratch. Often, our job will be to understand, maintain, and evolve what other people built before us.

Learning to read code is just as important as learning to write it.`,

      `Mi etapa en Tecla T no estuvo marcada por grandes descubrimientos tecnológicos. Fue un período de consolidación de los conocimientos que había adquirido en las empresas anteriores.

Aprendí a orientarme en aplicaciones más grandes, comprender diferentes estilos de código y trabajar dentro de un proceso de desarrollo más organizado.

También comprendí que, a lo largo de una carrera en desarrollo de software, no siempre tendremos la oportunidad de construir algo desde cero. Muchas veces, nuestro trabajo consistirá en comprender, mantener y evolucionar aquello que otras personas construyeron antes que nosotros.

Aprender a leer código es tan importante como aprender a escribirlo.`,
    ),
  },
  {
    id: "evolved-technologies",
    company: "Evolved Technologies",
    start: 2022,
    end: 2022,
    role: tr(
      "Engenheiro de Software",
      "Software Engineer",
      "Ingeniero de Software",
    ),
    context: tr(
      `Após o encerramento do meu contrato com a Tecla T, encontrei uma oportunidade no Indeed para trabalhar em uma empresa norte-americana. Aceitei participar do processo seletivo, fui aprovado e comecei minha primeira experiência profissional internacional.

Até chegar à Evolved Technologies, boa parte da minha experiência havia sido adquirida em equipes pequenas, com processos pouco formalizados e decisões arquiteturais que geralmente seguiam as preferências de quem havia iniciado o projeto.

Em alguns momentos, trabalhávamos praticamente no modo Go Horse.

Foi na Evolved que conheci um ambiente de engenharia de software com processos mais maduros e uma dinâmica de trabalho diferente de tudo o que havia experimentado até então.

Showingly

O Showingly era uma plataforma de tecnologia imobiliária voltada ao agendamento e à gestão de visitas a imóveis, conectando compradores, vendedores, corretores e imobiliárias.

O mercado imobiliário norte-americano possuía particularidades que eu ainda desconhecia. Dentro do produto, diferentes profissionais intermediavam negociações, organizavam visitas e acompanhavam os interesses de compradores e vendedores.

Minha principal contribuição foi no desenvolvimento do fluxo de mensageria do aplicativo.

Quando uma visita era agendada, todos os participantes envolvidos precisavam ser informados. Isso envolvia a atualização dos calendários, o envio de e-mails e a programação de lembretes ao longo do tempo.

Trabalhei nesse fluxo de comunicação, que ajudava a manter todas as partes envolvidas sincronizadas durante o processo.

O produto utilizava React com Create React App, React Native, Node.js e MongoDB com Realm. Foi também meu primeiro contato profissional com bancos de dados não relacionais.

Aprendendo a trabalhar em equipe de verdade

Na Evolved, comecei a compreender a importância dos processos que organizam o desenvolvimento de software.

Aprendi a trabalhar com estratégias de branches, abertura de Pull Requests, Code Review, Pair Programming, relatórios de andamento e sincronização entre desenvolvedores.

Também passei a compreender melhor a divisão das tarefas e as dependências entre elas. Uma entrega não era necessariamente uma atividade isolada, mas parte de um conjunto de atividades que precisavam avançar de maneira coordenada.

Até mesmo minha percepção sobre as reuniões diárias mudou.

Entendi que uma daily não precisava ser uma apresentação do trabalho realizado, com compartilhamento de tela e demonstração de funcionalidades. Era um espaço para sincronizar a equipe, levantar dúvidas, identificar bloqueios e entender o que precisava acontecer para que o trabalho continuasse avançando.

Foi uma mudança significativa na minha forma de enxergar o desenvolvimento de software.

Descobrindo que eu sabia falar inglês

Além dos desafios técnicos e profissionais, existia uma novidade: trabalhar diariamente em inglês.

Foi nessa experiência que percebi que conseguia me comunicar, compreender o que era discutido, expressar minhas opiniões e participar de conversas técnicas em outro idioma.

Uma coisa é estudar inglês. Outra é utilizá-lo para discutir código, explicar problemas e trabalhar em conjunto com pessoas de outra cultura.

A experiência também me permitiu conhecer melhor a cultura profissional norte-americana e ampliar minha visão sobre o mercado de tecnologia.

Escolhendo uma direção para minha carreira

Minha passagem pela Evolved terminou com o encerramento do projeto, mas também preciso reconhecer que meu desempenho nas tarefas de backend não era tão bom quanto nas atividades de front-end e mobile.

Eu havia sido contratado como desenvolvedor full-stack, mas ainda tinha muito a aprender, inclusive nas áreas em que já possuía experiência profissional.

Percebi que, naquele momento da minha carreira, tentar aprofundar meus conhecimentos em todas as camadas do desenvolvimento ao mesmo tempo poderia fazer com que eu avançasse horizontalmente, sem necessariamente amadurecer na minha especialidade.

Eu não queria saber um pouco de tudo e continuar sendo júnior em todas essas áreas.

Foi então que decidi direcionar minha carreira para o desenvolvimento front-end, tanto web quanto mobile.`,

      `After my contract with Tecla T ended, I found an opportunity on Indeed to work for a US company. I agreed to take part in the hiring process, passed it, and began my first international professional experience.

Before joining Evolved Technologies, much of my experience had been gained in small teams with relatively informal processes and architectural decisions that generally reflected the preferences of whoever had started the project.

At times, we were practically working in Go Horse mode.

At Evolved, I encountered a software engineering environment with more mature processes and a way of working that was different from anything I had experienced before.

Showingly

Showingly was a real estate technology platform focused on scheduling and managing property showings, connecting buyers, sellers, real estate agents, and brokerages.

The US real estate market had particularities that were unfamiliar to me. Within the product, different professionals facilitated negotiations, organized showings, and looked after the interests of buyers and sellers.

My main contribution was developing the application's messaging flow.

When a showing was scheduled, everyone involved needed to be informed. That involved updating calendars, sending emails, and scheduling reminders over time.

I worked on this communication flow, which helped keep all parties involved in sync throughout the process.

The product used React with Create React App, React Native, Node.js, and MongoDB with Realm. It was also my first professional experience with non-relational databases.

Learning what teamwork really means

At Evolved, I began to understand the importance of the processes that organize software development.

I learned about branching strategies, opening pull requests, code review, pair programming, progress reporting, and coordination between developers.

I also gained a better understanding of how tasks were divided and how dependencies between them worked. A delivery wasn't necessarily an isolated activity, but part of a set of activities that needed to progress in a coordinated way.

Even my perception of daily stand-ups changed.

I realized that a daily stand-up didn't need to be a presentation of completed work, with screen sharing and feature demonstrations. It was a space for the team to sync up, raise questions, identify blockers, and understand what needed to happen to keep work moving forward.

It was a significant change in how I viewed software development.

Discovering that I could speak English

Alongside the technical and professional challenges, there was something new: working in English every day.

During this experience, I realized I could communicate, understand what was being discussed, express my opinions, and participate in technical conversations in another language.

Studying English is one thing. Using it to discuss code, explain problems, and work alongside people from another culture is another.

The experience also allowed me to better understand US workplace culture and broaden my perspective on the technology industry.

Choosing a direction for my career

My time at Evolved ended when the project came to an end, but I also have to acknowledge that my performance on backend tasks wasn't as strong as it was on front-end and mobile work.

I had been hired as a full-stack developer, but I still had a lot to learn, even in the areas where I already had professional experience.

I realized that, at that point in my career, trying to deepen my knowledge across every layer of development at the same time could lead to broadening my skills without necessarily maturing in my specialty.

I didn't want to know a little about everything and remain a junior in all those areas.

That's when I decided to focus my career on front-end development, both web and mobile.`,

      `Tras finalizar mi contrato con Tecla T, encontré en Indeed una oportunidad para trabajar en una empresa estadounidense. Acepté participar en el proceso de selección, fui seleccionado y comencé mi primera experiencia profesional internacional.

Antes de llegar a Evolved Technologies, buena parte de mi experiencia la había adquirido en equipos pequeños, con procesos poco formalizados y decisiones arquitectónicas que generalmente seguían las preferencias de quien había iniciado el proyecto.

En algunos momentos, trabajábamos prácticamente en modo Go Horse.

Fue en Evolved donde conocí un entorno de ingeniería de software con procesos más maduros y una dinámica de trabajo diferente a todo lo que había experimentado hasta entonces.

Showingly

Showingly era una plataforma de tecnología inmobiliaria orientada a la programación y gestión de visitas a inmuebles, que conectaba a compradores, vendedores, agentes inmobiliarios e inmobiliarias.

El mercado inmobiliario estadounidense tenía particularidades que todavía desconocía. Dentro del producto, diferentes profesionales intermediaban en las negociaciones, organizaban visitas y velaban por los intereses de compradores y vendedores.

Mi principal contribución fue el desarrollo del flujo de mensajería de la aplicación.

Cuando se programaba una visita, todos los participantes involucrados debían estar informados. Esto implicaba actualizar los calendarios, enviar correos electrónicos y programar recordatorios a lo largo del tiempo.

Trabajé en ese flujo de comunicación, que ayudaba a mantener sincronizadas a todas las partes involucradas durante el proceso.

El producto utilizaba React con Create React App, React Native, Node.js y MongoDB con Realm. También fue mi primera experiencia profesional con bases de datos no relacionales.

Aprendiendo a trabajar realmente en equipo

En Evolved, comencé a comprender la importancia de los procesos que organizan el desarrollo de software.

Aprendí a trabajar con estrategias de ramas, apertura de pull requests, revisión de código, programación en pareja, informes de progreso y sincronización entre desarrolladores.

También empecé a comprender mejor la división de las tareas y las dependencias entre ellas. Una entrega no era necesariamente una actividad aislada, sino parte de un conjunto de actividades que debían avanzar de manera coordinada.

Incluso cambió mi percepción de las reuniones diarias.

Entendí que una daily no tenía por qué ser una presentación del trabajo realizado, compartiendo la pantalla y mostrando funcionalidades. Era un espacio para sincronizar al equipo, plantear dudas, identificar bloqueos y entender qué debía suceder para que el trabajo siguiera avanzando.

Fue un cambio significativo en mi manera de ver el desarrollo de software.

Descubriendo que sabía hablar inglés

Además de los desafíos técnicos y profesionales, había una novedad: trabajar diariamente en inglés.

Fue en esta experiencia donde me di cuenta de que podía comunicarme, comprender lo que se discutía, expresar mis opiniones y participar en conversaciones técnicas en otro idioma.

Una cosa es estudiar inglés. Otra es utilizarlo para discutir código, explicar problemas y trabajar junto a personas de otra cultura.

La experiencia también me permitió conocer mejor la cultura profesional estadounidense y ampliar mi visión del mercado tecnológico.

Eligiendo una dirección para mi carrera

Mi etapa en Evolved terminó con el cierre del proyecto, pero también debo reconocer que mi desempeño en las tareas de backend no era tan bueno como en las actividades de front-end y desarrollo móvil.

Me habían contratado como desarrollador full-stack, pero todavía tenía mucho que aprender, incluso en las áreas en las que ya contaba con experiencia profesional.

Me di cuenta de que, en aquel momento de mi carrera, intentar profundizar en todas las capas del desarrollo al mismo tiempo podía llevarme a ampliar mis conocimientos sin necesariamente madurar en mi especialidad.

No quería saber un poco de todo y seguir siendo junior en todas esas áreas.

Fue entonces cuando decidí orientar mi carrera hacia el desarrollo front-end, tanto web como móvil.`,
    ),
    lesson: tr(
      `A Evolved mudou significativamente minha percepção sobre o que significa trabalhar com desenvolvimento de software.

Aprendi que a organização de uma equipe, a comunicação, a revisão de código e a sincronização entre desenvolvedores são tão importantes quanto a implementação de uma funcionalidade.

Ganhei confiança para trabalhar em inglês, conheci outra cultura profissional e aprendi a reconhecer com mais clareza meus pontos fortes e minhas limitações técnicas.

Também entendi que escolher uma especialidade não significa deixar de aprender outras tecnologias. Significa saber onde concentrar seus esforços para evoluir profissionalmente.

Até aquele momento, eu sabia desenvolver aplicações. Na Evolved, comecei a entender o que significava fazer parte de uma equipe de engenharia de software.`,

      `Evolved significantly changed my perception of what it means to work in software development.

I learned that team organization, communication, code review, and coordination between developers are just as important as implementing a feature.

I gained confidence working in English, experienced another workplace culture, and learned to recognize my strengths and technical limitations more clearly.

I also understood that choosing a specialty doesn't mean giving up on learning other technologies. It means knowing where to focus your efforts to grow professionally.

Until then, I knew how to develop applications. At Evolved, I began to understand what it meant to be part of a software engineering team.`,

      `Evolved cambió significativamente mi percepción de lo que significa trabajar en el desarrollo de software.

Aprendí que la organización de un equipo, la comunicación, la revisión de código y la sincronización entre desarrolladores son tan importantes como la implementación de una funcionalidad.

Gané confianza para trabajar en inglés, conocí otra cultura profesional y aprendí a reconocer con mayor claridad mis puntos fuertes y mis limitaciones técnicas.

También entendí que elegir una especialidad no significa dejar de aprender otras tecnologías. Significa saber dónde concentrar tus esfuerzos para crecer profesionalmente.

Hasta aquel momento, sabía desarrollar aplicaciones. En Evolved, comencé a comprender lo que significaba formar parte de un equipo de ingeniería de software.`,
    ),
  },
  {
    id: "hero99",
    company: "Hero99",
    start: 2022,
    end: 2024,
    role: tr(
      "Desenvolvedor Front-end Pleno",
      "Mid-level Front-end Developer",
      "Desarrollador Front-end de nivel intermedio",
    ),
    context: tr(
      `Minha oportunidade na Hero99 surgiu através da indicação do líder técnico com quem havia trabalhado na LKS. A empresa estava iniciando um novo projeto e formando uma equipe de desenvolvimento.

Foi na Hero99 que me tornei um desenvolvedor pleno. Durante minha passagem pela empresa, tive a oportunidade de trabalhar em diferentes produtos, conhecer novas tecnologias, participar de uma War Room e assumir, pela primeira vez, a liderança de uma equipe.

PDV Mundo

Minha primeira responsabilidade na Hero99 foi dar manutenção em um aplicativo legado voltado ao Trade Marketing, enquanto o restante da equipe desenvolvia sua nova versão.

O aplicativo legado seguia de maneira bastante rigorosa os princípios da Clean Architecture. Apesar da intenção de manter o código organizado, na prática, sua estrutura tornava a manutenção bastante trabalhosa.

Essa experiência me fez refletir sobre a diferença entre aplicar um padrão arquitetural e entender quando sua aplicação realmente faz sentido.

Com o tempo, durante as dailies, comecei a identificar tarefas do novo aplicativo nas quais poderia contribuir. Como já possuía experiência com a manipulação da câmera em dispositivos móveis, essa foi uma das minhas primeiras contribuições para o novo produto.

O projeto utilizava React Native e Expo, enquanto o backend, originalmente desenvolvido em PHP, estava sendo migrado para Node.js com Express.

Infelizmente, o projeto foi pausado por decisão do cliente.

Maquineta Virtual

O Maquineta Virtual surgiu inicialmente como uma solução para pagamentos e comercialização de produtos, mas evoluiu para uma proposta mais abrangente: um gateway de pagamentos white-label.

A ideia era permitir que cada cliente personalizasse a identidade visual e o fluxo de pagamento de seus próprios produtos.

Foi nesse projeto que tive minha primeira experiência profissional com Next.js e Tailwind CSS, duas tecnologias que continuariam fazendo parte da minha carreira nos anos seguintes.

A continuidade do produto foi interrompida devido a questões internas da empresa contratante, antes que pudéssemos concluir o projeto conforme planejado.

Minha primeira War Room

Durante um final de semana, participei de uma War Room dedicada a um projeto de gerenciamento de ligas de futebol.

Desenvolvedores de diferentes equipes se reuniram para trabalhar intensivamente no produto, incluindo o próprio CTO da empresa.

O projeto utilizava React Native com Expo, Next.js e um backend desenvolvido em Java com Maven. Minha responsabilidade estava concentrada no fluxo de criação e cadastro de times.

Foi um final de semana de correria, colaboração e troca de conhecimento entre profissionais que normalmente trabalhavam em projetos diferentes.

Até hoje, foi minha única experiência em uma War Room, e uma das mais interessantes que tive dentro de uma software house.

Capef — BNE

Meu último projeto na Hero99 também foi aquele em que permaneci por mais tempo e assumi maiores responsabilidades.

A proposta era desenvolver um chatbot para o Capef, um setor interno do BNE, utilizando a plataforma SZ Chat, da Fortics.

Diferentemente dos projetos anteriores, o desenvolvimento acontecia através de uma ferramenta visual, na qual os fluxos de atendimento eram construídos conectando blocos e definindo comportamentos.

Eu não possuía experiência com aquela plataforma e, conforme o chatbot crescia, a complexidade dos fluxos também aumentava.

Em diversos momentos, precisamos recorrer à equipe de suporte da Fortics para compreender as possibilidades e limitações da ferramenta e implementar as funcionalidades solicitadas pelo cliente.

Mais uma vez, precisei sair da minha zona de conforto e aprender uma tecnologia enquanto desenvolvia um produto real.

Minha primeira experiência com liderança

Durante o desenvolvimento do chatbot, comecei a assumir a comunicação entre o cliente e nossa equipe.

Inicialmente, essa responsabilidade surgiu de uma necessidade de organização do projeto. Eu participava das conversas com o cliente, compreendia suas solicitações e repassava as informações à Product Owner e ao desenvolvedor responsável pelo backend.

Com o tempo, a Product Owner me confiou formalmente a liderança da equipe.

Passei a conduzir as reuniões com o cliente, apresentar os relatórios semanais de andamento, comunicar os próximos passos, esclarecer dúvidas e alinhar novas solicitações.

Internamente, compartilhava essas informações com a equipe, organizávamos as prioridades e dividíamos as tarefas necessárias para as próximas entregas.

Meu trabalho já não terminava quando eu finalizava uma implementação. Precisava garantir que o cliente e a equipe estivessem alinhados sobre o que estávamos construindo.

O projeto foi concluído e entregue funcionalmente ao cliente.

Após seu encerramento, a Hero99 não possuía outro projeto disponível para me realocar, e minha passagem pela empresa chegou ao fim.`,

      `My opportunity at Hero99 came through a referral from the technical lead I had worked with at LKS. The company was starting a new project and assembling a development team.

It was at Hero99 that I became a mid-level developer. During my time at the company, I had the opportunity to work on different products, explore new technologies, participate in a War Room, and take on team leadership for the first time.

PDV Mundo

My first responsibility at Hero99 was maintaining a legacy Trade Marketing application while the rest of the team developed its new version.

The legacy application followed the principles of Clean Architecture quite rigorously. Despite the intention of keeping the code organized, its structure made maintenance quite cumbersome in practice.

This experience made me reflect on the difference between applying an architectural pattern and understanding when its application actually makes sense.

Over time, during our daily stand-ups, I began identifying tasks in the new application to which I could contribute. Since I already had experience working with mobile device cameras, this became one of my first contributions to the new product.

The project used React Native and Expo, while the backend, originally developed in PHP, was being migrated to Node.js with Express.

Unfortunately, the project was put on hold at the client's request.

Maquineta Virtual

Maquineta Virtual initially emerged as a solution for payments and product sales but evolved into a broader proposal: a white-label payment gateway.

The idea was to allow each client to customize the visual identity and payment flow of their own products.

This project marked my first professional experience with Next.js and Tailwind CSS, two technologies that would remain part of my career in the following years.

The product's development was discontinued due to internal matters within the client's company, before we could complete the project as planned.

My first War Room

Over the course of a weekend, I participated in a War Room dedicated to a football league management project.

Developers from different teams came together to work intensively on the product, including the company's CTO.

The project used React Native with Expo, Next.js, and a backend developed in Java with Maven. My responsibility focused on the team creation and registration flow.

It was a weekend of intense work, collaboration, and knowledge sharing among professionals who normally worked on different projects.

To this day, it remains my only War Room experience and one of the most interesting experiences I had while working at a software development agency.

Capef — BNE

My final project at Hero99 was also the one I worked on the longest and where I took on the most responsibilities.

The goal was to develop a chatbot for Capef, an internal department at BNE, using Fortics' SZ Chat platform.

Unlike my previous projects, development took place through a visual tool in which customer service flows were built by connecting blocks and defining behaviors.

I had no previous experience with the platform, and as the chatbot grew, the complexity of its workflows increased as well.

On several occasions, we needed assistance from the Fortics support team to understand the tool's capabilities and limitations and implement the features requested by the client.

Once again, I had to step outside my comfort zone and learn a new technology while developing a real product.

My first leadership experience

During the development of the chatbot, I began taking responsibility for communication between the client and our team.

Initially, this responsibility emerged from the project's need for better coordination. I participated in conversations with the client, understood their requests, and relayed the information to the Product Owner and the developer responsible for the backend.

Over time, the Product Owner formally entrusted me with team leadership.

I began conducting client meetings, presenting weekly progress reports, communicating next steps, clarifying questions, and aligning new requests.

Internally, I shared this information with the team, and together we organized priorities and divided the tasks necessary for upcoming deliveries.

My work no longer ended when I finished an implementation. I needed to ensure that the client and the team were aligned on what we were building.

The project was completed and delivered to the client in working order.

After its completion, Hero99 had no other project available to reassign me to, and my time at the company came to an end.`,

      `Mi oportunidad en Hero99 surgió gracias a la recomendación del líder técnico con quien había trabajado en LKS. La empresa estaba iniciando un nuevo proyecto y formando un equipo de desarrollo.

Fue en Hero99 donde me convertí en un desarrollador de nivel intermedio. Durante mi etapa en la empresa, tuve la oportunidad de trabajar en diferentes productos, conocer nuevas tecnologías, participar en una War Room y asumir, por primera vez, el liderazgo de un equipo.

PDV Mundo

Mi primera responsabilidad en Hero99 fue realizar el mantenimiento de una aplicación heredada orientada al Trade Marketing, mientras el resto del equipo desarrollaba su nueva versión.

La aplicación heredada seguía de manera bastante rigurosa los principios de Clean Architecture. A pesar de la intención de mantener el código organizado, en la práctica, su estructura dificultaba considerablemente el mantenimiento.

Esta experiencia me hizo reflexionar sobre la diferencia entre aplicar un patrón arquitectónico y comprender cuándo su aplicación realmente tiene sentido.

Con el tiempo, durante las reuniones diarias, comencé a identificar tareas de la nueva aplicación en las que podía contribuir. Como ya tenía experiencia trabajando con las cámaras de dispositivos móviles, esta fue una de mis primeras contribuciones al nuevo producto.

El proyecto utilizaba React Native y Expo, mientras que el backend, originalmente desarrollado en PHP, estaba siendo migrado a Node.js con Express.

Lamentablemente, el proyecto fue puesto en pausa por decisión del cliente.

Maquineta Virtual

Maquineta Virtual surgió inicialmente como una solución para pagos y comercialización de productos, pero evolucionó hacia una propuesta más amplia: una pasarela de pagos de marca blanca.

La idea era permitir que cada cliente personalizara la identidad visual y el flujo de pago de sus propios productos.

Fue en este proyecto donde tuve mi primera experiencia profesional con Next.js y Tailwind CSS, dos tecnologías que continuarían formando parte de mi carrera durante los años siguientes.

El desarrollo del producto fue interrumpido debido a cuestiones internas de la empresa contratante, antes de que pudiéramos concluir el proyecto según lo previsto.

Mi primera War Room

Durante un fin de semana, participé en una War Room dedicada a un proyecto de gestión de ligas de fútbol.

Desarrolladores de diferentes equipos se reunieron para trabajar intensivamente en el producto, incluyendo al propio CTO de la empresa.

El proyecto utilizaba React Native con Expo, Next.js y un backend desarrollado en Java con Maven. Mi responsabilidad se centraba en el flujo de creación y registro de equipos.

Fue un fin de semana de trabajo intenso, colaboración e intercambio de conocimientos entre profesionales que normalmente trabajaban en proyectos diferentes.

Hasta hoy, ha sido mi única experiencia en una War Room y una de las más interesantes que tuve dentro de una empresa de desarrollo de software.

Capef — BNE

Mi último proyecto en Hero99 también fue aquel en el que permanecí durante más tiempo y asumí mayores responsabilidades.

La propuesta consistía en desarrollar un chatbot para Capef, un departamento interno de BNE, utilizando la plataforma SZ Chat de Fortics.

A diferencia de los proyectos anteriores, el desarrollo se realizaba mediante una herramienta visual, en la que los flujos de atención se construían conectando bloques y definiendo comportamientos.

No tenía experiencia previa con aquella plataforma y, a medida que el chatbot crecía, la complejidad de sus flujos también aumentaba.

En varias ocasiones, necesitamos recurrir al equipo de soporte de Fortics para comprender las posibilidades y limitaciones de la herramienta e implementar las funcionalidades solicitadas por el cliente.

Una vez más, tuve que salir de mi zona de confort y aprender una nueva tecnología mientras desarrollaba un producto real.

Mi primera experiencia de liderazgo

Durante el desarrollo del chatbot, comencé a asumir la comunicación entre el cliente y nuestro equipo.

Inicialmente, esta responsabilidad surgió de una necesidad de organización del proyecto. Participaba en las conversaciones con el cliente, comprendía sus solicitudes y transmitía la información a la Product Owner y al desarrollador responsable del backend.

Con el tiempo, la Product Owner me confió formalmente el liderazgo del equipo.

Comencé a dirigir las reuniones con el cliente, presentar informes semanales de progreso, comunicar los próximos pasos, aclarar dudas y coordinar nuevas solicitudes.

Internamente, compartía esta información con el equipo, organizábamos las prioridades y dividíamos las tareas necesarias para las próximas entregas.

Mi trabajo ya no terminaba cuando finalizaba una implementación. Necesitaba garantizar que el cliente y el equipo estuvieran alineados respecto a lo que estábamos construyendo.

El proyecto fue concluido y entregado al cliente en pleno funcionamiento.

Tras su finalización, Hero99 no disponía de otro proyecto al que pudiera reasignarme, y mi etapa en la empresa llegó a su fin.`,
    ),
    lesson: tr(
      `A Hero99 me mostrou que amadurecer profissionalmente não significa apenas conhecer mais tecnologias ou conseguir resolver problemas técnicos mais complexos.

Aprendi que padrões arquiteturais precisam servir ao projeto, e não transformar o desenvolvimento em um exercício de complexidade desnecessária.

Aprendi a transitar entre diferentes produtos, tecnologias e equipes, respeitando as necessidades de cada contexto.

Também descobri que liderar uma equipe não significa necessariamente ser a pessoa que mais sabe tecnicamente. Significa assumir responsabilidades, facilitar a comunicação, organizar o trabalho e criar condições para que as pessoas consigam realizar suas entregas.

Entrei na Hero99 para dar manutenção em um aplicativo legado. Saí de lá depois de liderar uma equipe e concluir a entrega de um produto.

Foi onde comecei a entender que meu valor profissional não estava apenas no código que eu conseguia escrever.`,

      `Hero99 showed me that professional growth isn't just about knowing more technologies or being able to solve more complex technical problems.

I learned that architectural patterns should serve the project rather than turn development into an exercise in unnecessary complexity.

I learned to move between different products, technologies, and teams while respecting the needs of each context.

I also discovered that leading a team doesn't necessarily mean being the most technically knowledgeable person. It means taking responsibility, facilitating communication, organizing work, and creating the conditions for people to deliver successfully.

I joined Hero99 to maintain a legacy application. I left after leading a team and completing the delivery of a product.

It was where I began to understand that my professional value wasn't limited to the code I could write.`,

      `Hero99 me mostró que madurar profesionalmente no significa únicamente conocer más tecnologías o ser capaz de resolver problemas técnicos más complejos.

Aprendí que los patrones arquitectónicos deben estar al servicio del proyecto y no convertir el desarrollo en un ejercicio de complejidad innecesaria.

Aprendí a trabajar con diferentes productos, tecnologías y equipos, respetando las necesidades de cada contexto.

También descubrí que liderar un equipo no significa necesariamente ser la persona con mayores conocimientos técnicos. Significa asumir responsabilidades, facilitar la comunicación, organizar el trabajo y crear las condiciones para que las personas puedan cumplir con sus entregas.

Entré en Hero99 para realizar el mantenimiento de una aplicación heredada. Salí después de liderar un equipo y concluir la entrega de un producto.

Fue donde comencé a comprender que mi valor profesional no se limitaba al código que era capaz de escribir.`,
    ),
  },
  {
    id: "wepedal",
    company: "WePedal",
    start: 2024,
    end: 2024,
    role: tr("Desenvolvedor Mobile", "Mobile Developer", "Desarrollador Móvil"),
    context: tr(
      `Minha oportunidade na WePedal surgiu através de uma abordagem do próprio CEO da empresa pelo LinkedIn.

Até aquele momento, ele era o único desenvolvedor responsável pelo aplicativo mobile, enquanto outro desenvolvedor cuidava do backend. Como a equipe possuía outras responsabilidades profissionais, o tempo disponível para desenvolver o produto era limitado.

Fui contratado para dar continuidade ao desenvolvimento do aplicativo e contribuir para seu lançamento.

A WePedal me trouxe de volta a um ambiente profissional que eu conhecia e valorizava desde a LKS: uma equipe pequena, relações próximas, amizade e aquela dinâmica característica de uma startup.

Uma rede social sobre duas rodas

A WePedal nasceu com a proposta de conectar ciclistas através de uma rede social dedicada à prática do ciclismo.

A ideia era permitir que pessoas organizassem eventos, criassem grupos, compartilhassem rotas e combinassem pedaladas entre amigos.

O aplicativo utilizava React Native, TypeScript e Expo.

Um aspecto que me chamou bastante atenção foi a qualidade da documentação do backend. Eu não precisava conhecer sua implementação interna ou mesmo as tecnologias utilizadas. A documentação fornecia as informações necessárias para consumir os serviços e desenvolver as funcionalidades do aplicativo.

Isso tornou a comunicação entre o desenvolvimento mobile e o backend muito mais simples.

Rebranding e experiência do usuário

Uma das minhas responsabilidades foi a reformulação da identidade visual do aplicativo.

Trabalhei na implementação do rebranding, na criação do Intro Slider e no desenvolvimento de um tutorial voltado aos novos usuários.

A proposta não era apenas apresentar uma interface visualmente diferente, mas também facilitar os primeiros momentos de quem estivesse conhecendo a plataforma.

Curiosamente, desenvolver um Intro Slider me fez lembrar de um dos primeiros desafios que enfrentei na Oceaning, em 2020.

Quatro anos depois, estava trabalhando novamente com uma funcionalidade semelhante, mas com uma experiência profissional completamente diferente.

Grupos, localização e rotas

Uma parte importante do meu trabalho esteve relacionada à criação e à organização dos grupos de ciclistas.

Trabalhei com geolocalização, permissões nativas dos dispositivos e integração com a API do Mapbox para possibilitar a criação de rotas destinadas às pedaladas.

O aplicativo também permitia que os usuários importassem percursos registrados em outras plataformas, como o Strava. Dessa forma, uma rota previamente gravada poderia ser exportada e cadastrada na WePedal.

Esses percursos ficavam disponíveis dentro dos respectivos grupos, e seu compartilhamento dependia de quem possuía o arquivo original.

Foi uma oportunidade de aprofundar meus conhecimentos sobre mapas, localização e manipulação de arquivos dentro de uma aplicação mobile.

Da primeira versão ao congelamento do projeto

Durante minha passagem pela WePedal, conseguimos lançar a primeira versão do aplicativo.

O produto permaneceu disponível durante algum tempo, mas enfrentou um desafio que eu já havia conhecido na LKS: a dificuldade de tornar uma startup financeiramente sustentável.

A falta de monetização levou ao congelamento do projeto naquele momento, encerrando minha participação no desenvolvimento.

Diferentemente do Posto7, entretanto, a WePedal não deixou de existir. O produto teve continuidade pelas mãos de seus desenvolvedores originais.`,

      `My opportunity at WePedal came when the company's CEO reached out to me directly on LinkedIn.

Until that point, he had been the only developer responsible for the mobile application, while another developer handled the backend. Since the team had other professional commitments, the time available to develop the product was limited.

I was hired to continue developing the application and contribute to its launch.

WePedal brought me back to a professional environment I had known and valued since LKS: a small team, close relationships, friendship, and the characteristic dynamics of a startup.

A social network on two wheels

WePedal was created with the goal of connecting cyclists through a social network dedicated to cycling.

The idea was to allow people to organize events, create groups, share routes, and arrange rides with friends.

The application used React Native, TypeScript, and Expo.

One aspect that particularly caught my attention was the quality of the backend documentation. I didn't need to understand its internal implementation or even the technologies it used. The documentation provided the information necessary to consume its services and develop the application's features.

This made communication between mobile and backend development much easier.

Rebranding and user experience

One of my responsibilities was redesigning the application's visual identity.

I worked on implementing the rebranding, creating the Intro Slider, and developing a tutorial for new users.

The goal wasn't just to present a visually different interface, but also to make the first moments easier for people discovering the platform.

Interestingly, developing an Intro Slider reminded me of one of the first challenges I faced at Oceaning in 2020.

Four years later, I was working on a similar feature again, but with a completely different level of professional experience.

Groups, location, and routes

An important part of my work involved creating and organizing cycling groups.

I worked with geolocation, native device permissions, and integration with the Mapbox API to enable the creation of cycling routes.

The application also allowed users to import routes recorded on other platforms, such as Strava. A previously recorded route could be exported and registered in WePedal.

These routes were available within their respective groups, and sharing them depended on who had access to the original file.

It was an opportunity to deepen my knowledge of maps, location services, and file handling within a mobile application.

From the first release to putting the project on hold

During my time at WePedal, we successfully launched the first version of the application.

The product remained available for some time but faced a challenge I had already encountered at LKS: making a startup financially sustainable.

The lack of monetization led to the project being put on hold at that time, bringing my involvement in its development to an end.

Unlike Posto7, however, WePedal did not cease to exist. The product continued under the care of its original developers.`,

      `Mi oportunidad en WePedal surgió cuando el propio CEO de la empresa se puso en contacto conmigo a través de LinkedIn.

Hasta aquel momento, él era el único desarrollador responsable de la aplicación móvil, mientras otro desarrollador se encargaba del backend. Como el equipo tenía otras responsabilidades profesionales, el tiempo disponible para desarrollar el producto era limitado.

Fui contratado para dar continuidad al desarrollo de la aplicación y contribuir a su lanzamiento.

WePedal me devolvió a un ambiente profesional que conocía y valoraba desde LKS: un equipo pequeño, relaciones cercanas, amistad y aquella dinámica característica de una startup.

Una red social sobre dos ruedas

WePedal nació con la propuesta de conectar ciclistas a través de una red social dedicada a la práctica del ciclismo.

La idea era permitir que las personas organizaran eventos, crearan grupos, compartieran rutas y planificaran salidas en bicicleta con amigos.

La aplicación utilizaba React Native, TypeScript y Expo.

Un aspecto que llamó especialmente mi atención fue la calidad de la documentación del backend. No necesitaba conocer su implementación interna ni siquiera las tecnologías utilizadas. La documentación proporcionaba la información necesaria para consumir los servicios y desarrollar las funcionalidades de la aplicación.

Esto facilitó considerablemente la comunicación entre el desarrollo móvil y el backend.

Rebranding y experiencia de usuario

Una de mis responsabilidades fue la reformulación de la identidad visual de la aplicación.

Trabajé en la implementación del rebranding, la creación del Intro Slider y el desarrollo de un tutorial orientado a los nuevos usuarios.

La propuesta no consistía únicamente en presentar una interfaz visualmente diferente, sino también en facilitar los primeros momentos de quienes estaban descubriendo la plataforma.

Curiosamente, desarrollar un Intro Slider me hizo recordar uno de los primeros desafíos que enfrenté en Oceaning, en 2020.

Cuatro años después, volvía a trabajar en una funcionalidad similar, pero con una experiencia profesional completamente diferente.

Grupos, ubicación y rutas

Una parte importante de mi trabajo estuvo relacionada con la creación y organización de grupos de ciclistas.

Trabajé con geolocalización, permisos nativos de los dispositivos e integración con la API de Mapbox para permitir la creación de rutas destinadas a las salidas en bicicleta.

La aplicación también permitía a los usuarios importar recorridos registrados en otras plataformas, como Strava. De esta manera, una ruta previamente registrada podía exportarse e incorporarse a WePedal.

Estos recorridos estaban disponibles dentro de sus respectivos grupos, y la posibilidad de compartirlos dependía de quién poseía el archivo original.

Fue una oportunidad para profundizar mis conocimientos sobre mapas, servicios de ubicación y manipulación de archivos dentro de una aplicación móvil.

De la primera versión a la pausa del proyecto

Durante mi etapa en WePedal, conseguimos lanzar la primera versión de la aplicación.

El producto permaneció disponible durante algún tiempo, pero enfrentó un desafío que ya había conocido en LKS: la dificultad de convertir una startup en un negocio financieramente sostenible.

La falta de monetización llevó a poner el proyecto en pausa en aquel momento, poniendo fin a mi participación en su desarrollo.

Sin embargo, a diferencia de Posto7, WePedal no dejó de existir. El producto continuó en manos de sus desarrolladores originales.`,
    ),
    lesson: tr(
      `A WePedal reforçou minha percepção sobre a importância de uma boa documentação no desenvolvimento de software.

Quando os contratos entre diferentes partes de um sistema são bem definidos e documentados, os desenvolvedores conseguem trabalhar com autonomia, sem depender constantemente uns dos outros para esclarecer detalhes da implementação.

Também pude revisitar os desafios de desenvolver um produto dentro de uma startup, equilibrando expectativas, funcionalidades, experiência do usuário e sustentabilidade do negócio.

Mais uma vez, percebi que lançar um aplicativo não significa necessariamente concluir um projeto. Muitas vezes, significa apenas começar uma nova etapa.

Construir um produto funcional é um desafio técnico. Mantê-lo vivo é um desafio de negócio.`,

      `WePedal reinforced my understanding of the importance of good documentation in software development.

When the contracts between different parts of a system are clearly defined and documented, developers can work independently without constantly relying on each other to clarify implementation details.

I also had the opportunity to revisit the challenges of developing a product within a startup, balancing expectations, features, user experience, and business sustainability.

Once again, I realized that launching an application doesn't necessarily mean completing a project. Often, it simply means beginning a new stage.

Building a functional product is a technical challenge. Keeping it alive is a business challenge.`,

      `WePedal reforzó mi percepción sobre la importancia de una buena documentación en el desarrollo de software.

Cuando los contratos entre las diferentes partes de un sistema están bien definidos y documentados, los desarrolladores pueden trabajar con autonomía, sin depender constantemente unos de otros para aclarar detalles de implementación.

También pude volver a experimentar los desafíos de desarrollar un producto dentro de una startup, equilibrando expectativas, funcionalidades, experiencia de usuario y sostenibilidad del negocio.

Una vez más, comprendí que lanzar una aplicación no significa necesariamente concluir un proyecto. Muchas veces, significa comenzar una nueva etapa.

Construir un producto funcional es un desafío técnico. Mantenerlo vivo es un desafío de negocio.`,
    ),
  },
  {
    id: "amorc",
    company: "AMORC",
    start: 2025,
    role: tr(
      "Desenvolvedor Front-end e Mobile",
      "Front-end and Mobile Developer",
      "Desarrollador Front-end y Móvil",
    ),
    context: tr(
      `Após o encerramento da minha passagem pela WePedal, voltei à conhecida rotina de procurar oportunidades pelo LinkedIn.

Durante esse período, o antigo CTO da Hero99 entrou em contato comigo. Ele perguntou se eu ainda estava procurando emprego e se continuava trabalhando com React Native e Expo.

Foi através dessa conversa que surgiu minha oportunidade na AMORC.

Desde março de 2025, atuo como desenvolvedor front-end e mobile da instituição, trabalhando tanto na manutenção e evolução de aplicações existentes quanto na construção de novos projetos.

Desenvolvimento mobile

Minha primeira responsabilidade foi dar continuidade ao desenvolvimento de uma aplicação mobile que havia sido iniciada por outro desenvolvedor.

Construída com React Native e Expo, a aplicação já estava em produção e possuía uma base de usuários estabelecida.

Minha atuação envolve a manutenção de funcionalidades existentes, correção de bugs, implementação de novos recursos e evolução tecnológica da aplicação.

Investigando a estabilidade do aplicativo

Uma das minhas principais contribuições até o momento foi a investigação e correção de falhas reportadas pelas ferramentas de monitoramento do Google Play.

Após analisar diferentes fluxos de utilização, identifiquei problemas relacionados ao ciclo de vida das telas, à hidratação dos dados e ao gerenciamento da sessão do usuário.

A solução exigiu reorganizar a pilha de navegação e garantir que os componentes dependentes de um estado autenticado fossem desmontados corretamente antes da remoção dos dados da sessão.

Após a implementação dessas correções, o indicador de falhas monitorado pelo Google Play caiu de aproximadamente 20% para 0,8%, representando uma redução relativa de cerca de 96%.

Essa experiência reforçou a importância de investigar a origem de um problema em vez de simplesmente tratar seus sintomas.

Nem sempre uma falha que acontece em determinada tela tem origem naquela tela.

Desenvolvimento de novas aplicações web

Além da manutenção do aplicativo mobile, sou responsável pelo desenvolvimento de novas aplicações web, atuando desde o planejamento até a entrega.

Entre os desafios desses projetos estão a construção de plataformas transacionais, sistemas de acesso restrito, integração com serviços de pagamento e disponibilização de funcionalidades de acordo com diferentes perfis de usuário.

Utilizo Next.js, TypeScript e Tailwind CSS, mantendo a comunicação com os serviços internos intermediada pelo servidor.

Essa abordagem permite centralizar validações, controlar as integrações e reduzir a exposição desnecessária de informações e serviços internos ao navegador.

Também existe uma preocupação constante com segurança, acessibilidade, responsividade e manutenção do código.

Autonomia do início ao fim

Na AMORC, tenho a oportunidade de atuar em diferentes etapas do desenvolvimento de um produto.

Em alguns momentos, meu trabalho consiste em investigar e corrigir problemas dentro de aplicações existentes. Em outros, preciso compreender uma necessidade, planejar a implementação, tomar decisões arquiteturais, construir as interfaces e validar o resultado.

Essa autonomia também traz responsabilidades.

Uma decisão tomada durante o desenvolvimento pode facilitar ou dificultar a manutenção de uma aplicação durante anos. Por isso, procuro não considerar apenas se uma funcionalidade funciona hoje, mas também como ela poderá ser mantida e evoluída no futuro.`,

      `After my time at WePedal came to an end, I returned to the familiar routine of looking for opportunities on LinkedIn.

During this period, the former CTO of Hero99 reached out to me. He asked whether I was still looking for a job and whether I was still working with React Native and Expo.

That conversation led to my opportunity at AMORC.

Since March 2025, I have worked as a front-end and mobile developer at the institution, maintaining and evolving existing applications while also building new projects.

Mobile development

My first responsibility was to continue developing a mobile application originally built by another developer.

Built with React Native and Expo, the application was already in production and had an established user base.

My work involves maintaining existing features, fixing bugs, implementing new functionality, and keeping the application technologically up to date.

Investigating application stability

One of my most significant contributions so far has been investigating and resolving failures reported by Google Play's monitoring tools.

After analyzing different user flows, I identified problems related to screen lifecycles, data hydration, and user session management.

The solution required reorganizing the navigation stack and ensuring that components dependent on an authenticated state were properly unmounted before session data was removed.

Following these changes, the failure indicator monitored by Google Play dropped from approximately 20% to 0.8%, representing a relative reduction of around 96%.

This experience reinforced the importance of investigating the root cause of a problem rather than simply treating its symptoms.

A failure occurring on a particular screen does not necessarily originate from that screen.

Developing new web applications

In addition to maintaining the mobile application, I am responsible for developing new web applications, working from planning through delivery.

The challenges involved in these projects include building transactional platforms, restricted-access systems, integrating payment services, and making features available according to different user profiles.

I use Next.js, TypeScript, and Tailwind CSS, with communication between the applications and internal services mediated by the server.

This approach allows validations to be centralized, integrations to be controlled, and unnecessary exposure of internal information and services to the browser to be reduced.

Security, accessibility, responsiveness, and code maintainability are also ongoing priorities.

End-to-end autonomy

At AMORC, I have the opportunity to work across different stages of product development.

Sometimes, my work consists of investigating and fixing problems within existing applications. At other times, I need to understand a requirement, plan its implementation, make architectural decisions, build interfaces, and validate the outcome.

This autonomy also comes with responsibilities.

A decision made during development can make an application easier or harder to maintain for years. That's why I consider not only whether a feature works today, but also how it can be maintained and evolved in the future.`,

      `Tras finalizar mi etapa en WePedal, volví a la conocida rutina de buscar oportunidades a través de LinkedIn.

Durante ese período, el antiguo CTO de Hero99 se puso en contacto conmigo. Me preguntó si todavía estaba buscando empleo y si continuaba trabajando con React Native y Expo.

Fue a través de esa conversación que surgió mi oportunidad en AMORC.

Desde marzo de 2025, trabajo como desarrollador front-end y móvil de la institución, participando tanto en el mantenimiento y la evolución de aplicaciones existentes como en la construcción de nuevos proyectos.

Desarrollo móvil

Mi primera responsabilidad fue dar continuidad al desarrollo de una aplicación móvil que había sido iniciada por otro desarrollador.

Construida con React Native y Expo, la aplicación ya estaba en producción y contaba con una base de usuarios establecida.

Mi trabajo incluye el mantenimiento de funcionalidades existentes, la corrección de errores, la implementación de nuevas funcionalidades y la evolución tecnológica de la aplicación.

Investigando la estabilidad de la aplicación

Una de mis principales contribuciones hasta el momento ha sido la investigación y corrección de fallos reportados por las herramientas de monitorización de Google Play.

Después de analizar diferentes flujos de uso, identifiqué problemas relacionados con el ciclo de vida de las pantallas, la hidratación de los datos y la gestión de la sesión del usuario.

La solución exigió reorganizar la pila de navegación y garantizar que los componentes dependientes de un estado autenticado se desmontaran correctamente antes de eliminar los datos de la sesión.

Tras implementar estas correcciones, el indicador de fallos monitorizado por Google Play pasó de aproximadamente un 20% a un 0,8%, lo que representa una reducción relativa de alrededor del 96%.

Esta experiencia reforzó la importancia de investigar el origen de un problema en lugar de limitarse a tratar sus síntomas.

Un fallo que ocurre en una determinada pantalla no necesariamente tiene su origen en esa pantalla.

Desarrollo de nuevas aplicaciones web

Además del mantenimiento de la aplicación móvil, soy responsable del desarrollo de nuevas aplicaciones web, participando desde la planificación hasta la entrega.

Entre los desafíos de estos proyectos se encuentran la construcción de plataformas transaccionales, sistemas de acceso restringido, la integración con servicios de pago y la disponibilidad de funcionalidades según diferentes perfiles de usuario.

Utilizo Next.js, TypeScript y Tailwind CSS, manteniendo la comunicación con los servicios internos intermediada por el servidor.

Este enfoque permite centralizar las validaciones, controlar las integraciones y reducir la exposición innecesaria de información y servicios internos al navegador.

También existe una preocupación constante por la seguridad, la accesibilidad, la adaptabilidad a diferentes dispositivos y el mantenimiento del código.

Autonomía de principio a fin

En AMORC, tengo la oportunidad de participar en diferentes etapas del desarrollo de un producto.

En algunos momentos, mi trabajo consiste en investigar y corregir problemas dentro de aplicaciones existentes. En otros, necesito comprender una necesidad, planificar su implementación, tomar decisiones arquitectónicas, construir las interfaces y validar el resultado.

Esta autonomía también implica responsabilidades.

Una decisión tomada durante el desarrollo puede facilitar o dificultar el mantenimiento de una aplicación durante años. Por eso, intento considerar no solo si una funcionalidad funciona hoy, sino también cómo podrá mantenerse y evolucionar en el futuro.`,
    ),
    lesson: tr(
      `A AMORC representa a consolidação de muitos conhecimentos que adquiri desde minha primeira experiência profissional.

Aprendi a pedir ajuda, trabalhar em equipe, compreender código de outros desenvolvedores, assumir responsabilidades e conduzir projetos com autonomia.

Hoje, meu objetivo é aplicar esses conhecimentos na construção de aplicações funcionais, seguras e compreensíveis, sem criar complexidade onde ela não precisa existir.

Continuo aprendendo a cada projeto, mas minha preocupação já não está apenas em entregar uma funcionalidade.

Está em entregar algo que funcione para quem utiliza e faça sentido para quem terá que dar continuidade ao trabalho.`,

      `AMORC represents the consolidation of much of the knowledge I have acquired since my first professional experience.

I learned to ask for help, work as part of a team, understand code written by other developers, take responsibility, and lead projects with autonomy.

Today, my goal is to apply this knowledge to building functional, secure, and understandable applications without introducing complexity where it doesn't need to exist.

I continue learning with every project, but my concern is no longer just about delivering a feature.

It's about delivering something that works for the people who use it and makes sense to those who will continue working on it.`,

      `AMORC representa la consolidación de muchos de los conocimientos que he adquirido desde mi primera experiencia profesional.

Aprendí a pedir ayuda, trabajar en equipo, comprender el código de otros desarrolladores, asumir responsabilidades y conducir proyectos con autonomía.

Hoy, mi objetivo es aplicar estos conocimientos en la construcción de aplicaciones funcionales, seguras y comprensibles, sin introducir complejidad donde no es necesaria.

Sigo aprendiendo con cada proyecto, pero mi preocupación ya no consiste únicamente en entregar una funcionalidad.

Consiste en entregar algo que funcione para quienes lo utilizan y tenga sentido para quienes tendrán que dar continuidad al trabajo.`,
    ),
  },
]);
