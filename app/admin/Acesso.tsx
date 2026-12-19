"use client";
import { useState, useEffect } from "react";
import s from "./Acesso.module.css";
async function executar(body: object) {
  const r = await fetch("/api/acesso", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  return r.json();
}
export function Sair() {
  const [erro, set] = useState(false);
  useEffect(() => {
    function voltar(e: PageTransitionEvent) {
      if (e.persisted) location.reload();
    }
    window.addEventListener("pageshow", voltar);
    return () => window.removeEventListener("pageshow", voltar);
  }, []);
  return (
    <div className={s.barra}>
      <a href="/">RC Master Sabor</a>
      <button
        onClick={async () => {
          try {
            if ((await executar({ acao: "sair" })).ok)
              return location.replace("/admin");
          } catch {}
          set(true);
        }}
      >
        {erro ? "Falha ao sair. Tentar de novo" : "Sair"}
      </button>
    </div>
  );
}
const titulos = {
  ativar: "Primeiro acesso",
  entrar: "Entrar no painel",
  recuperar: "Criar nova senha",
  trocar: "Alterar senha",
  codigo: "Novo código de recuperação",
  inicio: "Painel da loja",
  equipe: "Acesso da equipe",
  bloquear: "Bloquear acesso?",
  convidar: "Convidar uma pessoa",
};
type Tela = keyof typeof titulos;
export default function Acesso({
  perfil,
  primeiro,
  equipe,
}: {
  perfil?: string;
  primeiro: boolean;
  equipe: string;
}) {
  const inicio = perfil ? "inicio" : primeiro ? "ativar" : "entrar";
  const [acao, tela] = useState<Tela>(inicio);
  const [p, selecionar] = useState("loja");
  const [ver, mostrar] = useState(false);
  const [aviso, dizer] = useState("");
  const [ocupado, esperar] = useState(false);
  const [segredo, guardar] = useState("");
  const [convite, convidar] = useState(false);
  const nova = ["trocar", "recuperar", "ativar"].includes(acao);
  function abrir(a: Tela) {
    tela(a);
    dizer("");
    mostrar(false);
    window.scrollTo(0, 0);
  }
  async function enviar(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = Object.fromEntries(new FormData(e.currentTarget));
    if (nova && f.nova !== f.confirmar)
      return dizer("As duas senhas precisam ser iguais.");
    esperar(true);
    dizer("");
    try {
      const r = await executar({ ...f, acao, perfil: p });
      if (r.erro) return dizer(r.erro);
      if (r.codigo || r.convite) {
        guardar(r.codigo || r.convite);
        convidar(!!r.convite);
        window.scrollTo(0, 0);
        return;
      }
      location.replace("/admin");
    } catch {
      dizer("Confira a conexão e tente novamente.");
    } finally {
      esperar(false);
    }
  }
  const botao = (a: Tela, n: string) => (
    <button type="button" onClick={() => abrir(a)}>
      {n}
    </button>
  );
  return (
    <div className={s.fundo}>
      {perfil && !segredo ? (
        <Sair />
      ) : (
        <div className={s.barra}>
          <a href="/">RC Master Sabor</a>
        </div>
      )}
      <main className={s.caixa}>
        <p className={s.rotulo}>
          {perfil
            ? perfil === "loja"
              ? "Proprietária"
              : "Equipe"
            : "Área administrativa"}
        </p>
        <h1>
          {segredo
            ? convite
              ? "Código de convite"
              : "Guarde este código"
            : titulos[acao]}
        </h1>
        {segredo ? (
          <>
            <p>
              {convite
                ? "Entregue o código em particular. A pessoa tem 24 horas para escolher Equipe e Usar convite no painel."
                : "É o seu código de recuperação. Anote em local seguro. Ele aparece apenas agora e substitui o anterior."}
            </p>
            <strong className={s.codigo}>{segredo}</strong>
            <button
              onClick={async () => {
                try {
                  await navigator.clipboard.writeText(segredo);
                  dizer("Código copiado.");
                } catch {
                  dizer("Selecione o código e copie.");
                }
              }}
            >
              Copiar código
            </button>
            <a className={s.principal} href="/admin">
              Já guardei, voltar ao painel
            </a>
          </>
        ) : acao === "inicio" ? (
          <>
            <a className={s.principal} href="/admin/destaque">
              Editar destaque da semana
            </a>
            {perfil === "loja" && (
              <a href="/admin/respostas">Respostas do formulário</a>
            )}
            {botao("trocar", "Alterar minha senha")}
            {botao("codigo", "Gerar novo código de recuperação")}
            {perfil === "loja" && botao("equipe", "Gerenciar acesso da equipe")}
          </>
        ) : acao === "equipe" ? (
          <>
            <p>
              A equipe pode editar o destaque e cuidar da própria senha. Só você
              pode liberar ou bloquear o acesso de uma pessoa por vez.
            </p>
            <strong>{equipe || "Ninguém autorizado"}</strong>
            {equipe
              ? botao("bloquear", "Bloquear acesso e cancelar convite")
              : botao("convidar", "Convidar uma pessoa")}
            {botao("inicio", "Voltar ao painel")}
          </>
        ) : (
          <form method="post" key={acao} onSubmit={enviar}>
            <fieldset disabled={ocupado}>
              {!perfil && !primeiro && (
                <label>
                  Quem vai entrar?
                  <select
                    value={p}
                    onChange={(e) => selecionar(e.target.value)}
                  >
                    <option value="loja">Proprietária</option>
                    <option value="editor">Equipe</option>
                  </select>
                </label>
              )}
              {acao === "ativar" && (
                <p>
                  Use a senha antiga do painel uma única vez e escolha sua senha
                  pessoal.
                </p>
              )}
              {acao === "bloquear" ? (
                <p>
                  A pessoa perde o acesso imediatamente. Para voltar, precisará
                  de outro convite.
                </p>
              ) : acao === "convidar" ? (
                <p>
                  O convite vale por 24 horas e permite editar o destaque da
                  semana.
                </p>
              ) : (
                <>
                  {acao === "codigo" && (
                    <p>
                      O código anterior deixará de funcionar. Confirme sua
                      senha.
                    </p>
                  )}
                  {acao === "recuperar" ? (
                    <label>
                      {p === "editor"
                        ? "Código de convite ou recuperação"
                        : "Código de recuperação"}
                      <input
                        name="reserva"
                        autoComplete="one-time-code"
                        required
                      />
                    </label>
                  ) : (
                    <label>
                      {acao === "entrar" ? "Senha" : "Senha atual"}
                      <input
                        type={ver ? "text" : "password"}
                        name="senha"
                        required
                        autoComplete="current-password"
                      />
                    </label>
                  )}
                  {nova && (
                    <>
                      <label>
                        Nova senha <small>Use pelo menos 12 caracteres.</small>
                        <input
                          type={ver ? "text" : "password"}
                          name="nova"
                          required
                          minLength={12}
                          maxLength={256}
                          autoComplete="new-password"
                        />
                      </label>
                      <label>
                        Repita a nova senha
                        <input
                          name="confirmar"
                          type={ver ? "text" : "password"}
                          autoComplete="new-password"
                          required
                        />
                      </label>
                    </>
                  )}
                  <label className={s.ver}>
                    <input
                      type="checkbox"
                      checked={ver}
                      onChange={(e) => mostrar(e.target.checked)}
                    />
                    Mostrar senha
                  </label>
                </>
              )}
              <button className={s.principal} type="submit">
                {ocupado
                  ? "Aguarde…"
                  : acao === "entrar"
                    ? "Entrar"
                    : acao === "bloquear"
                      ? "Confirmar bloqueio"
                      : acao === "convidar"
                        ? "Gerar convite"
                        : acao === "codigo"
                          ? "Gerar novo código"
                          : "Salvar senha"}
              </button>
              {acao === "entrar" &&
                botao(
                  "recuperar",
                  p === "editor"
                    ? "Usar convite ou recuperar senha"
                    : "Esqueci minha senha",
                )}
              {acao !== inicio && botao(inicio, "Voltar")}
            </fieldset>
          </form>
        )}
        <p role="status">{aviso}</p>
      </main>
    </div>
  );
}
