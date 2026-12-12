# ceagah-port · ceagah.dev

Fundação do portfólio em Next.js com App Router e exportação estática. A raiz exibe uma prévia do Design System e o site inclui uma 404. O layout da Home, idiomas, temas, conteúdo e integrações entram nas próximas metas.

## Instalação

Use Node 24.24.0 e Yarn Classic 1.22.22. Na raiz do projeto, em ambiente com Node e Corepack disponíveis, execute os passos abaixo. O parâmetro --with-deps instala dependências de sistema no Linux e pode exigir privilégios. Em máquinas com essas bibliotecas disponíveis, use apenas yarn playwright install chromium.

```sh
corepack enable
yarn install --frozen-lockfile
yarn playwright install --with-deps chromium
yarn fcheck
```

## Desenvolvimento

- `yarn dev` inicia o Next em modo de desenvolvimento.
- `yarn format` aplica Prettier ao código. Markdown é revisado separadamente.
- `yarn fcheck` interrompe na primeira falha em formatação, lint, tipos, testes unitários, exportação ou testes de navegador.
- `yarn build` gera o diretório out/ com Webpack. A configuração estática não usa servidor Next em produção.
- `yarn preview` serve out/ em http://127.0.0.1:4173. Encerre antes de executar o Playwright. Esse servidor é exclusivo para testes locais.
- `yarn e2e` testa o build existente. Para usar um Chromium já instalado, defina CHROMIUM_PATH com o caminho absoluto do executável.
- O workflow em .github/workflows/ci.yml instala as dependências, executa a cadeia e coleta test-results/. Nenhum deploy é feito.

## Escopo da verificação

Playwright verifica o retorno da página inexistente à raiz por teclado sem JS. Com JavaScript, axe-core avalia as duas páginas e são gravadas capturas em 390 e 1440 px. A validação manual com leitor de tela continua necessária.

Manter noindex durante a fundação. Remover ou substituir a política temporária e verificar indexabilidade antes da publicação. O inventário editorial e Lighthouse entram nas metas correspondentes. Consulte [ROADMAP.md](ROADMAP.md) e [AGENTS.md](AGENTS.md).

## Integração na feat/v3

O projeto Next.js usa src/app, src/components, src/lib, scripts e tests. Os fontes do portfólio Vite anterior continuam no repositório como histórico. O build usa Yarn e o lockfile yarn.lock. Ao criar novas pastas de implementação, inclua-as nas verificações de TypeScript, ESLint, Prettier e na detecção de classes do Tailwind.

Consulte [Design System](docs/DESIGN_SYSTEM.md) para reproduzir os derivados do Hero.
