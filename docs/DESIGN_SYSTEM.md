# Design System · base visual v1

[Especificação](SPEC.md) · [Acessibilidade](ACCESSIBILITY.md)

## Referências aprovadas

Os nomes abaixo identificam os mockups originais. Este pacote contém documentação. Os HTMLs e as imagens entram na etapa de consolidação dos assets. Os mockups são referências de composição, não código de produção.

| Referência | O que preservar |
|---|---|
| ceagah-dark.html e ceagah-light.html | Hierarquia, ordem das seções, hero integrado ao fundo, cards e arte final |
| veylis-dark.html | Abertura em duas colunas, cores do produto e aprofundamento progressivo |
| trajetoria-dark.html | Linha vertical com atalhos e blocos expansíveis |
| lab-dark.html | Bancada, destaque, filtros e caderno |
| escritos-dark.html | Destaque único, leitura editorial e índice |
| contato-dark.html | Introdução pessoal, formulário e panorama do castelo |

As internas claras e os ajustes mobile requerem validação própria. Os controles de idioma e tema serão adicionados ao header.

## Tokens extraídos da Home

| Papel | Escuro | Claro |
|---|---|---|
| Fundo | #0d0b14 | #fcfaff |
| Texto | #faf7ff | #211733 |
| Texto secundário | #c3bdcf | #534961 |
| Ação e destaque | #c39aff | #6933ae |
| Texto sobre ação | #170d25 | #ffffff |
| Superfície expandida | #191425 | #f0e9fa |
| Divisor decorativo | #30293f | #e2d9ef |

Mapear para variáveis semânticas e Tailwind. Não usar divisor decorativo como única indicação de controle. Validar contraste em imagem, foco, hover, erro e seleção. A cor do projeto fica restrita à sua narrativa.

A Home usa largura de 89% limitada a 1160 px, internas até 1120 px. Referência de corpo em 17 px e entrelinha 1,6. Títulos fluidos, espaçamento de seção 72 px no desktop e 44 px no mobile. Artigo com coluna de aproximadamente 62 caracteres, serifada. Converter medidas tipográficas para rem. Fontes finais pendentes.

## Contrato dos componentes

| Componente | Entrada e comportamento |
|---|---|
| SiteHeader / SiteFooter | Links resolvidos por idioma, menu mobile e retorno ao topo |
| LocaleSwitcher / ThemeSwitcher | Globo, sigla e nomes próprios dos idiomas, tema atual e seleção acessível |
| PageHero | Título, resumo, mídia temática, CTA opcional, um h1 |
| SectionHeading | Identificação curta, título e nível coerente com a página |
| ProjectCard | Arte, resumo e link para o detalhe via ID |
| ExpandableContent | Resumo acionável e conteúdo associado, sem link aninhado |
| TimelineItem | Organização, intervalo, função, tecnologias e histórias |
| LabEntry | Categoria, estado textual, chamada e nota |
| ArticleLayout | Autoria, leitura, índice derivado dos títulos e corpo MDX |
| ContactForm | Campos, contador, validação, feedback e integração isolada |

## Imagens e responsividade

Inventariar originais pelo papel, tema, proporção, ponto focal e texto alternativo por idioma. Preservar o avatar, o estúdio, a bússola, a bancada com Switch, o canto de escrita e o castelo. Separar os painéis diurno e noturno de Escritos e Encerramento em derivados distintos. Cards de projeto mantêm as cores originais.

Em telas estreitas, preservar a ordem de leitura, empilhar cards e reposicionar o índice antes do artigo. Evitar texto sobre áreas de contraste instável. Conferir 320, 390, 768, 1024 e 1440 px, com títulos longos em espanhol e inglês. Registrar diferenças aceitáveis e capturas na PR.

## Meta 02 · Implementação

O catálogo [assets.json](assets.json) relaciona 15 matrizes aprovadas a dimensões, hashes e derivados. Para regenerar o Hero, execute `node scripts/assets.mjs /caminho/do/acervo` com a raiz extraída do pacote de assets e depois `yarn format`. Mantenha a pasta do acervo fora de public. Apenas os derivados utilizados entram no site.

- A raiz é uma vitrine temporária e continua com noindex. A Home completa é a meta 05.
- O tema inicial segue o sistema por CSS e picture. Ao implementar o seletor na meta 03, sincronizar data-theme no elemento html com a prop theme de HeroArt e testar a preferência salva antes do primeiro download.
- Button segue o padrão shadcn/ui com Slot para links. Use a variante outline para ações secundárias. Não use disabled em links.
- PageHero recebe a mídia por composição. SectionHeading cria um h2 e ExpandableContent usa details e summary nativos. As setas são decorativas.
- O preview e a exportação usam arquivos AVIF e WebP locais, nas larguras 640 e 1200. A altura visual do Hero segue 16:9 com object-fit cover.
