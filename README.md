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

O projeto Next.js usa src/app, src/components, src/lib, scripts e tests. O build usa Yarn e o lockfile yarn.lock. Ao criar novas pastas de implementação, inclua-as nas verificações de TypeScript, ESLint, Prettier e na detecção de classes do Tailwind. O Vitest mantém o Vite como dependência transitiva dos testes.

## Mensagens de commit

Execute `yarn commit:setup` uma vez em cada clone para ativar o hook local. Ele configura `core.hooksPath` para `.githooks`, substituindo eventual configuração anterior. As mensagens seguem `tipo(escopo): descrição`, com escopo opcional e `!` para mudanças incompatíveis, por exemplo `feat(home): add project cards` ou `fix: correct navigation`. Os tipos aceitos são `build`, `chore`, `ci`, `docs`, `feat`, `fix`, `perf`, `refactor`, `revert`, `style` e `test`. Use inglês nas mensagens. Execute `yarn test:commits` para testar o validador. O hook é local e pode ser ignorado com `--no-verify`.

Consulte [Design System](docs/DESIGN_SYSTEM.md) para reproduzir os derivados do Hero.

## Revisão das Metas 05 a 09

Use Node 24.24.0 e Yarn 1.22.22. Para revisar a prévia com os textos provisórios, rode `yarn install --frozen-lockfile` e `yarn dev`. Acesse `/pt-br/`, `/en/` ou `/es/`. A raiz entra direto na Home.

Para revisar o HTML estático, rode `yarn build:preview` e depois `yarn preview`. O comando `yarn fcheck` verifica as duas exportações, termina com a prévia em `out/` e usa essa versão no Playwright. Não publique essa pasta. O comando `yarn build` sem PORTFOLIO_PREVIEW gera a versão restrita, ainda com noindex.

- `src/lib/manifest.ts` resolve rotas e traduções. Cada detalhe usa o ID do registro e um arquivo MDX por idioma em `src/lib/content/<id>/`. MDX é código executável durante a geração. Aceite apenas arquivos revisados do repositório.
- `src/lib/career.ts` contém os vínculos provisórios. `src/lib/lab.ts` e `src/lib/writing.ts` controlam os itens editoriais. Registros em draft ou review ficam fora das duas exportações. O estado preview aparece apenas no desenvolvimento e na prévia explícita. O estado published exige liberação editorial de todas as traduções. Atualize as sentinelas de `scripts/check-export.mjs` quando houver autorização.
- Para gerar as imagens, execute `node scripts/assets.mjs /caminho/do/kit` e `yarn format`. O script lê as matrizes do pacote aprovado, gera WebP e variantes do Hero e atualiza `docs/assets.json`.

## Contato · Meta 10

O botão na Home leva a `/pt-br/contato/`, `/en/contact/` ou `/es/contacto/`. Sem uma chave de acesso, o formulário fica desabilitado e a página indica o GitHub. O formulário envia diretamente do navegador.

1. Crie ou selecione o formulário do portfólio no painel Web3Forms e confirme o e-mail de destino. Ative a exigência de [hCaptcha](https://docs.web3forms.com/getting-started/customizations/spam-protection/hcaptcha) nesse formulário.
2. Mantenha `WEB3_FORMS_API_KEY` no `.env` existente ou use `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY` conforme [o exemplo](.env.example). O nome com prefixo público tem prioridade quando preenchido. O Next.js inclui o valor escolhido no cliente durante a compilação. A integração usa a site key padrão do Web3Forms. Só defina `NEXT_PUBLIC_HCAPTCHA_SITE_KEY` quando a conta estiver configurada com site key própria. Nunca coloque a chave secreta no cliente.
3. Reinicie `yarn dev` ou gere novamente a exportação. Para verificar a prévia configurada use `yarn build:preview` e `yarn preview`. As variáveis públicas ficam no JavaScript exportado.
4. Com autorização para o teste real, use uma mensagem sem dados sensíveis, confirme o recebimento na caixa de destino e verifique a proteção no provedor. Não inclua o conteúdo da mensagem nem e-mail nos registros de teste.

O comando `yarn fcheck` substitui a chave nas duas exportações de teste. Ao final, `out/` contém a prévia de testes com chave fictícia. Use `yarn build` para gerar uma nova exportação com a configuração do ambiente. Não publique o resultado de fcheck.

Para testar a entrega, reinicie `yarn dev` e acesse `/pt-br/contato/`. O resultado de `yarn fcheck` contém apenas uma chave de teste. Para usar a chave local com a exportação estática, gere novamente com `yarn build:preview` antes de executar `yarn preview`.

### CSP da página de contato

O projeto estático ainda não define uma CSP ativa. Se houver política na hospedagem, verificar em modo de relatório as diretivas de script, frame, estilo e conexão para os domínios indicados na [documentação do hCaptcha](https://docs.hcaptcha.com/#content-security-policy-settings). A requisição de envio usa `connect-src` para `https://api.web3forms.com`. Esta integração não requer adicionar permissões globais a todas as páginas.
