# Roadmap · ceagah.dev v1.0

## Atualização editorial · Home Lab v0 · 31/12/2026

- F02, F08, Q01 · Branch `docs/homelab-v0`, baseada em `feat/08-lab-mdx` onde está a narrativa existente. Atualizados card, título, estado real do experimento e MDX em português, inglês e espanhol. Mantidos ID, slug e estado editorial de prévia.
- O relato preserva a origem HomeDroid e registra o uso do Mac, SSH, Tailscale, Termius, 4G, screen e o teste de persistência. Centralizar ideias é o propósito; organização dos registros e servidor dedicado permanecem como próximos passos.
- Cenários: abrir `/pt-br/lab/homedroid/` pelo card Home Lab v0, alternar para inglês e espanhol preservando o experimento e abrir os dois detalhes por teclado. A exportação padrão deve continuar omitindo o experimento em prévia.
- Validação: formatação dos arquivos alterados, lint, tipos e dois testes de mensagens de commit aprovados. Suíte unitária: 21 de 22 testes aprovados; falha no teste existente de trajetória (`tests/career.test.ts`), cujos arquivos não foram alterados. O build público compilou, mas a auditoria existente encontrou conteúdo restrito na trajetória. A prévia compilou e suas 42 páginas passaram pela auditoria de exportação. Home Lab v0, HomeDroid e Tailscale permaneceram ausentes dos arquivos do build público verificado.
- `yarn fcheck` interrompe na formatação existente de quatro arquivos fora desta alteração. Playwright não conseguiu iniciar: o Chromium do sistema não tem seu executável e o download do navegador recebeu HTTP 403. Navegação por teclado, temas e viewports permanecem pendentes de execução em ambiente com navegador disponível. Revisão editorial das traduções pendente. Nenhum merge ou publicação nesta atualização.

### Integração da PR #14 em `feat/08-lab-mdx`

- F02, F07, F08, Q01 e Q02 · D13. O teste da Trajetória usa uma fixture isolada com experiências simultâneas e valida a ordem editorial, intervalos inválidos e IDs duplicados. A auditoria confere o atalho e o destino da WePedal nas três páginas da Trajetória em ambas as exportações.
- O Git registra arquivos de texto com LF. O CI executa `yarn fcheck` sobre o checkout e a etapa de formatação verifica os próprios arquivos do commit.
- Para reproduzir, execute `yarn fcheck` com Chromium instalado ou configure `CHROMIUM_PATH` conforme o README. As auditorias cobrem 30 páginas localizadas no build público e 42 na prévia. Home Lab v0 continua em prévia enquanto as traduções aguardam revisão editorial.
- `yarn fcheck` passou no Windows com Node 24.24.0, Yarn 1.22.22 e Edge como navegador do Playwright. Passaram formatação, lint, tipos, 22 testes unitários, 2 verificações de mensagens de commit e 53 cenários de navegador.
- O Playwright verifica a navegação do Home Lab v0 nos três idiomas, a abertura dos dois detalhes com Espaço, axe e reflow a 320 e 1440 px. As capturas ficam em `test-results/` ou no artefato `playwright` do CI. Revisão visual de Carlos pendente.
- No Edge, o Home Lab v0 passou em axe e reflow nos temas claro e escuro a 320 e 1440 px. Capturas em `test-results/homelab-temas/`.

### Liberação editorial do Home Lab v0

- F02, F08 e Q01 · D13. Depois do merge da PR #15, Carlos aprovou os textos em português, inglês e espanhol. O catálogo passa a publicar Home Lab v0 nas três rotas `/lab/homedroid/` localizadas.
- Execute `yarn fcheck` para verificar os links nos três catálogos, os detalhes nas duas exportações e a ausência dos demais experimentos em prévia no build público.
- A auditoria pública passou com 33 páginas localizadas, três a mais que a exportação da PR #15.

### Publicação do catálogo completo do Lab

- F02, F08 e Q01 · D14. A branch `feat/publish-lab` libera as duas notas e os quatro experimentos do catálogo nos três idiomas. Os quatro experimentos preservam suas rotas de detalhe.
- Execute `yarn fcheck` para verificar seis cards por catálogo, links e títulos nas doze páginas de detalhe, conteúdo privado fora do build público, filtros e troca de idioma. O Playwright registra axe e reflow a 320 e 1440 px para as páginas de detalhe em português.
- A auditoria da exportação pública passou com 39 páginas localizadas. As duas notas aparecem nos três catálogos e os dois relatos recém-liberados acrescentam seis rotas de detalhe.

