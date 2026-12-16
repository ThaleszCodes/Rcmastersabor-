import { useState, useRef, useEffect } from "react";
import { Filtrar, Pedir, categorias, Produto, moeda } from "../data/catalogo";
import s from "./Cardapio.module.css";

export default function Cardapio({
  categoria,
  produtos,
  destaque: principal,
  filtrar,
  pedir,
}: Filtrar &
  Pedir & { categoria: number; produtos: Produto[]; destaque?: Produto }) {
  const [expandido, expandir] = useState(false);
  const opcoes = useRef<HTMLDivElement>(null);
  const itens = (
    principal
      ? [principal, ...produtos.filter((p) => p.id !== principal.id)]
      : produtos
  ).filter((p) => !categoria || p.categoria === categoria);
  useEffect(() => {
    const grupo = opcoes.current;
    const ativo = grupo?.querySelector<HTMLButtonElement>(
      "[aria-pressed=true]",
    );
    if (grupo && ativo)
      grupo.scrollLeft =
        ativo.offsetLeft - (grupo.clientWidth - ativo.offsetWidth) / 2;
  }, [categoria]);
  return (
    <section
      tabIndex={-1}
      id="menu"
      className={s.menu}
      aria-labelledby="titulo-menu"
    >
      <div className={s.conteudo}>
        <h2 id="titulo-menu">Cardápio para matar a fome</h2>
        <p className={s.sub}>Escolha seu favorito e peça pelo WhatsApp.</p>
        <div
          className={s.filtros}
          ref={opcoes}
          role="group"
          aria-label="Filtrar por categoria"
        >
          {categorias.map(({ nome, id }) => (
            <button
              type="button"
              key={id}
              aria-pressed={categoria === id}
              onClick={() => {
                if (!id) expandir(true);
                filtrar(id);
              }}
            >
              {nome}
            </button>
          ))}
        </div>
        {itens.length === 0 && (
          <p>
            O cardápio está sendo atualizado. Consulte a disponibilidade com a
            equipe.
          </p>
        )}
        <span className="sr-only" role="status">
          {categorias.find((c) => c.id === categoria)?.nome} — {itens.length}{" "}
          {itens.length === 1 ? "produto" : "produtos"}
        </span>
        <div
          id="lista-produtos"
          className={s.grade}
          key={categoria}
          data-resumo={!categoria && !expandido}
        >
          {itens.map((p) => {
            const destaque = p.id === principal?.id;
            return (
              <article key={p.id} className={destaque ? s.destaque : undefined}>
                <div className={s.foto}>
                  <img src={p.foto} alt="" loading="lazy" decoding="async" />
                </div>
                <div className={s.dados}>
                  {destaque && (
                    <span className={s.selo}>Destaque da semana</span>
                  )}
                  <h3>{p.nome}</h3>
                  <p>{p.resumo ?? p.descricao}</p>
                  <div className={s.acao}>
                    <strong>{moeda(p.centavos)}</strong>
                    <button
                      className="wa"
                      aria-label={"Pedir " + p.nome}
                      onClick={() => pedir(p)}
                    >
                      Pedir
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
        {!categoria && !expandido && itens.length > 6 && (
          <button
            className={s.mais + " btn"}
            aria-controls="lista-produtos"
            onClick={() => {
              expandir(true);
              requestAnimationFrame(() =>
                document
                  .querySelector<HTMLButtonElement>(
                    "#lista-produtos article:nth-child(7) button",
                  )
                  ?.focus(),
              );
            }}
          >
            Ver todos os produtos
          </button>
        )}
        {categoria !== 0 && (
          <button
            className="btn"
            onClick={() => {
              expandir(true);
              filtrar(0);
              opcoes.current
                ?.querySelector("button")
                ?.focus({ preventScroll: true });
              document.getElementById("menu")?.scrollIntoView();
            }}
          >
            Ver todos os produtos
          </button>
        )}
        <small>Prévia com produtos e preços ilustrativos</small>
      </div>
    </section>
  );
}
