import {
  banco,
  sessao,
  hash,
  igual,
  codigo,
  cookie,
  derivar,
  origem,
} from "../../../data/acesso";
const resposta = (obj: object, status = 200) =>
  Response.json(obj, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
const erro = (erro: string, status = 400) => resposta({ erro }, status);
const negado = () => erro("Confira a senha ou o código informado.", 401);
export async function POST(req: Request) {
  if (!origem(req)) return erro("Abra o painel no site da RC.", 403);
  try {
    const {
      acao,
      perfil = "loja",
      senha = "",
      nova = "",
      reserva = "",
    } = await req.json();
    if (
      !["loja", "editor"].includes(perfil) ||
      ![senha, nova, reserva, acao].every(
        (v) => typeof v === "string" && v.length <= 256,
      )
    )
      return negado();
    const sql = banco();
    const atual = await sessao();
    if (acao === "sair") {
      if (atual)
        await sql`update rc_acessos set sessao=null,vence=null where sessao=${atual.id}`;
      await cookie("");
      return resposta({ ok: true });
    }
    if (acao === "bloquear" || acao === "convidar") {
      if (atual?.perfil !== "loja")
        return erro("Apenas a proprietária pode gerenciar acessos.", 403);
      if (acao === "bloquear") {
        await sql`delete from rc_acessos where perfil='editor'`;
        return resposta({ ok: true });
      }
      const convite = codigo();
      const rows =
        await sql`insert into rc_acessos(perfil,reserva,convite_ate) values ('editor',${hash(convite)},now()+interval '24 hours') on conflict do nothing returning perfil`;
      return rows.length
        ? resposta({ convite })
        : erro(
            "Bloqueie o acesso anterior antes de convidar outra pessoa.",
            409,
          );
    }
    if (!["entrar", "ativar", "recuperar", "trocar", "codigo"].includes(acao))
      return negado();
    if ((acao === "trocar" || acao === "codigo") && !atual) return negado();
    const alvo =
      acao === "trocar" || acao === "codigo" ? atual!.perfil : perfil;
    const chave = (acao === "recuperar" ? "reserva:" : "senha:") + alvo;
    const [limite] =
      await sql`insert into rc_limites as l values (${chave},now()+interval '10 minutes',1)
 on conflict(chave) do update set tentativas=case when l.ate<=now() then 1 else l.tentativas+1 end,ate=case when l.ate<=now() then excluded.ate else l.ate end returning tentativas`;
    if (limite.tentativas > 10)
      return erro("Muitas tentativas. Aguarde até 10 minutos.", 429);
    const [conta] =
      await sql`select senha,reserva,convite_ate from rc_acessos where perfil=${alvo}`;
    const novo = codigo();
    const token = codigo();
    let rows;
    if (acao === "ativar") {
      if (
        conta ||
        alvo !== "loja" ||
        !process.env.RC_ADMIN_KEY ||
        !igual(senha, process.env.RC_ADMIN_KEY)
      )
        return negado();
    } else if (acao === "recuperar") {
      if (!conta || !igual(hash(reserva.trim().toLowerCase()), conta.reserva))
        return negado();
    } else {
      if (
        !conta?.senha ||
        !igual(await derivar(senha, conta.senha.split(":")[0]), conta.senha)
      )
        return negado();
    }
    if (acao === "entrar") {
      rows =
        await sql`update rc_acessos set sessao=${hash(token)},vence=now()+interval '8 hours' where perfil=${alvo} and senha=${conta.senha} returning perfil`;
    } else if (acao === "codigo") {
      rows =
        await sql`update rc_acessos set reserva=${hash(novo)} where sessao=${atual!.id} and vence>now() returning perfil`;
    } else {
      if (
        nova.trim().length < 12 ||
        nova === senha ||
        (conta?.senha &&
          igual(await derivar(nova, conta.senha.split(":")[0]), conta.senha))
      )
        return erro(
          "Escolha uma senha diferente, com pelo menos 12 caracteres.",
        );
      const segredo = await derivar(nova);
      if (acao === "ativar") {
        rows =
          await sql`insert into rc_acessos(perfil,senha,reserva,sessao,vence) values ('loja',${segredo},${hash(novo)},${hash(token)},now()+interval '8 hours') on conflict do nothing returning perfil`;
      } else if (acao === "recuperar") {
        rows =
          await sql`update rc_acessos set senha=${segredo},reserva=${hash(novo)},sessao=${hash(token)},vence=now()+interval '8 hours',convite_ate=null where perfil=${alvo} and reserva=${conta.reserva} and (convite_ate is null or convite_ate>now()) returning perfil`;
      } else {
        rows =
          await sql`update rc_acessos set senha=${segredo},reserva=${hash(novo)},sessao=${hash(token)},vence=now()+interval '8 hours' where sessao=${atual!.id} and vence>now() returning perfil`;
      }
    }
    if (!rows.length) return negado();
    await sql`delete from rc_limites where chave=${chave}`;
    if (acao !== "codigo") await cookie(token);
    return resposta(acao === "entrar" ? { ok: true } : { codigo: novo });
  } catch {
    return erro("Não foi possível concluir. Tente novamente.", 503);
  }
}