[Guia de execução](AGENTS.md) · [Requisitos](docs/SPEC.md) · [Decisões](docs/DECISIONS.md)

**Situação em 12/12/2026** — Metas 01 a 09 integradas na feat/v3. Meta 10 em revisão. A validação editorial será feita em uma conversa separada.

## 01 · Fundação

**Estado** Em revisão · validação local aprovada · **Requisitos** Q01, Q02 · **Decisões** D01, D02

- [x] Inspecionar repositório e preservar arquivos existentes. Fixar versões compatíveis de Node, Yarn, Next.js, React e TypeScript. Registrar comandos reais e ambiente em README.
- [x] Configurar App Router, TypeScript strict, alias de imports, Tailwind e exportação estática. Criar página mínima sem conteúdo editorial de produção e uma 404.
- [x] Configurar ESLint, Prettier, Vitest, Testing Library, Playwright e axe-core. Implementar teste de renderização e teste de navegação sobre o build servido.
- [ ] Criar scripts de instalação reproduzível e verificação. Rodar no GitHub Actions. Registrar verificações ainda não aplicáveis, sem criar comandos vazios.
- [ ] Demonstrar em checkout limpo que o lockfile permanece estável, o HTML tem título e h1 sem JS, uma rota inexistente retorna 404 e o CI acusa quebra de teste.
- [x] Anexar resultado de yarn fcheck, captura da página mínima, caminho do build e instruções para reproduzir o teste local.

Fora desta PR ficam páginas finais, integrações externas, deploy e conteúdo real. Finalizada a fundação, registrar os comandos confirmados no guia.

## Metas 02–14

Estado inicial de cada linha: pendente. A coluna final descreve a verificação específica, além da rotina comum.

| Meta | Depende | Requisitos | Entrega e prova de aceite |
|---|---|---|---|
| 02 · Design System | 01 | Q02, Q05 | Mapear tokens, importar primitivos e catalogar assets. Demonstrar tema, foco, estados, recortes e ausência de PNGs em base64 no HTML final. |
| 03 · Idiomas e temas | 02 | F02, F03, Q01 | Provar exportação com rotas traduzidas. Testar URL direta, slug diferente, idioma ausente, preferência salva, troca de sistema e armazenamento indisponível. |
| 04 · Navegação | 03 | F01–03 | Header, footer, skip link e menu mobile. Testar Escape, foco, teclado e retorno à Home. Não expor links sem destino. |
| 05 · Home | 04 | F04, Q02 | Reproduzir as sete seções e compor os cards com dados. Comparar com os dois mockups e testar movimento reduzido. Usar fixtures somente no ambiente de teste. |
| 06 · Projetos | 05 | F05–06, Q01 | Validar manifesto, MDX e templates com três projetos. Testar link desde a Home, rota direta, detalhes expansíveis e rejeição de slugs duplicados. |
| 07 · Trajetória | 06 | F07 | Gerar timeline por dados. Testar intervalos sobrepostos e ordem dos atalhos. Preencher histórico definitivo após entrevista com Carlos. |
| 08 · Lab | 06 | F08 | Testar filtros, estado vazio, destaque opcional e exclusão de uma nota privada do build inteiro. |
| 09 · Escritos | 06 | F09 | Demonstrar lista com zero, um e vários artigos, índice, âncoras únicas, código longo, URL direta, atualização e retorno. |
| 10 · Contato | 04 | F10, Q02 | Integrar Web3Forms e hCaptcha. Testar sucesso, falha, timeout, token expirado e duplo clique com mocks. Registrar prova de entrega autorizada antes do lançamento. |
| 11 · SEO e métricas | 05–10 | Q03, Q04 | Rastrear exportação, checar reciprocidade, canonical, JSON-LD, sitemap e robots. Validar eventos únicos e ausência de dados do formulário. |
| 12 · Segurança e performance | 11 | Q05 | Validar CSP e demais headers em preview. Medir Lighthouse, recursos externos, fontes e imagens em ambos os temas. Registrar configurações da borda. |
| 13 · Auditoria | 12 | F01–10, Q01–05 | Executar matriz de telas, temas e idiomas. Testar teclado e leitores de tela. Corrigir regressões, repetir testes e documentar lacunas. |
| 14 · Publicação | 13 | Q01–05 | Revisar curadoria, destino de contato e configurações. Com autorização, publicar build identificado, verificar DNS, HTTPS, rotas, Search Console e GA4. Documentar rollback. |

## Critério comum de conclusão

- [ ] Critérios específicos demonstrados, testes executados e evidências vinculadas à PR.
- [ ] Para UI, comparar desktop e mobile, idiomas e temas. Registrar validação visual de Carlos.
- [ ] Nenhuma pendência impeditiva oculta. Revisão técnica, merge e histórico atualizados.

