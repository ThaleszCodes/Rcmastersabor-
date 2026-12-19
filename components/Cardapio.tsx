import { useState, useRef, useEffect } from "react";
import { Filtrar, Pedir, categorias, Produto, moeda } from "../data/catalogo";
import { listar, campeao } from "../data/menu";
import Icone from "./Icone";
import s from "./Cardapio.module.css";

export default function Cardapio({
  categoria,
  produtos,
  destaque,
  anterior,
  filtrar,
  pedir,
}: Filtrar &
  Pedir & {
    categoria: number;
    produtos: Produto[];
    destaque?: Produto;
    anterior: number | null;
  }) {
  const [busca, buscar] = useState("");
  const [ordem, ordenar] = useState("padrao");
  const [sub, refinar] = useState("");
  const [limite, limitar] = useState(6);
  const filtros = useRef<HTMLDivElement>(null);
  const subs = [
    ...new Set(
      produtos
        .filter((p) => p.categoria === categoria)
        .map((p) => p.subcategoria)
        .filter(Boolean),
    ),
  ];
  const lista = listar(produtos, categoria, sub, busca, ordem, destaque?.id);
  const visiveis = lista.slice(0, limite);
  const lider = campeao(produtos);
  function selecionar(id: number) {
    filtrar(id);
    refinar("");
    limitar(6);
  }
  useEffect(() => {
    const grupo = filtros.current;
    const atual = grupo.querySelector<HTMLButtonElement>("[aria-pressed=true]");
    if (atual)
      grupo.scrollLeft =
        atual.offsetLeft - (grupo.clientWidth - atual.clientWidth) / 2;
  }, [categoria]);
  return (
    <section
      id="menu"
      tabIndex={-1}
      className={s.menu}
      aria-labelledby="titulo-menu"
    >
      <div className={s.conteudo}>
        <div className={s.topo}>
          <div>
            <h2 id="titulo-menu">Cardápio para matar a fome</h2>
            <p>Prévia ilustrativa. Toque na foto para ver os detalhes.</p>
          </div>
          <label className={s.busca}>
            <Icone nome="busca" />
            <input
              type="search"
              placeholder="Buscar por nome"
              aria-label="Buscar por nome"
              value={busca}
              onChange={(e) => {
                buscar(e.target.value);
                limitar(6);
              }}
            />
          </label>
        </div>
        <div
          className={s.filtros}
          ref={filtros}
          role="group"
          aria-label="Filtrar por categoria"
        >
          {categorias.map(({ nome, id }) => (
            <button
              key={id}
              aria-pressed={categoria === id}
              onClick={() => selecionar(id)}
            >
              {nome}
            </button>
          ))}
        </div>
        <div className={s.linha}>
          <span role="status">
            {visiveis.length} de {lista.length}{" "}
            {lista.length === 1 ? "produto" : "produtos"}
          </span>
          {subs.length > 1 && (
            <select
              aria-label="Subcategoria"
              value={sub}
              onChange={(e) => {
                refinar(e.target.value);
                limitar(6);
              }}
            >
              <option value="">Todos os tipos</option>
              {subs.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          )}
          <select
            aria-label="Ordenar produtos"
            value={ordem}
            onChange={(e) => {
              ordenar(e.target.value);
              limitar(6);
            }}
          >
            <option value="padrao">Destaques</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="nome">Nome A–Z</option>
          </select>
        </div>
        <div className={s.grade} id="lista-produtos">
          {visiveis.map((p) => {
            const principal = p.id === destaque?.id;
            const desconto = principal && anterior;
            const selo = p.esgotado
              ? "Esgotado"
              : desconto
                ? "Promoção"
                : p.novidade
                  ? "Novidade"
                  : p.id === lider
                    ? "Mais vendido"
                    : principal
                      ? "Destaque da semana"
                      : "";
            return (
              <article key={p.id} data-esgotado={!!p.esgotado}>
                <button
                  className={s.foto}
                  disabled={p.esgotado}
                  aria-label={
                    "Ver detalhes de " + p.nome + (selo ? ", " + selo : "")
                  }
                  onClick={() => pedir(p)}
                >
                  <img
                    src={p.foto}
                    alt=""
                    loading="lazy"
                    width="537"
                    height="358"
                  />
                  {selo && (
                    <span data-tipo={selo}>
                      {selo === "Destaque da semana" ? "Destaque" : selo}
                    </span>
                  )}
                </button>
                <h3>{p.nome}</h3>
                <p>{p.resumo || p.descricao}</p>
                <div className={s.acao}>
                  <strong>
                    {desconto ? <del>{moeda(anterior)}</del> : null}
                    {moeda(p.centavos)}
                  </strong>
                  <button
                    className="btn"
                    disabled={p.esgotado}
                    aria-label={(p.esgotado ? "Esgotado: " : "Pedir ") + p.nome}
                    onClick={() => pedir(p)}
                  >
                    {!p.esgotado && <Icone nome="mais" />}
                    {p.esgotado ? "Esgotado" : "Pedir"}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
        {!lista.length && (
          <div className={s.vazio}>
            <h3>
              {busca.trim()
                ? "Nenhum produto encontrado"
                : "Esta categoria está vazia"}
            </h3>
            <p>
              {busca.trim()
                ? "Tente outro nome ou limpe os filtros."
                : "Veja as outras opções do cardápio."}
            </p>
            <button
              className="btn"
              onClick={() => {
                buscar("");
                selecionar(0);
                ordenar("padrao");
                filtros.current.querySelector("button")?.focus();
              }}
            >
              Limpar filtros
            </button>
          </div>
        )}
        {visiveis.length < lista.length && (
          <button
            className={s.mais}
            aria-controls="lista-produtos"
            onClick={() => {
              limitar(limite + 6);
              requestAnimationFrame(() =>
                document
                  .querySelector<HTMLButtonElement>(
                    "#lista-produtos article:nth-child(n+" +
                      (limite + 1) +
                      ") button:enabled",
                  )
                  ?.focus(),
              );
            }}
          >
            Ver mais produtos <Icone nome="descer" />
          </button>
        )}
        <small>
          Prévia com fotos, opções e preços ilustrativos. Confirme os
          ingredientes e alergênicos com a equipe.
        </small>
      </div>
    </section>
  );
}
