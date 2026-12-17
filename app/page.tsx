import { taxaEntrega } from "../data/entrega";
import Loja from "./Loja";
import { publico } from "../data/repositorio";
import { inicial } from "../data/oferta";
export const dynamic = "force-dynamic";
export default async function Page() {
  const dados = await publico().catch(() => ({
    oferta: { ...inicial, ativa: false },
    agora: Date.now(),
  }));
  return <Loja dados={dados} frete={taxaEntrega()} />;
}