## Meta 08 · Páginas individuais do Lab · 29/12/2026

- Branch `feat/08-lab-mdx`. F02, F08, Q01, Q02 e Q03. A listagem e os detalhes usam o mesmo catálogo filtrado. O manifesto existente gera as três rotas do Password Generator, com retorno ao Lab, resumo localizado, canonical e alternates. As notas sem slug continuam disponíveis na listagem quando seu estado permite.
- A página usa `PageHero` e o renderizador MDX dos Projetos. O Password Generator tem narrativa nos três idiomas, com `ExpandableContent`, e a ação Experimentar abre o endereço configurado em `url` em uma nova aba.
- Para reproduzir a exportação, execute `yarn build` com `PORTFOLIO_PREVIEW=0`. Para testar também a prévia, defina `PORTFOLIO_PREVIEW=1`, rode `yarn build`, `node scripts/check-export.mjs --preview` e `yarn e2e tests/e2e/portfolio.spec.ts`. O teste percorre Home → Lab → Password Generator e troca de idioma. As capturas de 320 e 1440 px ficam em `test-results/`. A revisão visual de Carlos permanece pendente.
- Build público e verificação da exportação do Lab aprovados. A auditoria da prévia verificou 33 páginas localizadas. Lint, tipos, 21 testes unitários, 2 verificações de mensagens de commit e os 49 testes Playwright passaram. No Edge, o detalhe também passou em axe e reflow nos dois temas, a 320 e 1440 px. Capturas em `test-results/lab-temas/`.
- Na revisão das traduções e da ação Experimentar, passaram 5 testes unitários e 4 cenários do Lab no Playwright. A verificação de navegador cobre o destino do link, a troca de idioma, os títulos localizados e a abertura dos blocos expansíveis com o teclado.
- HomeDroid foi cadastrado para revisão em `preview`, com narrativa em português, inglês e espanhol. A auditoria da prévia verificou 36 páginas localizadas. Passaram 5 testes unitários e 5 cenários Playwright do Lab, incluindo acesso pela listagem, troca de idioma e abertura dos blocos expansíveis nos três idiomas.
- Once Upon a Nightmare foi cadastrado em `preview`, com os três MDX e status Em produção. A auditoria da prévia verificou 39 páginas localizadas. Passaram 5 testes unitários e 6 cenários Playwright do Lab, incluindo acesso pelo card, troca de idioma e abertura dos blocos expansíveis por teclado.
- Raccoon City Stories ganhou páginas de prévia a partir do card existente. A auditoria verificou 42 páginas localizadas. Passaram os 7 cenários Playwright do Lab, incluindo troca de idioma e abertura dos blocos expansíveis via teclado.
- No checkout Windows, `yarn fcheck` parou na etapa de formatação com CRLF. Com finais de linha automáticos, restou a divergência preexistente em `src/lib/career.ts`. A auditoria global do build público sinalizou a presença de WePedal na Trajetória, já disponibilizada no código base. O teste unitário preexistente da Trajetória falhou por intervalo inválido na fixture.

## Registro de execução

Validação em 23/12/2026: corrigida a exposição da trajetória provisória na exportação pública, preservando-a na prévia, e atualizado o teste do bloco expansível de stack. `yarn fcheck` passou: formatação, lint, tipos, 19 testes unitários, 2 testes de mensagens de commit, auditoria das exportações pública e de prévia e 47 testes Playwright. A revisão visual e editorial continua pendente. O Playwright emitiu aviso de conflito entre `NO_COLOR` e `FORCE_COLOR` no ambiente local; os testes passaram.

Favicon (Q03): ícones existentes em `public/` declarados nas páginas e na 404, com suporte a Apple Touch. Verificar o HTML estático e os arquivos servidos com `yarn e2e tests/e2e/static.spec.ts` após gerar a exportação.

Limpeza da migração: removidos os fontes e configurações da aplicação anterior e o workflow de deploy obsoleto. O Vitest mantém Vite como dependência transitiva. O padrão de commits é validado por hook local, instalado com `yarn commit:setup`; `yarn test:commits` verifica mensagens válidas e inválidas. A navegação e a exportação estática (Q01) continuam cobertas por `yarn fcheck`.

Correção da 404 (F02, Q01): o retorno passa pela entrada que respeita o idioma salvo. Verificar os três títulos com `yarn e2e tests/e2e/static.spec.ts`; sem JavaScript, o retorno permanece em português.

