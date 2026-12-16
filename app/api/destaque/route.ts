import { timingSafeEqual } from "node:crypto";
import { carregar, salvar, publico } from "../../../data/repositorio";
import { validar } from "../../../data/oferta";
import { produtos } from "../../../data/catalogo";
export const dynamic = "force-dynamic";
const resposta = (body: unknown, status = 200) =>
  Response.json(body, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
export async function GET() {
  try {
    return resposta(await publico());
  } catch {
    return resposta({ erro: "Destaque indisponível." }, 503);
  }
}
export async function POST(req: Request) {
  const chave = process.env.RC_ADMIN_KEY;
  const entrada = Buffer.from(req.headers.get("authorization") || "");
  const correta = Buffer.from("Bearer " + chave);
  if (
    !chave ||
    entrada.length !== correta.length ||
    !timingSafeEqual(entrada, correta)
  )
    return resposta({ erro: "Confira a senha de acesso." }, 401);
  try {
    const body = await req.json();
    const atual = await carregar();
    if (body.acao === "abrir") return resposta(atual);
    if (body.acao !== "salvar" || body.versao !== atual.versao)
      return resposta(
        { erro: "O destaque mudou. Reabra o painel antes de salvar." },
        409,
      );
    const { id, ativa, preco, imagem, inicio, fim } = body.oferta;
    const oferta = { id, ativa, preco, imagem, inicio, fim };
    const erro = validar(oferta, produtos);
    if (erro) return resposta({ erro }, 400);
    return resposta(await salvar(oferta, atual.versao));
  } catch {
    return resposta(
      { erro: "Não foi possível concluir. Reabra o painel e tente de novo." },
      503,
    );
  }
}
