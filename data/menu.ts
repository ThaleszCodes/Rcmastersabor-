import type { Produto } from "./catalogo";
const normalizar = (texto: string) =>
  texto
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase();
export function listar(
  lista: Produto[],
  categoria: number,
  sub: string,
  busca: string,
  ordem: string,
  principal?: string,
) {
  const termos = normalizar(busca).split(/\s+/);
  return lista
    .filter(
      (p) =>
        p.disponivel &&
        (!categoria || p.categoria === categoria) &&
        (!sub || p.subcategoria === sub) &&
        termos.every((t) => normalizar(p.nome).includes(t)),
    )
    .sort((a, b) => {
      if (ordem === "nome") return a.nome.localeCompare(b.nome, "pt-BR");
      if (ordem === "menor") return a.centavos - b.centavos;
      if (ordem === "maior") return b.centavos - a.centavos;
      return (
        Number(!!a.esgotado) - Number(!!b.esgotado) ||
        Number(b.id === principal) - Number(a.id === principal)
      );
    });
}
export function campeao(lista: Produto[]) {
  if (
    !lista.length ||
    lista.some((p) => !Number.isInteger(p.vendas) || p.vendas < 0)
  )
    return;
  const max = Math.max(...lista.map((p) => p.vendas));
  const lideres = lista.filter((p) => p.vendas === max);
  if (max > 0 && lideres.length === 1) return lideres[0].id;
}
export type Escolhas = {
  tamanho: number;
  sabor: number;
  extras: string[];
  sem: string[];
  obs: string;
};
export function calcular(p: Produto, e: Escolhas, n: number) {
  if (!p.disponivel || p.esgotado || !Number.isInteger(n) || n < 1 || n > 99)
    return null;
  const tamanho = p.tamanhos?.[e.tamanho],
    sabor = p.sabores?.[e.sabor];
  const extras = p.extras?.filter((x) => e.extras.includes(x.nome)) ?? [];
  const sem = p.removiveis?.filter((x) => e.sem.includes(x)) ?? [];
  const unitario =
    p.centavos +
    (tamanho?.adicional ?? 0) +
    (sabor?.adicional ?? 0) +
    extras.reduce((v, x) => v + x.adicional, 0);
  const detalhes = [
    tamanho?.nome,
    sabor?.nome,
    ...extras.map((x) => x.nome),
    ...sem.map((x) => "Sem " + x.toLowerCase()),
    e.obs.trim() && "Observação: " + e.obs.trim(),
  ].filter(Boolean);
  return { unitario, total: unitario * n, detalhes };
}

export function marcar(
  e: Escolhas,
  k: "sem" | "extras",
  nome: string,
  ativo: boolean,
): Escolhas {
  const outro = k === "sem" ? "extras" : "sem";
  const ingrediente = (v: string) => v.replace(/ extra$/i, "").toLowerCase();
  return {
    ...e,
    [k]: ativo ? [...e[k], nome] : e[k].filter((x) => x !== nome),
    [outro]: ativo
      ? e[outro].filter((x) => ingrediente(x) !== ingrediente(nome))
      : e[outro],
  };
}
