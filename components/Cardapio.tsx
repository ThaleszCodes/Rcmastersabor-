import { useState, useEffect, useRef } from "react";
import { Filtrar, Pedir, categorias, Produto, moeda } from "../data/catalogo";
import type { Item } from "../data/carrinho";
import { listar, campeao } from "../data/menu";
import Icone from "./Icone";
import s from "./Cardapio.module.css";

const chave = "rc-favoritos-v1";
export default function Cardapio({
  categoria,
  produtos,
  destaque,
  anterior,
  filtrar,
  pedir,
  itens,
}: Filtrar &
  Pedir & {
    categoria: number;
    produtos: Produto[];
    destaque?: Produto;
    anterior: number | null;
    itens: Item[];
  }) {
  const [busca, buscar] = useState("");
  const [ordem, ordenar] = useState("padrao");
  const [sub, refinar] = useState("");
  const [salvos, salvar] = useState<string[]>([]);
  const [favoritos, filtrarFav] = useState(false);
  const [compacto, compactar] = useState(false);
  const [aviso, dizer] = useState("");
  const filtros = useRef<HTMLDivElement>(null);
  const campo = useRef<HTMLInputElement>(null);
  const grade = useRef<HTMLDivElement>(null);
  useEffect(() => {
    try {
      const v = JSON.parse(localStorage.getItem(chave) || "[]");
      if (Array.isArray(v))
        salvar(v.filter((id) => produtos.some((p) => p.id === id)));
      compactar(localStorage.getItem("rc-lista") === "sim");
    } catch {}
  }, []);
  function marcar(p: Produto) {
    const tirar = salvos.includes(p.id);
    const v = tirar ? salvos.filter((x) => x !== p.id) : [...salvos, p.id];
    salvar(v);
    dizer(p.nome + (tirar ? " saiu dos favoritos" : " salvo nos favoritos"));
    try {
      localStorage.setItem(chave, JSON.stringify(v));
    } catch {
      dizer("Favoritos disponíveis só nesta visita.");
    }
  }
  const subs = [
    ...new Set(
      produtos
        .filter((p) => p.categoria === categoria)
        .map((p) => p.subcategoria)
        .filter(Boolean),
    ),
  ];
  const lista = listar(
    favoritos ? produtos.filter((p) => salvos.includes(p.id)) : produtos,
    categoria,
    sub,
    busca,
    ordem,
    destaque?.id,
  );
  const lanches = lista
    .filter((p) => p.categoria === 1 || p.categoria === 4)
    .sort(
      (a, b) =>
        Number(!!a.esgotado) - Number(!!b.esgotado) ||
        Number(a.id === destaque?.id) - Number(b.id === destaque?.id),
    );
  const outros = lista.filter((p) => !lanches.includes(p));
  const vitrine =
    !categoria &&
    !compacto &&
    !favoritos &&
    !busca.trim() &&
    ordem === "padrao" &&
    lanches.length > 0 &&
    outros.length > 0;
  const trilho = useRef<HTMLDivElement>(null);
  const [posicao, mover] = useState(0);
  useEffect(() => {
    mover(0);
  }, [vitrine]);
  function avancar(delta: number) {
    const t = trilho.current;
    const destino = t?.children[posicao + delta] as HTMLElement;
    if (t && destino)
      t.scrollTo({
        left: destino.offsetLeft,
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
  }
  const toque = useRef<{ x: number; y: number } | null>(null);
  const lider = campeao(produtos);
  function inicio() {
    const y = filtros.current.parentElement.getBoundingClientRect().top;
    if (y < 90)
      grade.current.scrollIntoView({ block: "start", behavior: "instant" });
  }
  function selecionar(id: number) {
    inicio();
    grade.current.style.setProperty(
      "--origem",
      id > categoria ? "24px" : "-24px",
    );
    filtrarFav(id === -1);
    filtrar(Math.max(0, id));
    refinar("");
  }
  useEffect(() => {
    const g = filtros.current;
    const a = g.querySelector<HTMLButtonElement>("[aria-pressed=true]");
    if (a)
      g.scrollTo({
        left: a.offsetLeft - (g.clientWidth - a.clientWidth) / 2,
        behavior: matchMedia("(prefers-reduced-motion:reduce)").matches
          ? "instant"
          : "smooth",
      });
  }, [categoria, favoritos]);
  function card(p: Produto, i: number) {
    const Titulo = vitrine ? "h4" : "h3";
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
              ? "Destaque"
              : "";
    const qtd = itens.filter((x) => x.id === p.id).reduce((n, x) => n + x.n, 0);
    const salvo = salvos.includes(p.id);
    return (
      <article
        key={[categoria, favoritos, sub, ordem, compacto, p.id].join("-")}
        style={{ animationDelay: Math.min(i, 3) * 25 + "ms" }}
        data-esgotado={!!p.esgotado}
        data-ativo={vitrine && i === posicao && lanches.includes(p)}
      >
        <div className={s.foto} data-png={!!p.recorte}>
          <img
            src={p.recorte || p.foto}
            alt=""
            width="340"
            height="340"
            loading={i < 3 ? "eager" : "lazy"}
          />
        </div>
        <button
          className={s.salvar}
          aria-pressed={salvo}
          aria-label={
            (salvo ? "Remover dos favoritos: " : "Favoritar ") + p.nome
          }
          onClick={() => marcar(p)}
        >
          <Icone nome="coracao" />
        </button>
        <div className={s.info}>
          <Titulo className={s.nomeProduto}>{p.nome}</Titulo>
          {selo && <span className={s.selo}>{selo}</span>}
          <p>{p.resumo || p.descricao}</p>
          {qtd > 0 && (
            <small key={qtd}>
              <Icone nome="cesta" />
              {qtd} no carrinho
            </small>
          )}
          <div className={s.acao}>
            <strong>
              {desconto ? <del>{moeda(anterior)}</del> : null}
              {moeda(p.centavos)}
            </strong>
            <button
              disabled={p.esgotado}
              aria-label={(p.esgotado ? "Esgotado: " : "Pedir ") + p.nome}
              onClick={() => pedir(p)}
            >
              {!p.esgotado && <Icone nome="mais" />}
              {p.esgotado ? "Esgotado" : "Pedir"}
            </button>
          </div>
        </div>
      </article>
    );
  }
  return (
    <section
      id="menu"
      tabIndex={-1}
      className={s.menu}
      aria-labelledby="titulo-menu"
    >
      <div className={s.conteudo}>
        <div className={s.topo}>
          <h2 id="titulo-menu">
            Nosso <span>cardápio</span>
          </h2>
          <div className={s.busca}>
            <Icone nome="busca" />
            <input
              ref={campo}
              placeholder="Buscar no cardápio"
              aria-label="Buscar por nome"
              value={busca}
              onChange={(e) => buscar(e.target.value)}
            />
            {busca && (
              <button
                aria-label="Limpar busca"
                onClick={() => {
                  buscar("");
                  campo.current.focus();
                }}
              >
                <Icone nome="fechar" />
              </button>
            )}
          </div>
        </div>
        <div data-entrada="filtros" className={s.barra}>
          <div
            className={s.filtros}
            ref={filtros}
            role="group"
            aria-label="Filtrar por categoria"
          >
            {categorias.map(({ nome, id }) => (
              <button
                key={id}
                aria-pressed={!favoritos && categoria === id}
                onClick={() => selecionar(id)}
              >
                {nome}
              </button>
            ))}
          </div>
          <select
            className={s.categoria}
            aria-label="Categoria do cardápio"
            value={favoritos ? -1 : categoria}
            onChange={(e) => selecionar(Number(e.target.value))}
          >
            {favoritos && <option value={-1}>Favoritos</option>}
            {categorias.map(({ nome, id }) => (
              <option key={id} value={id}>
                {id ? nome : "Todas as categorias"}
              </option>
            ))}
          </select>
          <button
            className={s.favoritos}
            aria-label="Favoritos"
            aria-pressed={favoritos}
            onClick={() => selecionar(favoritos ? 0 : -1)}
          >
            <Icone nome="coracao" />
            {salvos.length > 0 && <b>{salvos.length}</b>}
          </button>
        </div>
        <div className={s.linha}>
          <span role="status">
            <span className="sr-only">
              {categorias.find((c) => c.id === categoria)?.nome}{" "}
            </span>
            {favoritos ? "Favoritos · " : ""}
            {lista.length} {lista.length === 1 ? "item" : "itens"}
          </span>
          {subs.length > 1 && (
            <select
              aria-label="Subcategoria"
              value={sub}
              onChange={(e) => refinar(e.target.value)}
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
            onChange={(e) => ordenar(e.target.value)}
          >
            <option value="padrao">Sugestões</option>
            <option value="menor">Menor preço</option>
            <option value="maior">Maior preço</option>
            <option value="nome">Nome A–Z</option>
          </select>
          <button
            aria-label={compacto ? "Ver fotos grandes" : "Ver lista compacta"}
            title={compacto ? "Ver fotos grandes" : "Ver lista compacta"}
            onClick={() => {
              compactar(!compacto);
              try {
                localStorage.setItem("rc-lista", compacto ? "nao" : "sim");
              } catch {}
            }}
          >
            <Icone nome={compacto ? "grade" : "lista"} />
          </button>
        </div>
        <div
          ref={grade}
          className={vitrine ? s.vitrine : s.grade}
          id="lista-produtos"
          data-entrada="produtos"
          data-lista={compacto}
          onTouchStart={(e) => {
            const t = e.touches[0];
            toque.current =
              e.touches.length === 1 &&
              t.clientX > 28 &&
              t.clientX < innerWidth - 28
                ? { x: t.clientX, y: t.clientY }
                : null;
          }}
          onTouchCancel={() => {
            toque.current = null;
          }}
          onTouchEnd={(e) => {
            const de = toque.current;
            toque.current = null;
            if (vitrine || !de || favoritos || busca.trim()) return;
            const dx = e.changedTouches[0].clientX - de.x;
            const dy = e.changedTouches[0].clientY - de.y;
            if (Math.abs(dx) < 70 || Math.abs(dx) < Math.abs(dy) * 2) return;
            const proxima =
              categorias[
                categorias.findIndex((c) => c.id === categoria) +
                  (dx < 0 ? 1 : -1)
              ];
            if (proxima) selecionar(proxima.id);
          }}
        >
          {vitrine ? (
            <>
              <div className={s.cab}>
                <h3>Da chapa</h3>
                {lanches.length > 1 && (
                  <div className={s.setas}>
                    <button
                      aria-label="Lanche anterior"
                      disabled={!posicao}
                      onClick={() => avancar(-1)}
                    >
                      <Icone nome="direita" />
                    </button>
                    <span className={s.pagina} aria-live="polite">
                      {posicao + 1} de {lanches.length}
                    </span>
                    <button
                      aria-label="Próximo lanche"
                      disabled={posicao >= lanches.length - 1}
                      onClick={() => avancar(1)}
                    >
                      <Icone nome="direita" />
                    </button>
                  </div>
                )}
              </div>
              <div
                className={s.grade + " " + s.trilho}
                ref={trilho}
                onScroll={(e) => {
                  const t = e.currentTarget;
                  const passo = (t.children[1] as HTMLElement)?.offsetLeft;
                  if (passo)
                    mover(
                      Math.max(
                        0,
                        Math.min(
                          lanches.length - 1,
                          Math.round(t.scrollLeft / passo),
                        ),
                      ),
                    );
                }}
              >
                {lanches.map(card)}
              </div>
              <h3 className={s.outros}>Para acompanhar</h3>
              <div className={s.grade} data-lista="true">
                {outros.map(card)}
              </div>
            </>
          ) : (
            lista.map(card)
          )}
        </div>
        {!lista.length && (
          <div className={s.vazio}>
            <h3>
              {favoritos && !salvos.length
                ? "Guarde aqui seus favoritos"
                : busca.trim()
                  ? "Nenhum produto encontrado"
                  : "Esta categoria está vazia"}
            </h3>
            <p>
              {favoritos && !salvos.length
                ? "Toque no coração da foto para salvar neste aparelho."
                : "Tente outro nome ou veja o cardápio completo."}
            </p>
            <button
              className="btn"
              onClick={() => {
                buscar("");
                selecionar(0);
                ordenar("padrao");
                (filtros.current.offsetWidth
                  ? filtros.current.querySelector("button")
                  : (filtros.current.nextElementSibling as HTMLSelectElement)
                )?.focus({ preventScroll: true });
              }}
            >
              Ver todos os produtos
            </button>
          </div>
        )}
        <p className={s.nota}>
          Prévia com fotos, opções e preços ilustrativos. Confirme os
          ingredientes e alergênicos com a equipe.
        </p>
        <span className="sr-only" role="status">
          {aviso}
        </span>
      </div>
    </section>
  );
}
