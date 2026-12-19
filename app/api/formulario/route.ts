import { banco, origem, hash } from "../../../data/acesso";
import { valido } from "../../../data/formulario";
const r = (estado: string, status = 200) =>
  Response.json(
    { estado },
    { status, headers: { "Cache-Control": "no-store" } },
  );
export async function POST(req: Request) {
  if (!origem(req)) return r("negado", 403);
  try {
    const { chave, dados } = await req.json();
    if (typeof chave !== "string" || !/^[a-f0-9]{32}$/.test(chave))
      return r("invalido", 403);
    const id = hash(chave);
    const sql = banco();
    if (dados !== undefined) {
      if (!valido(dados)) return r("revisar", 400);
      const rows =
        await sql`update rc_formulario set respostas=${JSON.stringify({ campos: dados.campos, itens: dados.itens })}::jsonb,recebido=now() where convite=${id} and recebido is null and validade>now() returning recebido`;
      if (rows.length) return r("enviado");
    }
    const [linha] =
      await sql`select recebido is not null as pronto from rc_formulario where convite=${id} and validade>now()`;
    return linha ? r(linha.pronto ? "recebido" : "aberto") : r("invalido", 403);
  } catch {
    return r("falha", 503);
  }
}
