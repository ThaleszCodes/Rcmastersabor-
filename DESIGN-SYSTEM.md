# RC Master Sabor — sistema de design

A fonte de verdade é `app/design.css` (variáveis CSS). `app/globals.css` contém os estilos compartilhados e os módulos CSS mantêm a composição local. O sistema vale para loja, carrinho, formulário e painel.

| Papel | Regra |
|---|---|
| Marca | Vinho #75091c, vermelho #b40e24, dourado #ffbd39 |
| Comprar | Verde #086344, escurece ao passar o mouse |
| Contato WhatsApp | Verde #08733e |
| Fundo e leitura | Branco, creme, texto escuro e divisores discretos |
| Texto | Nunito Sans em controles e conteúdo; Oswald em títulos publicitários; Caveat na assinatura |
| Espaço | Base de 4 px, com 8, 12, 16, 20, 24, 32, 40, 48, 64 e 96 px; respiro entre seções responsivo |
| Geometria | Ação 12 px, campo 10 px, painel 20 px, selo 6 px |
| Profundidade | Sombra de card, elevação, painel e barra fixa. Listas simples usam divisores |
| Toque | Mínimo 44 px; ação principal 48 px |
| Movimento | Entradas 740–880 ms; microinterações 260 ms; redução de movimento respeitada |

## Componentes e estados

- `.btn`: ação principal da marca; `.wa`: contato pelo WhatsApp. O botão de compra do cardápio usa `--pedido` e `--pedido-hover`.
- Links e ações secundárias são discretos; o foco de teclado tem contorno dourado e contraste vinho. Campos usam contorno vinho ou foco compartilhado.
- Selecionado, indisponível e erro têm cores próprias, acompanhadas de texto, ícone ou estado semântico.
- Preços têm numerais tabulares; títulos, descrições e ações têm hierarquia consistente.
- Imagens de produto são PNGs individuais transparentes; as imagens ampliadas mantêm as fotos originais. Recortes, ondas, fundos publicitários e ilustrações preservam seus tons e proporções artísticos.
- Não transforme cada informação em um card. Use divisores, espaçamento e agrupamento.

Antes de publicar uma alteração visual, revise o mobile de 320 a 390 px e o desktop, confirme foco, estados vazios e indisponíveis, e confira a preferência de redução de movimento. Use os tokens existentes antes de criar novos.

## Hierarquia visual

- A abertura concentra a promessa, a fotografia principal e o botão de entrada no cardápio. Categorias e instruções usam ações de apoio sem preenchimento.
- Títulos editoriais, grupos e nomes de produtos têm escalas próprias. Oswald permanece nas chamadas de marca; títulos funcionais usam Nunito Sans. Em listas agrupadas, nomes de produtos são H4 abaixo de H3; em filtros, são H3 abaixo do H2.
- No cardápio, nome e preço são os pontos de leitura; descrição e metadados têm menor peso. Categoria ativa fica identificada pelo sublinhado e peso, com seletor visível no celular. Verde permanece reservado à compra e ao contato.
- Total do carrinho domina os valores intermediários. A pergunta aberta no FAQ se distingue das demais pelo peso e cor.
