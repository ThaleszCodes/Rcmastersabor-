# RC Master Sabor

Landing page e cardápio digital em Next.js, TypeScript e Tailwind CSS.

## Desenvolvimento

Use Node.js 22, execute `npm ci` e `npm run dev`. Para validar a versão de produção, execute `npm run build`.

## Vercel

Importe a raiz do repositório com o preset Next.js. A variável NEXT_PUBLIC_WHATSAPP recebe o número comercial com DDI e DDD, somente dígitos. Sem ela, o pedido funciona como prévia. Após configurar, gere novo deploy.

Produtos e preços são ilustrativos até a revisão da loja. Edite os dados em `data/catalogo.ts`. As sete seções ficam em `components` e os recursos visuais em `public`.


## Categorias

Edite os grupos e produtos em `data/catalogo.ts`. Reserve o ID 0 para Todos. Use um ID único e estável por grupo e informe esse ID em `categoria` no produto. O nome e a ordem podem mudar sem alterar os vínculos. Ao remover um grupo, reatribua seus produtos antes de publicar.

Os grupos com produtos aparecem nos filtros. Para as três placas da faixa, mantenha cada arte vinculada a um único grupo. Sem produtos, o grupo sai da faixa e dos filtros. Os recortes em `components/Categorias.tsx` correspondem às fotos originais. Ao substituir uma foto, revise seu contorno.

Execute `node --experimental-strip-types --test tests/*.mjs` com Node 22.6 ou superior. Para publicar as alterações, gere um novo build.

## Destaque da semana

Em /admin/destaque, entre com a senha definida em RC_ADMIN_KEY no ambiente Production da Vercel. Mantenha essa variável e BLOB_READ_WRITE_TOKEN apenas no servidor. Para trocar a senha, altere RC_ADMIN_KEY e faça novo deploy. O projeto usa um Vercel Blob privado para a configuração e a imagem. Salvar no painel dispensa novo deploy.

Use IDs estáveis nos produtos. Marque disponivel como false para retirar um produto do catálogo e do destaque. Sem preço promocional, vale o preço do catálogo. A troca de produto limpa foto e desconto. Os horários são de Brasília (UTC−3), com início inclusivo e término exclusivo. A seção e o selo desaparecem ao término. Páginas abertas consultam alterações a cada minuto e ao voltar à aba.

## Cardápio e personalização

Em `data/catalogo.ts`, use centavos inteiros para preço e adicional. A primeira opção de tamanho ou sabor é a padrão, sem acréscimo. O desconto do destaque altera a base. Cada complemento é cobrado por unidade. Os itens com `esgotado: true` continuam visíveis, com o pedido bloqueado. Use `novidade: true` somente para lançamentos confirmados. O selo de mais vendido depende de `vendas` de todos os itens no mesmo período e de um líder único.

A prévia usa imagens geradas, preços e opções de exemplo. Antes de liberar vendas, valide com a loja o nome, a foto, a descrição, as porções, os sabores, os ingredientes removíveis, os preços, o estoque e os alergênicos de cada combinação. Em `alergenicos`, informe somente dados confirmados. Mantenha os avisos até a validação.

## Carrinho

As escolhas ficam no navegador por 24 horas a partir da última alteração. A restauração ignora dados expirados. A rota POST /api/carrinho consulta a disponibilidade cadastrada e a oferta em vigor antes da revisão e novamente antes de preparar a mensagem. As observações permanecem no dispositivo até a abertura do WhatsApp. A revisão não reserva estoque nem confirma a compra.

Se houver uma taxa fixa de entrega, configure TAXA_ENTREGA_CENTAVOS no servidor e publique novamente. Use um inteiro em centavos, inclusive 0 se a entrega for gratuita. Sem valor, o site informa que a taxa será confirmada e mostra o total sem entrega.

### Finalização por WhatsApp

O número brasileiro em NEXT_PUBLIC_WHATSAPP é validado no build. Sem um destino válido, o cliente ainda pode copiar o pedido. A retirada zera o frete. Se a taxa de entrega for desconhecida, o resumo informa o total sem entrega e deixa o troco a confirmar. Endereço e pagamento ficam apenas na memória da página até o compartilhamento. Os links abrem uma conversa com texto preenchido. O cliente envia pelo WhatsApp e pode marcar o envio e a confirmação localmente. Essas marcações não registram pedidos na loja. Os avisos sobre o catálogo ilustrativo permanecem até a aprovação comercial.

Execute `node --test tests/*.mjs` com Node 24.
