import type { Produto } from "./catalogo";
import { calcular, type Escolhas } from "./menu.ts";
export type Item = {
  id: string;
  nome: string;
  n: number;
  e: Escolhas;
  tamanho: string;
  sabor: string;
};
export function criarItem(p: Produto, n: number, e: Escolhas): Item {
  return {
    id: p.id,
    nome: p.nome,
    n,
    e,
    tamanho: p.tamanhos?.[e.tamanho]?.nome ?? "",
    sabor: p.sabores?.[e.sabor]?.nome ?? "",
  };
}
export function valido(i: Item) {
  const e = i?.e;
  return (
    !!e &&
    [i.nome, i.id, i.sabor, i.tamanho, e.obs].every(
      (v) => typeof v === "string" && v.length <= 240,
    ) &&
    Number.isInteger(i.n) &&
    i.n >= 1 &&
    i.n <= 99 &&
    [e.tamanho, e.sabor].every((n) => Number.isInteger(n) && n >= 0) &&
    [e.extras, e.sem].every(
      (a) =>
        Array.isArray(a) &&
        a.every((v) => typeof v === "string") &&
        new Set(a).size === a.length,
    )
  );
}
export function incluir(itens: Item[], novo: Item, indice?: number) {
  if (indice !== undefined)
    return itens.map((x, i) => (i === indice ? novo : x));
  const igual = itens.findIndex(
    (x) =>
      x.id === novo.id &&
      x.sabor === novo.sabor &&
      x.tamanho === novo.tamanho &&
      JSON.stringify(x.e) === JSON.stringify(novo.e) &&
      x.n + novo.n <= 99,
  );
  if (igual < 0) return [...itens, novo];
  return itens.map((x, i) => (i === igual ? { ...x, n: x.n + novo.n } : x));
}
export function cotacao(itens: Item[], lista: Produto[], taxa: number | null) {
  let base = 0,
    adicionais = 0,
    quantidade = 0;
  const linhas = itens.map<{
    item: Item;
    p?: Produto;
    erro?: string;
    total?: number;
    detalhes?: string[];
  }>((item) => {
    const p = lista.find((x) => x.id === item.id);
    const { n, e } = item;
    quantidade += n;
    if (!p?.disponivel || p.esgotado)
      return {
        item,
        p,
        erro: "Indisponível. Remova este item para continuar.",
      };
    const confere = criarItem(p, n, e);
    if (
      confere.sabor !== item.sabor ||
      confere.tamanho !== item.tamanho ||
      e.extras.some((v) => !p.extras?.some((o) => o.nome === v)) ||
      e.sem.some((v) => !p.removiveis?.includes(v))
    )
      return { item, p, erro: "As opções mudaram. Edite este item." };
    const r = calcular(p, e, n);
    if (!r) return { item, p, erro: "Confira a quantidade." };
    base += p.centavos * n;
    adicionais += (r.unitario - p.centavos) * n;
    return { item, p, ...r };
  });
  const valida = linhas.length > 0 && linhas.every((x) => !x.erro);
  return {
    linhas,
    quantidade,
    base,
    adicionais,
    subtotal: base + adicionais,
    taxa,
    total: base + adicionais + (taxa ?? 0),
    valida,
  };
}
export const duracao = 24 * 60 * 60 * 1000;
export function recuperar(valor: string | null, agora: number) {
  if (!valor) return [];
  try {
    const salvo = JSON.parse(valor);
    if (
      Number.isFinite(salvo.ate) &&
      salvo.ate > agora &&
      Array.isArray(salvo.itens) &&
      salvo.itens.every(valido)
    )
      return salvo.itens as Item[];
  } catch {}
  return [];
}
