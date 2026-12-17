import { moeda } from "./catalogo.ts";
import type { cotacao } from "./carrinho";
export type Finalizacao = {
  modo: "Entrega" | "Retirada" | "";
  endereco: string;
  pagamento: string;
  troco: boolean;
  nota: string;
};
export const opcoesIniciais: Finalizacao = {
  modo: "",
  endereco: "",
  pagamento: "A combinar",
  troco: false,
  nota: "",
};
type Resumo = ReturnType<typeof cotacao>;
export function dinheiro(valor: string) {
  const v = valor.trim();
  if (!/^\d{1,7}([.,]\d{1,2})?$/.test(v)) return null;
  const [reais, centavos = ""] = v.split(/[.,]/);
  return Number(reais) * 100 + Number(centavos.padEnd(2, "0"));
}
export function verificar(f: Finalizacao, r: Resumo) {
  if (!r.valida) return "Confira a disponibilidade dos itens.";
  if (!f.modo) return "Escolha entrega ou retirada.";
  if (f.modo === "Entrega" && !f.endereco.trim())
    return "Informe o endereço para entrega.";
  if (f.pagamento === "Dinheiro" && f.troco) {
    const nota = dinheiro(f.nota);
    if (nota === null || nota <= r.total)
      return "Informe um valor para troco maior que " + moeda(r.total) + ".";
  }
  return "";
}
export function mensagem(r: Resumo, f: Finalizacao) {
  if (verificar(f, r)) return "";
  const entrega = f.modo === "Entrega";
  const nota = dinheiro(f.nota);
  const troco =
    f.pagamento !== "Dinheiro"
      ? ""
      : !f.troco
        ? "Sem troco."
        : "Troco para " +
          moeda(nota) +
          (r.taxa === null
            ? " (confirmar após o frete)"
            : " · Troco de " + moeda(nota - r.total));
  return [
    "Olá, RC Master Sabor! Quero fazer um pedido.",
    "*Meu pedido*",
    ...r.linhas.map(({ item, p, detalhes, total }, i) =>
      [
        "*" + (i + 1) + ". " + item.n + " × " + p.nome + "* — " + moeda(total),
        ...detalhes.map((d) => "  • " + d),
      ].join("\n"),
    ),
    [
      "Produtos: " + moeda(r.base),
      "Adicionais: " + moeda(r.adicionais),
      "Subtotal: " + moeda(r.subtotal),
      entrega
        ? "Entrega: " +
          (r.taxa === null ? "a confirmar" : r.taxa ? moeda(r.taxa) : "grátis")
        : "",
      (entrega && r.taxa === null ? "*Total sem entrega: " : "*Total: ") +
        moeda(r.total) +
        "*",
    ]
      .filter(Boolean)
      .join("\n"),
    [
      "*" + f.modo + "*",
      entrega ? f.endereco.trim() : "",
      "Pagamento: " + f.pagamento,
      troco,
    ]
      .filter(Boolean)
      .join("\n"),
    "Pode confirmar a disponibilidade, o valor final e o prazo?",
  ].join("\n\n");
}
