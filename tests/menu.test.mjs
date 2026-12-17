import test from "node:test";
import assert from "node:assert/strict";
import { produtos } from "../data/catalogo.ts";
import { listar, calcular, campeao, marcar } from "../data/menu.ts";
import { aplicar, inicial } from "../data/oferta.ts";
const escolhas = { tamanho: 0, sabor: 0, sem: [], extras: [], obs: "" };
const item = (id) => produtos.find((p) => p.id === id);
test("Busca sem acento, categoria vazia e ordenação por preço", () => {
  assert.equal(
    listar(produtos, 0, "", "  DUPLO bacon ", "nome")[0].id,
    "duplo",
  );
  assert.equal(
    listar([{ ...item("pastel"), nome: "Pastéis" }], 2, "", "pasteis", "nome")
      .length,
    1,
  );
  assert.equal(listar(produtos, 99, "", "", "nome").length, 0);
  assert.equal(listar(produtos, 2, "Pastéis", "", "nome")[0].id, "pastel");
  assert.equal(listar(produtos, 0, "", "", "menor")[0].id, "refri");
});
test("Preço promocional, complementos, quantidade e observações", () => {
  const { destaque } = aplicar({ ...inicial, preco: 2090 }, produtos, 1);
  const r = calcular(
    destaque,
    {
      ...escolhas,
      extras: ["Bacon extra", "Cheddar extra"],
      obs: "  Para viagem  ",
    },
    2,
  );
  assert.equal(r.total, 5480);
  assert.ok(r.detalhes.includes("Observação: Para viagem"));
  assert.equal(
    calcular(item("coxinha"), { ...escolhas, tamanho: 1 }, 3).total,
    4170,
  );
  assert.ok(
    calcular(item("refri"), { ...escolhas, sabor: 1 }, 1).detalhes.includes(
      "Guaraná",
    ),
  );
});
test("Não cobrar ingrediente removido e impedir pedido esgotado", () => {
  const e = marcar(
    marcar(escolhas, "extras", "Bacon extra", true),
    "sem",
    "Bacon",
    true,
  );
  assert.deepEqual(e.extras, []);
  assert.equal(calcular(item("duplo"), e, 1).total, 2990);
  const p = { ...item("duplo"), esgotado: true };
  assert.equal(calcular(p, e, 1), null);
  assert.equal(aplicar(inicial, [p], 0).destaque, undefined);
  assert.equal(listar([p], 0, "", "", "padrao").length, 1);
});
test("Mais vendido exige dados completos e liderança isolada", () => {
  assert.equal(campeao(produtos), undefined);
  const empate = produtos.map((p) => ({ ...p, vendas: 3 }));
  assert.equal(campeao(empate), undefined);
  empate[1].vendas = 7;
  assert.equal(campeao(empate), empate[1].id);
});
