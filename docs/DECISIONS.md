# Registro de decisões · 12/12/2026

[Guia](../AGENTS.md) · [Roadmap](../ROADMAP.md)

## Direção acordada

| ID | Escolha | Motivação e impacto |
|---|---|---|
| D01 | Planejar primeiro e implementar por metas com Codex | Revisar cada entrega com testes e evidência visual. Início sem Maestri. |
| D02 | Next.js estático no Cloudflare Pages, sem backend próprio | Conteúdo editorial versionado. Mudanças exigem novo build. Integrações dinâmicas usam serviços externos. |
| D03 | React, TypeScript strict, Tailwind, shadcn/ui e Lucide | Reutilizar comportamento e preservar identidade autoral. Os componentes locais precisam de manutenção. |
| D04 | MDX, catálogos next-intl e URLs localizadas | Permitir publicação incremental por idioma. Manter relações por ID entre páginas. |
| D05 | Escuro, Claro e Sistema com ilustrações próprias | Usar os arquivos originais salvos por Carlos. Gerar derivados otimizados e validar recortes. |
| D06 | WCAG 2.2 AA e SEO desde a fundação | Semântica e metadados entram nas metas de tela. Auditoria final consolida evidências. |
| D07 | React Hook Form, Zod, Web3Forms e hCaptcha | Receber mensagens sem servidor próprio. Validar integração real antes de publicar. |
| D08 | GA4 e Search Console | Medir origem e uso com limites de privacidade. Não enviar conteúdo do formulário. |
| D09 | Curadoria editorial separada da aprovação de layout | Preservar a narrativa pessoal e impedir exposição de rascunhos. Projetos profissionais e Lab têm papéis distintos. |

## Propostas desta primeira versão

- P01 · Raiz neutra com seletor, idioma na URL e ausência de redirecionamento obrigatório. Provar a solução na meta 03.
- P02 · Estados de publicação por idioma e geração por manifesto. Testar ausência de rascunhos nos artefatos.
- P03 · Usar a página de detalhes como destino de “Ver os bastidores”. O mockup da Home usa expansão local. Validar o fluxo integrado na meta 06.
- P04 · Abrir a página completa de Contato a partir do encerramento da Home, mantendo o GitHub disponível.

## Pendências por momento

- Fundação: versões efetivas, repositório, branch padrão e ambiente de integração.
- Design: fontes definitivas, originais por tema e telas internas claras.
- Conteúdo: carreira desde 2020, histórias reais dos projetos, itens públicos do Lab e revisão da palestra.
- Integrações: conta e destino Web3Forms, opções do captcha, política de privacidade, propriedade GA4, Search Console e permissões Cloudflare.
- Publicação: confirmar conteúdo público por idioma, entrega de e-mail, domínio, versão de retorno e autorização.

Para revisar uma decisão, acrescentar data, contexto, alternativa, consequência e PR. Marcar a decisão anterior como substituída e preservar o histórico.

## D10 · Fundação local

Usar Node 24.24.0, Yarn 1.22.22 e versões diretas exatas no package.json. A exportação usa Webpack e caminhos com barra final. O preview local inclui 404 real e só escuta na interface de loopback. A raiz está em português com noindex temporário. Revisar a raiz na meta 03 e a política de indexação na meta 11. Repositório remoto ainda não vinculado.

A linha 9 do ESLint está fora de suporte. Os plugins eslint-plugin-react, eslint-plugin-import e eslint-plugin-jsx-a11y desta instalação declaram compatibilidade até a linha 9. Mantemos 9.39.5 por compatibilidade e registramos a atualização da cadeia de lint como pendência técnica.

## D11 · Entrada direta na Home

Substitui P01 após a validação da Meta 04. Carlos dispensou a escolha inicial de idioma. O menu continua disponível. A regra adotada para a raiz prioriza a escolha explícita salva, o primeiro idioma compatível do navegador e por fim pt-BR. Links localizados abrem como compartilhados e não alteram a preferência manual. Sem JavaScript, a raiz exibe a Home em português com links para os demais idiomas.

## D12 · Revisão conjunta e conteúdo provisório · 12/12/2026

Por solicitação de Carlos, as Metas 05 a 09 compartilham uma branch e uma PR para feat/v3. A exceção vale para este lote. Mantemos a entrada direta definida em D11.

O modo de revisão permite conferir as páginas com conteúdo provisório nos três idiomas sem liberar material no build padrão. No desenvolvimento e na exportação de prévia, o portfólio contém os exemplos editoriais preparados para esta revisão. A exportação padrão omite as narrativas MDX provisórias, os vínculos, as notas e o artigo em preparação. O site permanece com noindex. Textos de apresentação da Home e resumos dos projetos ainda precisam de revisão antes do lançamento.

A validação editorial é conjunta para as três traduções nesta etapa. Para liberar versões em datas diferentes, será necessário separar os estados por idioma e adaptar alternates e seletor às traduções disponíveis.

## D13 · Integração editorial de fim de ano · 31/12/2026

A pedido de Carlos, integrar a PR #14 à branch `feat/08-lab-mdx` e reunir as mudanças em uma PR para `main`. A exportação pública segue a ordem editorial e a publicação da Trajetória já adotadas em `main` nos commits `545d96f` e `6b60d68`. Home Lab v0 segue em prévia durante a revisão das três traduções. O CI verifica os arquivos do commit diretamente com `yarn fcheck`.

Após a integração da PR #15, Carlos aprovou as três traduções do Home Lab v0. A aprovação libera esse experimento para a exportação pública.

## D14 · Publicação do catálogo completo do Lab

Após a PR #16, Carlos autorizou a publicação dos seis itens existentes no Lab em português, inglês e espanhol. Aplicamos `published` a cada item atual. Os estados editoriais continuam a controlar a visibilidade dos próximos itens.
