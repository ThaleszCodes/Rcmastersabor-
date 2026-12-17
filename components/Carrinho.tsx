import { useEffect, useRef, useState } from "react";
import { cotacao, type Item } from "../data/carrinho";
import { moeda, type Produto } from "../data/catalogo";
import { telefone } from "../data/whatsapp";
import Icone from "./Icone";
import s from "./Carrinho.module.css";

type Props = {
  frete: number | null;
  itens: Item[];
  lista: Produto[];
  guardar: (novos: Item[]) => void;
  aberto: boolean;
  mostrar: (valor: boolean) => void;
  falha: boolean;
  editar: (indice: number, p: Produto, resetar: boolean) => void;
};
type Consulta = {
  lista: Produto[];
  taxa: number | null;
  expira: number | null;
  disponivel: boolean;
};
type Resumo = ReturnType<typeof cotacao>;
function mensagem(r: Resumo) {
  return [
    "Olá, RC Master Sabor! Quero pedir:",
    ...r.linhas.map(({ item, p, detalhes, total }, i) =>
      [
        i + 1 + ". " + item.n + " × " + p.nome + " — " + moeda(total),
        ...detalhes,
      ].join("\n"),
    ),
    "Subtotal: " + moeda(r.subtotal),
    r.taxa === null ? "Entrega a confirmar." : "Entrega: " + moeda(r.taxa),
    (r.taxa === null ? "Total sem entrega: " : "Total: ") + moeda(r.total),
    "Pode confirmar a disponibilidade e o valor final?",
  ].join("\n\n");
}
function assinatura(r: Resumo) {
  return JSON.stringify([
    r.taxa,
    r.linhas.map((l) => [l.p?.nome, l.total, l.detalhes, l.erro]),
  ]);
}
export default function Carrinho(props: Props) {
  const { aberto, mostrar, itens, lista } = props;
  const r = cotacao(itens, lista, null);
  return (
    <>
      <button
        type="button"
        className={s.flutuante}
        onClick={() => mostrar(true)}
        aria-label={
          "Abrir carrinho, " +
          r.quantidade +
          (r.quantidade === 1 ? " item" : " itens")
        }
        aria-haspopup="dialog"
      >
        <Icone nome="cesta" />
        {r.quantidade > 0 && (
          <>
            <span>{r.quantidade}</span>
            {r.valida && <b>{moeda(r.subtotal)}</b>}
          </>
        )}
      </button>
      {aberto && <Painel {...props} />}
    </>
  );
}
function Painel({
  frete,
  itens,
  lista,
  guardar,
  mostrar,
  falha,
  editar,
}: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [limpar, confirmar] = useState(false);
  const [consulta, registrar] = useState<Consulta | null>(null);
  const [revisao, revisar] = useState(false);
  const [ocupado, aguardar] = useState(false);
  const [aviso, avisar] = useState("");
  const controle = useRef<AbortController | null>(null);
  const resumo = cotacao(
    itens,
    consulta?.lista ?? lista,
    consulta ? consulta.taxa : frete,
  );
  const {
    linhas,
    quantidade,
    base,
    adicionais,
    subtotal,
    total,
    taxa,
    valida,
  } = resumo;
  useEffect(() => {
    ref.current?.showModal();
    return () => controle.current?.abort();
  }, []);
  useEffect(() => {
    if (consulta?.expira == null) return;
    const timer = setTimeout(
      () => {
        registrar(null);
        revisar(false);
        avisar("A promoção terminou. Confira os preços novamente.");
      },
      Math.min(2147483647, consulta.expira),
    );
    return () => clearTimeout(timer);
  }, [consulta]);
  function mudar(novos: Item[]) {
    guardar(novos);
    confirmar(false);
    avisar("");
    revisar(false);
  }
  function continuar() {
    ref.current?.close();
    requestAnimationFrame(() => {
      const menu = document.getElementById("menu");
      menu?.focus({ preventScroll: true });
      menu?.scrollIntoView();
    });
  }
  async function conferir() {
    if (ocupado || !valida) return;
    aguardar(true);
    avisar("");
    const abort = new AbortController();
    controle.current = abort;
    const timer = setTimeout(() => abort.abort(), 12000);
    try {
      const resposta = await fetch("/api/carrinho", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          itens.map((i) => ({ ...i, e: { ...i.e, obs: "" } })),
        ),
        signal: abort.signal,
      });
      if (!resposta.ok) throw Error();
      const atual: Consulta = await resposta.json();
      const novo = cotacao(itens, atual.lista, atual.taxa);
      registrar(atual);
      if (!atual.disponivel || !novo.valida) {
        revisar(false);
        avisar("Há itens indisponíveis ou alterados. Revise o carrinho.");
        return;
      }
      if (assinatura(novo) !== assinatura(resumo)) {
        revisar(false);
        avisar(
          "Os valores foram atualizados. Confira o total antes de continuar.",
        );
        return;
      }
      if (revisao && telefone) {
        window.location.assign(
          "https://wa.me/" +
            telefone +
            "?text=" +
            encodeURIComponent(mensagem(novo)),
        );
        return;
      }
      revisar(true);
      ref.current?.scrollTo(0, 0);
    } catch {
      revisar(false);
      avisar(
        "Não foi possível conferir os itens. Verifique sua conexão e tente novamente.",
      );
    } finally {
      clearTimeout(timer);
      aguardar(false);
    }
  }
  return (
    <dialog
      ref={ref}
      className={s.painel}
      aria-labelledby="titulo-carrinho"
      onClose={() => mostrar(false)}
    >
      <div className={s.cabecalho}>
        <h2 id="titulo-carrinho">
          {revisao ? "Revise seu pedido" : "Seu carrinho"}
        </h2>
        <button
          aria-label="Fechar carrinho"
          onClick={() => ref.current.close()}
        >
          <Icone nome="fechar" />
        </button>
      </div>
      {falha && (
        <p role="alert">
          Este navegador não conseguiu salvar o carrinho. Ele pode ser perdido
          ao recarregar.
        </p>
      )}
      {!itens.length ? (
        <div className={s.vazio}>
          <Icone nome="cesta" />
          <h3>Seu carrinho está vazio</h3>
          <p>Escolha um item do cardápio para começar.</p>
          <button className="btn" onClick={continuar}>
            Ver cardápio <Icone nome="direita" />
          </button>
        </div>
      ) : (
        <>
          <div className={s.corpo}>
            <div className={s.faixa}>
              <span>
                {quantidade} {quantidade === 1 ? "item" : "itens"}
              </span>
              {!revisao && !limpar && (
                <button disabled={ocupado} onClick={() => confirmar(true)}>
                  Limpar carrinho
                </button>
              )}
            </div>
            {limpar && (
              <div className={s.confirmar}>
                <p>Remover todos os itens?</p>
                <button onClick={() => confirmar(false)}>Cancelar</button>
                <button className="btn" onClick={() => mudar([])}>
                  Sim, limpar
                </button>
              </div>
            )}
            <ol role="list">
              {linhas.map(({ item, p, detalhes, total: valor, erro }, i) => {
                const nome = p?.nome ?? item.nome;
                return (
                  <li key={item.id + "-" + i}>
                    {p && <img alt="" src={p.foto} width="84" height="64" />}
                    <div className={s.item}>
                      <div className={s.titulo}>
                        <h3>
                          {revisao && item.n + " × "}
                          {nome}
                        </h3>
                        {valor != null && <strong>{moeda(valor)}</strong>}
                      </div>
                      {erro ? (
                        <p role="alert">{erro}</p>
                      ) : (
                        <p>{detalhes.join(" · ")}</p>
                      )}
                      {!revisao && (
                        <div className={s.controles}>
                          <div
                            role="group"
                            aria-label={"Quantidade de " + nome}
                          >
                            <button
                              aria-label={"Diminuir " + nome}
                              disabled={item.n <= 1 || ocupado || !!erro}
                              onClick={() =>
                                mudar(
                                  itens.map((x, j) =>
                                    i === j ? { ...x, n: x.n - 1 } : x,
                                  ),
                                )
                              }
                            >
                              <Icone nome="menos" />
                            </button>
                            <b>{item.n}</b>
                            <button
                              aria-label={"Aumentar " + nome}
                              disabled={item.n >= 99 || ocupado || !!erro}
                              onClick={() =>
                                mudar(
                                  itens.map((x, j) =>
                                    i === j ? { ...x, n: x.n + 1 } : x,
                                  ),
                                )
                              }
                            >
                              <Icone nome="mais" />
                            </button>
                          </div>
                          {p?.disponivel && !p.esgotado && (
                            <button
                              disabled={ocupado}
                              onClick={() => editar(i, p, !!erro)}
                            >
                              Editar
                            </button>
                          )}
                          <button
                            disabled={ocupado}
                            aria-label={"Remover " + nome}
                            onClick={() =>
                              mudar(itens.filter((_, j) => i !== j))
                            }
                          >
                            <Icone nome="remover" />
                          </button>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
            {valida && (
              <dl className={s.valores}>
                <div>
                  <dt>Produtos</dt>
                  <dd>{moeda(base)}</dd>
                </div>
                <div>
                  <dt>Adicionais</dt>
                  <dd>{moeda(adicionais)}</dd>
                </div>
                <div>
                  <dt>Subtotal</dt>
                  <dd>{moeda(subtotal)}</dd>
                </div>
                <div>
                  <dt>Entrega</dt>
                  <dd>
                    {taxa === null
                      ? "A confirmar"
                      : taxa === 0
                        ? "Grátis"
                        : moeda(taxa)}
                  </dd>
                </div>
              </dl>
            )}
            {revisao && valida && (
              <>
                <p className={s.nota}>
                  Prévia com valores ilustrativos.{" "}
                  {telefone
                    ? "Aguarde a confirmação da equipe."
                    : "O envio pelo WhatsApp ainda está indisponível."}
                </p>
                <details>
                  <summary>Mensagem para a RC</summary>
                  <p>{mensagem(resumo)}</p>
                </details>
              </>
            )}
          </div>
          <div className={s.rodape}>
            {aviso && <p role="alert">{aviso}</p>}
            {valida && (
              <div className={s.total} aria-live="polite">
                <span>{taxa === null ? "Total sem entrega" : "Total"}</span>
                <strong>{moeda(total)}</strong>
              </div>
            )}
            {(!revisao || telefone) && (
              <button
                className={revisao ? "wa" : "btn"}
                disabled={!valida || ocupado || limpar}
                onClick={conferir}
              >
                {ocupado
                  ? "Conferindo…"
                  : revisao
                    ? "Enviar pelo WhatsApp"
                    : "Revisar pedido"}
              </button>
            )}
            {revisao ? (
              <button onClick={() => revisar(false)} disabled={ocupado}>
                Voltar ao carrinho
              </button>
            ) : (
              <button disabled={ocupado} onClick={continuar}>
                Continuar comprando
              </button>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
