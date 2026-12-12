# Especificação funcional · ceagah.dev

[Guia](../AGENTS.md) · [Plano de entregas](../ROADMAP.md)

## Produto

Quem está recrutando deve conseguir identificar a especialidade do Carlos, avaliar uma experiência e entrar em contato. Quem quer conhecer o trabalho em profundidade deve conseguir seguir uma decisão desde o problema até os aprendizados. O Lab e os Escritos mostram interesses pessoais e ideias em elaboração, com curadoria.

## Contratos de navegação

| ID | Área | Comportamento verificável |
|---|---|---|
| F01 | Estrutura | A marca leva à Home no idioma atual. Header e footer funcionam com teclado. Links internos usam âncoras ou rotas reais, inclusive ao abrir em nova aba. |
| F02 | Idiomas | Português, English e Español preservam a entidade aberta. A URL define o idioma. Atualizar ou compartilhar a URL preserva o conteúdo. |
| F03 | Tema | Claro, Escuro e Sistema. A primeira visita segue o sistema. A escolha persiste quando possível. Mudar o sistema só afeta o modo Sistema. |
| F04 | Home | Abertura, Projetos, Como eu trabalho, Trajetória, Lab, Escritos e Contato nessa ordem. Rolagem suave respeita a preferência de movimento. |
| F05 | Projetos | Veylis, Ascension e ceagah.dev. Cada card usa “Ver os bastidores” e leva ao detalhe equivalente. A listagem completa reutiliza os cards. |
| F06 | Detalhe | Resumo, origem e problema, produto, stack e justificativas, processo com SDD, decisões, aprendizados e evolução. Detalhes expansíveis mantêm a página legível. Omitir seções sem material aprovado. |
| F07 | Trajetória | Linha do tempo orientada a dados, com empresas simultâneas, projetos, contexto, responsabilidades e aprendizados. Cada atalho aponta para a experiência correta. |
| F08 | Lab | Um destaque opcional e notas filtráveis por assunto. Mostrar estado do experimento, contagem e ação para limpar filtros. Somente itens liberados. |
| F09 | Escritos | Uma publicação pode ocupar todo o destaque sem repetição ou filtros vazios. Artigo com URL própria, tempo de leitura, índice por títulos e retorno à lista. |
| F10 | Contato | Nome, e-mail e mensagem. Validação acessível, hCaptcha e Web3Forms. Tratar envio em curso, sucesso, falha, expiração e nova tentativa. |

## Cenários de aceite

- **F02** — em um artigo com slug traduzido, alternar para espanhol abre o mesmo artigo. Se uma tradução ainda não existir, o menu informa indisponibilidade. Não fabricar uma página traduzida.
- **F04–06** — abrir Ascension mostra a proposta de começar e retomar hábitos. O visitante pode voltar à vitrine pelo navegador. SDD aparece em decisões reais, sem comparação com outros profissionais.
- **F07–09** — publicar um item por meio de dados e MDX atualiza os índices sem editar componentes. Um rascunho fica ausente do HTML, dos dados enviados ao navegador e do sitemap.
- **F10** — em erro de rede, preservar campos e permitir nova tentativa. Duplo clique durante envio dispara uma única requisição. Só confirmar entrega ao serviço após resposta positiva. Conferir recebimento na caixa de destino em teste autorizado.

## Qualidade transversal

| ID | Aceite |
|---|---|
| Q01 | HTML estático com conteúdo principal legível sem JavaScript, rotas diretas e 404 real. |
| Q02 | WCAG 2.2 AA como alvo, validado conforme [plano de acessibilidade](ACCESSIBILITY.md). |
| Q03 | Metadados localizados, canonical, alternates, sitemap, robots e dados estruturados coerentes com o conteúdo publicado. |
| Q04 | GA4 mede aquisição e ações sem texto livre, dados pessoais do formulário ou eventos duplicados. |
| Q05 | Validar performance, cabeçalhos, recursos externos e imagens conforme [arquitetura](ARCHITECTURE.md). |

Ficam fora da primeira versão o CMS, as contas de leitor, os comentários, o banco próprio e a publicação automática de ideias privadas.
