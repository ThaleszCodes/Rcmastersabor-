import { taxaEntrega } from "../../../data/entrega";
import { produtos } from "../../../data/catalogo";
import { aplicar } from "../../../data/oferta";
import { publico } from "../../../data/repositorio";
import { cotacao, valido } from "../../../data/carrinho";
const headers = { "Cache-Control": "no-store" };
export async function POST(req: Request) {
  const itens = await req.json().catch(() => null);
  if (!Array.isArray(itens) || !itens.length || !itens.every(valido))
    return Response.json(
      { erro: "Confira os itens do carrinho." },
      { status: 400, headers },
    );
  try {
    const { oferta, agora } = await publico();
    const lista = aplicar(oferta, produtos, agora).produtos;
    const taxa = taxaEntrega();
    const resumo = cotacao(itens, lista, taxa);
    return Response.json(
      {
        lista,
        taxa,
        expira: oferta.fim ? oferta.fim - agora : null,
        disponivel: resumo.valida,
      },
      { headers },
    );
  } catch {
    return Response.json(
      { erro: "Não foi possível consultar o cardápio. Tente novamente." },
      { status: 503, headers },
    );
  }
}
