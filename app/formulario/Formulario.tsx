"use client";
import { useEffect, useState, useRef } from "react";
import {
  partes,
  ficha,
  valido,
  type Dados,
  type Campo,
} from "../../data/formulario";
import Resumo from "./Resumo";
import s from "./estilo.module.css";
const vazio: Dados = { campos: {}, itens: [] };
async function consultar(chave: string, dados?: Dados) {
  try {
    return (
      await (
        await fetch("/api/formulario", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ chave, dados }),
        })
      ).json()
    ).estado;
  } catch {
    return "falha";
  }
}
export default function Formulario() {
  const [d, set] = useState<Dados>(vazio);
  const [passo, ir] = useState(-1);
  const [estado, status] = useState("carregando");
  const [msg, avisar] = useState("");
  const [salvo, guardar] = useState(true);
  const [enviando, esperar] = useState(false);
  const chave = useRef("");
  const topo = useRef<HTMLHeadingElement>(null);
  const local = () => "rc-form-v1-" + chave.current.slice(-12);
  useEffect(() => {
    chave.current = location.hash.slice(1);
    if (!chave.current) {
      status("invalido");
      return;
    }
    consultar(chave.current).then((e) => {
      try {
        if (e === "aberto") {
          const v = JSON.parse(localStorage.getItem(local()) || "null");
          if (v?.d?.campos && Array.isArray(v.d.itens)) {
            set(v.d);
            ir(v.passo);
          }
        } else if (e === "recebido") localStorage.removeItem(local());
      } catch {
        guardar(false);
      }
      status(e);
    });
  }, []);
  useEffect(() => {
    if (estado === "aberto" && passo >= 0)
      try {
        localStorage.setItem(local(), JSON.stringify({ d, passo }));
      } catch {
        guardar(false);
      }
  }, [passo, d, estado]);
  function mudar(i: number) {
    ir(i);
    avisar("");
    requestAnimationFrame(() => {
      topo.current?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    });
  }
  function campos(cs: Campo[], idx = -1) {
    const valores = idx < 0 ? d.campos : d.itens[idx];
    function alterar(k: string, x: string) {
      const v = { ...valores, [k]: x };
      set(
        idx < 0
          ? { ...d, campos: v }
          : { ...d, itens: d.itens.map((i, j) => (j === idx ? v : i)) },
      );
    }
    return cs.map(([k, q, dica, op]) =>
      op ? (
        <fieldset key={k}>
          <legend>
            {q}
            {k === "aprovacao" ? " (obrigatório)" : ""}
          </legend>
          {op.map((x) => (
            <label key={x} className={s.op}>
              <input
                type="radio"
                name={k}
                checked={valores[k] === x}
                onChange={() => alterar(k, x)}
              />
              {x}
            </label>
          ))}
        </fieldset>
      ) : (
        <label key={k}>
          {q}
          {k === "nome" ? " (obrigatório)" : ""}
          <small>{dica}</small>
          <textarea
            rows={["nome", "preco", "chef", "cidade"].includes(k) ? 1 : 3}
            maxLength={4000}
            value={valores[k] || ""}
            onChange={(e) => alterar(k, e.target.value)}
          />
        </label>
      ),
    );
  }
  async function enviar() {
    if (!valido(d))
      return avisar(
        "Revise o nome de cada produto, o tamanho das respostas e a aprovação.",
      );
    esperar(true);
    const e = await consultar(chave.current, d);
    esperar(false);
    if (e === "enviado" || e === "recebido") {
      try {
        localStorage.removeItem(local());
      } catch {}
      status(e);
      window.scrollTo(0, 0);
    } else
      avisar(
        e === "invalido"
          ? "Peça um novo link para continuar."
          : "Não conseguimos enviar. Confira a conexão e tente de novo.",
      );
  }
  const parte = partes[passo];
  const fim = passo === partes.length;
  return (
    <div className={s.fundo}>
      <header>RC Master Sabor</header>
      <main className={s.wrap}>
        {estado !== "aberto" ? (
          estado === "carregando" ? (
            <p role="status">Abrindo formulário…</p>
          ) : estado === "falha" ? (
            <>
              <p>Não foi possível conectar.</p>
              <button onClick={() => location.reload()}>Tentar de novo</button>
            </>
          ) : estado === "invalido" ? (
            <p>Abra o link completo que recebeu ou peça um novo convite.</p>
          ) : (
            <>
              <h1>Recebemos suas respostas!</h1>
              <p>
                Obrigada por compartilhar a história da RC. Agora vamos revisar
                as informações antes de atualizar o site.
              </p>
              <p>
                Se precisar corrigir algo, fale com quem está preparando o site.
              </p>
            </>
          )
        ) : passo === -1 ? (
          <>
            <img
              src="/chef.webp"
              width="1057"
              height="1355"
              alt="Chef da RC Master Sabor"
            />
            <h1>Seu site está em desenvolvimento</h1>
            <p>
              Você está vendo uma prévia. Ainda temos várias correções e melhorias pela frente, do visual das páginas ao funcionamento dos pedidos.
            </p>
            <p>
              Suas respostas vão nos ajudar a contar a história da RC, revisar o cardápio e acertar os detalhes do atendimento.
            </p>
            <p>
              Separe o cardápio, os preços e os horários. São seis partes
              curtas. Se algo ainda não estiver decidido, pode deixar em branco.
            </p>
            <button className={s.acao} onClick={() => mudar(0)}>
              Começar a preencher →
            </button>
            <small>
              Você pode parar e voltar pelo mesmo link neste navegador. Use um
              aparelho pessoal. As respostas só chegam à equipe do site quando
              você enviar.
            </small>
            <a href="/" target="_blank" rel="noreferrer">
              Ver como está o site
            </a>
          </>
        ) : (
          <>
            <small>
              {fim
                ? "Última conferência"
                : "Parte " + (passo + 1) + " de " + partes.length}
            </small>
            <progress max={7} value={passo + 1} />
            <h1 tabIndex={-1} ref={topo}>
              {fim ? "Tudo certo para enviar?" : parte.titulo}
            </h1>
            <p>
              {fim
                ? "Confira suas respostas. O que ficou em branco aparece como “A confirmar”. O envio não publica alterações no site."
                : parte.dica}
            </p>
            {fim ? (
              <Resumo d={d} editar={enviando ? undefined : mudar} />
            ) : (
              <>
                {passo === 0 && (
                  <a href="/#chef" target="_blank" rel="noreferrer">
                    Conferir a foto e o texto
                  </a>
                )}
                {campos(parte.campos)}
                {passo === 4 && (
                  <>
                    {d.itens.map((item, i) => (
                      <section className={s.prod} key={i}>
                        <h2>Produto {i + 1}</h2>
                        {campos(ficha, i)}
                        <button
                          onClick={() => {
                            if (confirm("Remover a ficha deste produto?"))
                              set({
                                ...d,
                                itens: d.itens.filter((_, j) => i !== j),
                              });
                          }}
                        >
                          Remover produto
                        </button>
                      </section>
                    ))}
                    {d.itens.length < 100 && (
                      <button
                        onClick={() => set({ ...d, itens: [...d.itens, {}] })}
                      >
                        + Adicionar produto
                      </button>
                    )}
                  </>
                )}
              </>
            )}
            {msg && <p role="alert">{msg}</p>}
            <button
              className={s.acao}
              disabled={enviando}
              onClick={() => {
                if (fim) return enviar();
                if (passo === 4 && d.itens.some((i) => !i.nome?.trim()))
                  return avisar(
                    "Dê um nome a cada produto ou remova a ficha vazia.",
                  );
                if (passo === 5 && !d.campos.aprovacao)
                  return avisar("Escolha uma opção de aprovação acima.");
                if (passo === 5 && !valido(d))
                  return avisar(
                    "Preencha pelo menos uma informação além da aprovação.",
                  );
                mudar(passo + 1);
              }}
            >
              {enviando
                ? "Enviando…"
                : fim
                  ? "Enviar minhas respostas"
                  : passo === 5
                    ? "Revisar respostas"
                    : "Continuar →"}
            </button>
            {passo > 0 && (
              <button disabled={enviando} onClick={() => mudar(passo - 1)}>
                ← Voltar
              </button>
            )}
            <small>
              {salvo
                ? "Rascunho salvo neste navegador."
                : "Não foi possível salvar neste aparelho. Termine antes de fechar."}
            </small>
          </>
        )}
      </main>
    </div>
  );
}
