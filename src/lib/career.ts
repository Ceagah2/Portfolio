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
