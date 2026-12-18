import { banco, sessao } from "../../data/acesso";
import Acesso from "./Acesso";
export const dynamic = "force-dynamic";
export const metadata = {
  title: "Painel | RC Master Sabor",
  robots: { index: false, follow: false },
};
export default async function Page() {
  try {
    const atual = await sessao();
    const contas =
      await banco()`select perfil, senha is not null as ativo from rc_acessos`;
    const ed = contas.find((c) => c.perfil === "editor");
    return (
      <Acesso
        perfil={atual?.perfil}
        primeiro={!contas.some((c) => c.perfil === "loja")}
        equipe={
          atual?.perfil === "loja" && ed
            ? ed.ativo
              ? "Acesso ativo"
              : "Convite criado"
            : ""
        }
      />
    );
  } catch {
    return (
      <main style={{ padding: 36 }}>
        Não foi possível conectar ao painel. <a href="/admin">Tentar de novo</a>
      </main>
    );
  }
}
