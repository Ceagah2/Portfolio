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
    if (ids.has(item.id) || item.start > (item.end ?? Infinity))
      throw Error(item.id);
    ids.add(item.id);
  }
  return [...items].sort((a, b) => b.start - a.start);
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
    id: "wepedal",
    company: "WePedal",
    start: 2024,
    end: 2024,
    role: tr(
      "Desenvolvimento mobile",
      "Mobile development",
      "Desarrollo móvil",
    ),
    context: tr(
      "Em um pedal em grupo, o mapa precisa mostrar onde estão os ciclistas. Trabalhei com localização e permissões no aplicativo.",
      "A group ride needs a map that shows where riders are. I worked on location and permissions in the app.",
      "En una salida en grupo, el mapa debe mostrar dónde están los ciclistas. Trabajé con la ubicación y los permisos de la app.",
    ),
    lesson: tr(
      "O fluxo do mapa começa antes de aparecer o primeiro marcador. A pessoa precisa entender por que o app pede a localização.",
      "The map flow starts before the first pin appears. Riders need to understand why the app asks for their location.",
      "El flujo empieza antes de que aparezca el primer marcador. Hay que explicar por qué se pide la ubicación.",
    ),
  },
  {
    id: "amorc",
    company: "AMORC",
    start: 2025,
    role: tr("Mobile e front-end", "Mobile and front-end", "Móvil y front-end"),
    context: tr(
      "Do acesso offline no aplicativo à Área do Afiliado em Next.js, trabalhei em formas de consultar conteúdos em diferentes dispositivos.",
      "From offline access in the app to a Next.js member portal, I worked on ways to access content across devices.",
      "Desde el acceso sin conexión en la app hasta el portal de afiliados en Next.js, trabajé en la consulta de contenidos en varios dispositivos.",
    ),
    lesson: tr(
      "Uma lista vazia pode significar que não há material disponível ou que o dispositivo perdeu a conexão. Cada caso pede uma resposta diferente.",
      "An empty list can mean there’s no content or the device lost its connection. Each case needs a different response.",
      "Una lista vacía puede indicar que no hay contenido o que se perdió la conexión. Cada caso requiere una respuesta diferente.",
    ),
  },
  {
    id: "intelltech",
    company: "IntellTech",
    start: 2026,
    role: tr(
      "Desenvolvimento front-end",
      "Front-end development",
      "Desarrollo front-end",
    ),
    context: tr(
      "Na manutenção de interfaces em AngularJS, trabalho com fluxos que já fazem parte do dia a dia de quem usa o sistema.",
      "I maintain AngularJS interfaces with workflows people already use every day.",
      "Mantengo interfaces en AngularJS con flujos que las personas ya usan a diario.",
    ),
    lesson: tr(
      "Antes de alterar uma tela, procuro entender quais comportamentos outras partes do sistema esperam dela.",
      "Before changing a screen, I look at the behavior other parts of the system depend on.",
      "Antes de cambiar una pantalla, investigo qué comportamientos esperan de ella otras partes del sistema.",
    ),
  },
]);
