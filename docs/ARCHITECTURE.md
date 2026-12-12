# Arquitetura · publicação estática

[Requisitos](SPEC.md) · [Decisões](DECISIONS.md)

## Aplicação

Next.js App Router, React, TypeScript strict e Yarn. Usar Tailwind, shadcn/ui e Lucide para interface, next-intl para mensagens e formatação, MDX para narrativas, Zod para validar dados e React Hook Form para contato. Confirmar versões compatíveis na meta 01 e fixar runtime, package manager e lockfile.

| Local proposto | Responsabilidade |
|---|---|
| src/app | Rotas, layouts, metadados e composição |
| src/components/ui | Primitivos locais do shadcn/ui |
| src/components/layout e shared | Estrutura global e componentes editoriais |
| src/features | Comportamentos específicos de contato, Lab e preferências |
| src/content | Registros e MDX confiável |
| src/i18n | Catálogos, locales e resolução de URLs |
| src/lib | Validação, SEO, analytics e adaptadores externos |
| src/styles | Tokens semânticos, tipografia e estilos globais |
| public | Apenas artefatos públicos otimizados |
| tests | Fixtures, testes de integração e Playwright |

## Do conteúdo ao HTML

1. Validar registros e separar publicáveis antes de criar imports. Gerar um manifesto por locale com ID estável e caminhos traduzidos. Ver [contrato editorial](CONTENT.md).
2. Exportar com `output: 'export'`. Proposta para rotas traduzidas: gerar `[locale]/[...segments]` a partir do manifesto via `generateStaticParams`, com Home em `[locale]/page.tsx`. Validar rota raiz e layouts raiz com o atributo lang correto no protótipo da meta 03.
3. Gerar HTML e metadata a partir do mesmo registro. Renderizar conteúdo no build. Isolar JS interativo em ilhas pequenas para tema, menu, formulário, filtros e medição.
4. Servir `out/` no Cloudflare Pages. Testar URL profunda recarregada, caminhos inexistentes e arquivos estáticos com o mesmo padrão de barra final usado nos canonicals. Sem fallback universal para a Home.

A raiz entrega HTML da Home em português. Antes da primeira pintura, um script envia apenas o acesso sem idioma ao endereço localizado conforme D11. Preservar query e fragmento. Incluir o script na política CSP antes da publicação. Não depender de middleware, cookies de servidor, ISR, Server Actions ou otimização dinâmica de imagens.

## Integrações

- Pré-gerar WebP e AVIF em larguras adequadas. Usar picture e srcset ou loader compatível com exportação. Definir largura e altura. Verificar a transferência da variante ativa, inclusive quando o tema salvo difere do sistema.
- Enviar contato diretamente ao Web3Forms. A chave de acesso do formulário e a site key do captcha ficam visíveis no cliente. Manter segredos de verificação fora do front. Confirmar suporte da conta e rejeição de token inválido pelo serviço. Se indisponível, registrar bloqueio antes de mudar a arquitetura.
- Separar ambientes de preview e produção. Configurar destino, chaves públicas, domínio e identificador GA4 fora dos componentes. Simular integrações nos testes.
- Medir origem por aquisição e UTMs. Eventos propostos: `view_project`, `view_career`, `visit_lab`, `read_article`, `click_github`, `click_linkedin`, `change_language`, `change_theme`, `contact_success`. Definir leitura como chegada ao fim do artigo, uma vez por visita. Usar IDs editoriais e enums permitidos. Evitar pageviews duplicadas. Validar preferências de privacidade antes da coleta e excluir parâmetros ou títulos sensíveis.

## Busca, segurança e desempenho

- Uma canonical absoluta por tradução. Alternates recíprocos incluindo a própria URL. Proposta de x-default na raiz para Home e na tradução padrão equivalente para páginas internas. Gerar sitemap e robots a partir do domínio de produção. Preview sem indexação. Verificar Search Console após publicação.
- JSON-LD por entidade visível, como Person, WebSite, CreativeWork, BlogPosting e BreadcrumbList. Títulos, descrições, cards sociais e imagens localizados. Nenhuma promessa de posição no Google.
- HTTPS, CSP testada com scripts do Next, tema, GA4 e captcha, frame-ancestors, nosniff, Referrer-Policy e Permissions-Policy. Validar CSP primeiro em relatório. Avaliar WAF e rate limiting conforme plano. Robots orienta crawlers. Regras na borda do site não cobrem requisições diretas ao Web3Forms.
- Metas Lighthouse em produção local, mediana de três execuções mobile por modelo de página: performance ≥ 95, acessibilidade, SEO e boas práticas 100. Registrar relatório e desvios. Metas de campo no p75 quando houver amostra suficiente: LCP ≤ 2,5 s, INP ≤ 200 ms, CLS ≤ 0,1. Não deduzir INP de laboratório.

## Verificação

`yarn fcheck` deve encadear formatação em modo check, ESLint, TypeScript, validação editorial, Vitest e Testing Library, build e testes Playwright com axe-core sobre a exportação. Acrescentar verificações reais conforme a ferramenta entrar no roadmap. GitHub Actions executa a cadeia e Lighthouse CI registra relatórios em job próprio. Não usar credenciais de produção em PRs.
