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

Abra /admin. No primeiro acesso, a proprietária usa a antiga senha do painel (RC_ADMIN_KEY) para criar a senha pessoal. Guarde o código de recuperação fora do dispositivo. Depois da ativação, a chave antiga não autentica e pode ser removida da Vercel. A conta da loja é única. Um novo login encerra a sessão anterior. A sessão expira em 8 horas. Use Sair em aparelhos compartilhados.

Em Esqueci minha senha, informe o código e escolha outra senha. A troca e a recuperação invalidam o código anterior e geram outro. Se ainda souber a senha, é possível gerar outro código no painel. Sem os dois, é necessário suporte com verificação de identidade.

A proprietária pode convidar uma pessoa em Gerenciar acesso da equipe. Entregue o código em particular. A pessoa seleciona Equipe e Usar convite em até 24 horas. Bloquear remove tanto o convite quanto a conta da equipe, sem apagar o destaque.

O acesso usa RC_DATABASE_URL (Neon Postgres, tabelas de db/acesso.sql). Aplique o script uma vez em um banco novo antes do primeiro deploy. Não reutilize o banco de produção nos testes. Mantenha as variáveis de acesso e BLOB_READ_WRITE_TOKEN apenas no servidor. A configuração e a imagem do destaque continuam no Vercel Blob privado.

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
