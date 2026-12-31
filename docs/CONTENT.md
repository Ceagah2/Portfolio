# Conteúdo e idiomas

[Requisitos](SPEC.md) · [Arquitetura](ARCHITECTURE.md)

## Regra de publicação

Separar aprovação visual, aprovação editorial por tradução e estado real do projeto. Um experimento arquivado pode ter uma história pública. Um produto ativo pode ter uma página ainda privada.

| Conteúdo | Orientação |
|---|---|
| Home | Voz pessoal e direta. Demonstrar engenharia por exemplos. Sem indicadores artificiais ou comparações com outros desenvolvedores. |
| Projetos | Veylis, Ascension e ceagah.dev. Registrar o problema, alternativas consideradas, motivo real da escolha, resultado e aprendizado. Identificar claramente trabalho em curso. |
| Veylis | Validar a história e as justificativas com Carlos. Remover enumerações de status HTTP. |
| Ascension | Apoiar quem precisa começar ou retomar hábitos por meio de desafios. Preservar o símbolo do primeiro passo laranja. |
| Trajetória | Aguardar a lista completa desde 2020. Aceitar vínculos simultâneos. Confirmar dados e permissão antes de citar números, clientes e detalhes internos. |
| Lab | Carlos seleciona as ideias públicas. Resident Evil pertence ao Lab. Nenhum exemplo de mockup recebe aprovação automática. |
| Escritos | Primeiro candidato: “Procurar o seu emprego também é um emprego”. Registrar motivação, ensaios e insights. Adicionar relatos do evento somente depois de acontecer. |
| Contato | Validar links e endereço de recebimento. Nunca expor endereço de destino como configuração desnecessária no HTML. |

## Contrato de dados proposto

Separar metadados comuns em `src/content/projects/veylis/index.ts` e texto em `pt-BR.mdx`, `en.mdx` e `es.mdx`. Mensagens de interface são catálogos separados. Exemplo deliberadamente em rascunho, com apenas uma tradução em preparação.

```ts
export default {
  id: 'veylis',
  kind: 'project',
  cover: 'project-veylis',
  status: 'in-development',
  locales: {
    'pt-BR': { slug: 'veylis', title: 'Veylis', state: 'draft' }
  }
}
```

Validar com Zod. Exigir ID estável, tipo, slug único por coleção e idioma, título, resumo, SEO, mídia válida quando usada e corpo correspondente. Para artigos, exigir autor e data real de publicação quando liberados. Para experiências, início, fim opcional, organização e função. Não presumir precisão mensal sem fonte.

Estados propostos por tradução: draft, review, approved, published. Somente published entra no manifesto público após autorização editorial. Não copiar diretórios de rascunhos para public. Não importar tudo e filtrar apenas no cliente. MDX somente do repositório confiável, com componentes revisados.

## Caminhos

| Entidade | pt-BR | en | es |
|---|---|---|---|
| Início | /pt-br | /en | /es |
| Projetos | /pt-br/projetos | /en/projects | /es/proyectos |
| Trajetória | /pt-br/trajetoria | /en/career | /es/trayectoria |
| Lab | /pt-br/lab | /en/lab | /es/lab |
| Escritos | /pt-br/escritos | /en/writings | /es/escritos |
| Contato | /pt-br/contato | /en/contact | /es/contacto |

Projetos e escritos acrescentam o slug local à coleção. Resolver mudança de idioma por ID, sem substituir fragmentos de texto na URL. Usar pt-BR no atributo lang do português. A URL explícita prevalece sobre preferência local.

## Experimentos do Lab

1. Adicione o registro ao catálogo em `src/lib/lab.ts`. Use um `id` único e estável, preencha `title`, `body`, `topics` e `status` nos três idiomas e indique o estado editorial em `state`. Reserve `body` para o resumo usado no card, na abertura e na descrição da página.
2. Para criar um detalhe, defina o `slug` usado nos três idiomas e crie `src/lib/content/<id>/pt-br.mdx`, `en.mdx` e `es.mdx`, como nos Projetos. Comece os títulos do MDX em `##`. Use `<ExpandableContent summary="…">` para os detalhes que podem ficar recolhidos.
3. Configure `featured` se o experimento puder entrar em destaque. Preencha `url` com o endereço em produção para exibir a ação Experimentar no card e no detalhe. Preencha `repositoryUrl` para vincular o repositório público no detalhe.
4. Use `draft` ou `review` durante a preparação, `preview` para revisão no desenvolvimento e no build de prévia, e `published` após liberar as três versões. O manifesto gera as rotas do Lab a partir dos registros visíveis que têm slug.

O Password Generator serve de referência para a estrutura de rotas, a ação Experimentar e a narrativa em MDX nos três idiomas.

### Home Lab v0 · evolução do HomeDroid · 31/12/2026

O relato passa da intenção de comprar um Android para a infraestrutura inicial validada com o Mac. Preservar a origem no YouTube e os três celulares que não carregavam. Tailscale fornece o acesso pela VPN; Termius é o cliente SSH no Android; screen mantém a sessão após desconectar; a configuração de energia mantém o Mac acordado. O acesso pelo 4G e o teste de tarefa após desconexão foram confirmados por Carlos.

O objetivo é centralizar ideias em arquivos no ambiente pessoal. Organização dos registros, backup, disponibilidade prolongada e servidor dedicado são evolução futura. Não apresentar o Codex como modelo executado localmente. O título e o resumo passam a Home Lab v0, preservando o ID e o slug `homedroid` e o estado editorial `preview` para revisão das três traduções.

Carlos aprovou os textos em português, inglês e espanhol. O registro passa para `published` com o mesmo slug nos três idiomas.

### Liberação do catálogo do Lab

A pedido de Carlos, os seis itens atuais ficam públicos em português, inglês e espanhol. Uma ilustração por vez e Até onde dá para ir com Tab? são notas do catálogo. Once Upon a Nightmare, Resident Evil · Raccoon City Stories, Home Lab v0 e Password Generator têm página de detalhe. O fluxo de revisão continua disponível para novos itens.

## Antes de liberar um item

1. Validar fatos com Carlos e remover informações de terceiros ou material confidencial.
2. Revisar o texto em cada idioma, incluindo rótulos, alt, SEO, links, datas e exemplos.
3. Visualizar ambos os temas. Testar o item por URL direta e pelo índice.
4. Conferir que os arquivos gerados contêm apenas as versões liberadas. Buscar uma string sentinela de fixture privada em todo o diretório exportado.