Copiar o bloco para cada meta iniciada e manter as anteriores.

- Meta e estado — pendente / em andamento / em revisão / bloqueada / concluída
- Branch, PR e commit
- Requisitos e cenários demonstrados
- Testes, resultado e artefatos
- Validação visual e editorial, quando aplicável
- Bloqueios e próximo passo

## Retorno de produção

Antes do deploy, identificar a última versão estável ou a configuração anterior do domínio no primeiro lançamento. Se o teste de navegação, privacidade ou contato falhar, restaurar a versão anterior, conferir o domínio e registrar a falha. Reverter separadamente configurações externas alteradas.

## Execução da meta 01 · 12/12/2026

- Branch local feat/01-fundacao, código fbef131, Q01 e Q02. Exportação em out/.
- Clone limpo, Node 24.24.0, Yarn 1.22.22, instalação com cache local e --offline --frozen-lockfile. Git permaneceu limpo após a verificação.
- [fcheck](docs/evidencias/fcheck.log) aprovado com 1 teste unitário e 3 testes Playwright em Chromium 158. Sem violações detectadas pelo axe nas duas páginas. Uma rodada anterior teve encerramento do Chromium durante a análise da 404. A suíte final passou e a [repetição](docs/evidencias/repeticao.log) passou 9 vezes em 9 execuções de teste.
- Falha controlada em cópia local com a asserção do teste invertida retornou código 1 antes do build. O teste original foi restaurado.
- Capturas da [raiz desktop](docs/evidencias/1440.png), [raiz mobile](docs/evidencias/390.png), [404 desktop](docs/evidencias/404-1440.png) e [404 mobile](docs/evidencias/404-390.png).
- Pendente vincular o remoto correto, executar o workflow e validar a falha no Actions, revisar a PR e obter aceite visual. Nenhum deploy.

## Meta 02 · Design System em revisão

Carlos confirmou que a Meta 01 funcionou localmente. A base feat/v3 recebeu os arquivos da fundação. A PR da Meta 02 ajusta as configurações herdadas do Vite.

- Q02 · Botão, títulos, Hero e detalhes nativos com foco visível. Testes de teclado, tema e axe-core em Chromium.
- Q05 · Inventário de 15 matrizes em docs/assets.json. Hero com variantes AVIF/WebP. A página de demonstração carrega uma imagem de cada vez. Os demais derivados entram nas metas das respectivas telas.
- Validação local inicial em 320, 390, 768, 1024 e 1440 px. Cinco testes unitários e cinco testes de navegador passaram. Nenhum PNG embutido no HTML da raiz.
- Pendentes revisão visual de Carlos, CI e merge na feat/v2. Preferência persistente e controle manual do tema pertencem à meta 03.

## Meta 03 · Temas (F03) em revisão

- Meta 02 integrada à feat/v3 pela PR #4. Carlos validou a prévia e solicitou acesso direto à escolha de tema.
- Seletor de tema no cabeçalho, com Claro, Escuro e Sistema. Preferência local quando disponível, sem dependência de armazenamento para trocar de tema na página.
- Verificar em Chromium a navegação por setas, persistência, mudança de preferência do sistema, variante do Hero e funcionamento sem JS. A ilustração segue o sistema sem JS. Com JS, o espaço é reservado até a hidratação para evitar baixar uma variante incorreta.
- A etapa F02 de internacionalização permanece pendente. O seletor deve integrar o menu definitivo na Meta 04.

## Meta 03 · Idiomas (F02)

PR #5 integrada na feat/v3. A raiz neutra destaca a preferência salva sem redirecionar. As três páginas estáticas têm lang, textos, controles, alt, canonical e alternates próprios. Por enquanto existe apenas a entidade Home. A página 404 global usa português. Verificar yarn fcheck e as rotas /pt-br/, /en/ e /es/. Ao trocar de uma versão antiga, limpar o cache gerado .next se o TypeScript ainda referenciar as rotas anteriores.

## Meta 04 · Navegação (F01–03)

- A PR #6 de idiomas foi integrada à feat/v3. A Meta 04 usa essa base.
- SiteHeader e SiteFooter com destino da marca por idioma, atalho para o conteúdo, menu responsivo e retorno ao topo. A troca de idioma preserva a âncora da seção e a preferência de tema.
- Os cinco destinos usam seções resumidas da prévia. Conteúdo final da Home na Meta 05. Contato encaminha ao GitHub até a Meta 10.
- Validação proposta em /pt-br/, /en/ e /es/ com Tab, Shift+Tab, Espaço, Enter e Escape. Conferir foco, mudança de viewport, recarga e preferência salva. Capturas no artefato Playwright do CI.
- Manter noindex até a etapa de publicação. Sem merge ou deploy nesta entrega.

