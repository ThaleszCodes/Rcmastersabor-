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
