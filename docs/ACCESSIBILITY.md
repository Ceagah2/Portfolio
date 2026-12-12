# Acessibilidade · objetivo WCAG 2.2 AA

[Especificação](SPEC.md) · [Referência WCAG 2.2](https://www.w3.org/TR/WCAG22/)

## Critérios aplicáveis desde a primeira tela

- Usar HTML semântico, link para pular a navegação, landmarks, título de página único e hierarquia coerente. Identificar cada região de navegação quando houver mais de uma.
- Priorizar rótulos visíveis e controles nativos. Usar aria-label para botões só com ícone quando necessário. Traduzir nomes acessíveis. Ocultar ícones redundantes da árvore acessível.
- Respeitar ordem do DOM. Não usar tabindex positivo. Reservar -1 para destinos de foco programático e 0 para controles personalizados que precisem entrar na ordem natural.
- Todas as imagens recebem alt. Descrever as informativas no idioma da página. Usar alt vazio para decoração ou imagem redundante. Se uma imagem for o único conteúdo do link, comunicar o destino.
- Contraste mínimo de 4,5:1 para texto comum, 3:1 para texto grande e 3:1 para indicadores necessários dos controles. Foco visível, não encoberto pelo menu. Alvos de pelo menos 24 × 24 CSS px ou espaçamento equivalente conforme o critério. Preferir 44 px em controles de toque.
- Suportar 200% de tamanho de texto e reflow em 320 CSS px. Confinar rolagem horizontal indispensável ao bloco, por exemplo código extenso.
- Respeitar prefers-reduced-motion na rolagem e nas transições. Manter estado legível sem animação ou distinção exclusiva por cor.

## Roteiro manual reproduzível

| Ação | Resultado esperado |
|---|---|
| Abrir a Home e pressionar Tab | Link de salto aparece e move o foco ao conteúdo principal |
| Usar Tab e Shift+Tab no header | Ordem previsível, idioma e tema são anunciados com valor atual |
| Abrir seletor e pressionar Escape | Fecha a camada e restitui foco ao acionador |
| Expandir uma nota com Enter ou Espaço | Estado aberto ou fechado é anunciado e o foco permanece no controle |
| Filtrar o Lab | Filtro selecionado e total são perceptíveis sem mover o foco |
| Seguir índice de artigo | Título correto fica visível e a leitura prossegue na seção |
| Enviar contato inválido | Erros vinculados por aria-describedby, aria-invalid e foco no primeiro campo inválido |
| Simular falha, captcha expirado e sucesso | Mensagem anunciada uma vez, nova tentativa possível e alternativa de contato disponível diante de barreira |
| Alternar idioma, tema e zoom | Conteúdo, foco e contraste preservados, sem cortes |

Executar Playwright com axe-core em páginas e estados expandidos. Cobrir os três idiomas e dois temas. Validar Sistema com preferência emulada. Complementar com teclado, NVDA com Firefox e VoiceOver com Safari quando disponíveis. Registrar navegador, tecnologia assistiva, versão, tela, resultado, falhas e reteste. Uma combinação indisponível continua pendente. Nenhuma pontuação automatizada comprova conformidade por si só.