## Ajuste após a Meta 04 · F02

PR #7 integrada. A decisão D11 substitui a tela inicial de idiomas. Validar acesso direto, parâmetros de campanha, seção, preferência salva, idioma explícito, armazenamento bloqueado e navegação sem JavaScript. Manter noindex até a etapa de publicação.

## Metas 05 a 09 · Revisão conjunta na feat/v3

Base com a PR #8 integrada. Decisão D12. A revisão visual e a aprovação dos textos continuam com Carlos.

| Meta | Entrega e cenário de revisão |
|---|---|
| 05 · F04 | Abrir a Home nos três idiomas. Comparar as sete seções, os temas e as ilustrações. Conferir rolagem com movimento reduzido. |
| 06 · F05 e F06 | Abrir os bastidores dos três projetos pela Home e pela listagem. Expandir a decisão de produto e trocar de idioma no detalhe. Conferir URL direta, canonical e alternates. |
| 07 · F07 | Seguir cada atalho na Trajetória. A ordem inclui vínculos simultâneos. Confirmar os anos e os relatos de WePedal, AMORC e IntellTech. Completar os demais vínculos desde 2020 após entrevista. |
| 08 · F08 | Combinar Web e Jogos no Lab e limpar os filtros. Conferir a contagem e o destaque. Resident Evil aparece apenas no Lab da prévia. Seleção de notas pendente. |
| 09 · F09 | Abrir o texto da palestra em preparação, seguir o índice, trocar de idioma e voltar. Conferir autoria e leitura estimada. Data de publicação pendente. |

Executar `yarn fcheck` com Chromium instalado. Conferir as capturas em test-results/ ou no artefato playwright do CI. A Home tem capturas em 320, 390, 768, 1024 e 1440 px nos dois temas. As páginas internas em português têm capturas em 320 e 1440 px. A auditoria de exportação percorre os arquivos gerados, confere destinos locais e procura um marcador de rascunho criado a cada execução. Revisão manual com leitor de tela pendente.

Contato leva ao GitHub até a Meta 10. A publicação e a liberação para indexação continuam fora deste lote.

## Meta 10 · Contato em revisão · F10, Q02, D07

A PR #9 foi integrada à feat/v3. O encerramento da Home mantém o GitHub e leva a uma página de contato por idioma. A escolha de idioma preserva a página. O hCaptcha só é carregado depois que a pessoa inicia a verificação.

- Executar `yarn fcheck`. A exportação padrão de teste não recebe chave, a prévia de teste usa uma chave fictícia e o Playwright intercepta o captcha e o envio. Conferir no artefato playwright as capturas em português, inglês e espanhol.
- Conferir foco e descrição dos erros, bloqueio de envio duplicado, campos preservados em falhas, timeout de 15 segundos, expiração, nova verificação e limpeza após resposta positiva. O sucesso indica aceitação pelo serviço.
- Carlos confirmou a criação do formulário exclusivo e a ativação do hCaptcha no Web3Forms. O build aceita a chave pública de WEB3_FORMS_API_KEY e prioriza NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY quando preenchida. Confirmar a rejeição de um token inválido e o recebimento de uma mensagem autorizada na caixa correta. Registrar data e resultado sem incluir dados pessoais. Pendentes também revisão de privacidade, textos e leitor de tela com o widget real.

## Cartão de visita digital · 01/01/2027

- F02, F03 e D02/D06: rota estática independente `/card/`, com versões em português, inglês e espanhol, acesso direto pelo QR Code e sem inclusão no manifesto editorial, menus ou rodapé do portfólio. Metadados próprios com `noindex, nofollow`; o endereço é público para quem o conhecer, não um controle de acesso.
- Layout aprovado em desktop e mobile, com o ícone CH oficial, tema do sistema por padrão, seletor de idioma, download do vCard e atalhos para portfólio, LinkedIn, GitHub e contato. O vCard contém somente nome profissional, função e site; sem telefone ou e-mail pessoal.
- Cenários de aceite: recarregar o endereço direto, navegar por teclado, alternar idioma e tema mantendo a página, baixar o vCard sem JavaScript e verificar os destinos. A auditoria das duas exportações exige o cartão e o vCard e verifica sua ausência nos links das demais páginas.
- Executar `yarn fcheck` e consultar as capturas dos dois temas em 320, 390 e 1440 px no artefato Playwright do CI. Validar o QR Code real e a importação do vCard em Android/iOS antes de enviar os cartões físicos à gráfica.
