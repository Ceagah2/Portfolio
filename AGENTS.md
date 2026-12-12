# ceagah.dev · Guia de trabalho

Base de planejamento v1.0 · 12/12/2026 · Carlos Henrique

O portfólio reúne carreira, produtos, experimentos e escritos. Preserve a voz do Carlos e a identidade visual aprovada. A aprovação dos layouts não libera o conteúdo dos protótipos para publicação.

## Onde começar

1. Consulte [ROADMAP.md](ROADMAP.md) para localizar a meta, os pré-requisitos e as evidências existentes.
2. Leia os requisitos em [SPEC.md](docs/SPEC.md) e as escolhas em [DECISIONS.md](docs/DECISIONS.md).
3. Consulte [arquitetura](docs/ARCHITECTURE.md), [design](docs/DESIGN_SYSTEM.md), [conteúdo](docs/CONTENT.md) e [acessibilidade](docs/ACCESSIBILITY.md) conforme o escopo.
4. Confira o estado do Git e as instruções mais próximas dos arquivos alterados. Preserve trabalho em andamento. Se uma instrução atual de Carlos alterar o plano, registre a decisão afetada.

## Fluxo por meta

- Comece pelos comportamentos observáveis. Relacione cada mudança a um requisito e a pelo menos um cenário de teste. Registre lacunas antes de implementar.
- Use uma branch por meta, por exemplo `feat/01-fundacao`. Mantenha a PR focada. Use Codex diretamente nesta etapa.
- Procure componentes existentes antes de criar outros. Separe conteúdo de apresentação e traduza textos visíveis, metadados e nomes acessíveis.
- Confira a exportação estática. Não introduza servidor próprio, dependência de sessão no servidor ou conteúdo remoto obrigatório durante a navegação.
- Execute os testes afetados e `yarn fcheck` assim que a meta 01 disponibilizar o comando. Diferencie testes executados, falhos e indisponíveis. Nunca substitua verificações por scripts que sempre passam.
- Atualize o roadmap na mesma PR. Registre como reproduzir os testes, anexos visuais e pendências. Carlos valida alterações visuais. Merge e publicação seguem a autorização dada para a tarefa.

## Limites editoriais e operacionais

Use fixtures isoladas nos testes. Rascunhos, notas de entrevista, dados profissionais confidenciais, segredos e dados de contato de terceiros não podem aparecer no build público. Não envie mensagens reais durante testes automatizados. Não publique o site ao validar uma PR.

## Modelo de descrição da PR

- Meta, requisitos e decisões relacionadas
- Comportamento anterior e novo
- Comandos executados e resultados
- Evidência visual por tema e viewport, quando aplicável
- Teclado, acessibilidade, traduções e exportação
- Pendências, riscos e como reverter a alteração

## Comandos da Meta 01

Node 24.24.0 e Yarn 1.22.22. Use `yarn install --frozen-lockfile` e instale o Chromium do Playwright conforme [README.md](README.md). Execute `yarn fcheck` antes da PR. Para investigar uma falha use `yarn format:check`, `yarn lint`, `yarn typecheck`, `yarn test`, `yarn build` e `yarn e2e`. O último depende da exportação atualizada em out/.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
