# RC Master Sabor

Landing page e cardápio digital em Next.js, TypeScript e Tailwind CSS.

## Desenvolvimento

Use Node.js 22, execute `npm ci` e `npm run dev`. Para validar a versão de produção, execute `npm run build`.

## Vercel

Importe a raiz do repositório com o preset Next.js. A variável NEXT_PUBLIC_WHATSAPP recebe o número comercial com DDI e DDD, somente dígitos. Sem ela, o pedido funciona como prévia. Após configurar, gere novo deploy.

Produtos e preços são ilustrativos até a revisão da loja. Edite os dados em `data/catalogo.ts`. As sete seções ficam em `components` e os recursos visuais em `public`.

