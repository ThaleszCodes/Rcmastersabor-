import { banco, sessao } from "../../../data/acesso";
import { redirect } from "next/navigation";
import Resumo from "../../formulario/Resumo";
import s from "../../formulario/estilo.module.css";
import { Sair } from "../Acesso";
export const metadata = {
  title: "Respostas | RC Master Sabor",
  robots: { index: false, follow: false },
};
export default async function Page() {
  if ((await sessao())?.perfil !== "loja") redirect("/admin");
  const rows =
    await banco()`select recebido,respostas from rc_formulario where recebido is not null order by recebido desc`;
  return (
    <>
      <Sair />
      <main className={s.wrap}>
        <a href="/admin">← Voltar ao painel</a>
        <h1>Informações do site</h1>
        {!rows.length && <p>Aguardando o envio do formulário.</p>}
        {rows.map((r) => (
          <article key={String(r.recebido)}>
            <p>
              Recebido em{" "}
              {new Date(r.recebido).toLocaleString("pt-BR", {
                timeZone: "America/Sao_Paulo",
              })}
            </p>
            <Resumo d={r.respostas} />
          </article>
        ))}
      </main>
    </>
  );
}
