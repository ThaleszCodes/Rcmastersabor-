import test from "node:test";
import assert from "node:assert/strict";
import { produtos } from "../data/catalogo.ts";
import {
  criarItem,
  cotacao,
  recuperar,
  incluir,
  valido,
} from "../data/carrinho.ts";
const e = { extras: [], sem: [], sabor: 0, tamanho: 0, obs: "" };
const duplo = produtos.find((p) => p.id === "duplo");
const pastel = produtos.find((p) => p.id === "pastel");
const a = criarItem(duplo, 2, { ...e, extras: ["Bacon extra"] });
const b = criarItem(pastel, 1, e);
test("Agrupa itens idênticos, preserva variações e edita só a linha escolhida", () => {
  const dois = incluir([a], a);
  assert.equal(dois[0].n, 4);
  const outro = criarItem(duplo, 1, { ...e, obs: "Bem passado" });
  const tres = incluir(incluir(dois, outro), b);
  assert.equal(tres.length, 3);
  const alterado = incluir(tres, { ...outro, n: 2 }, 1);
  assert.deepEqual(
    alterado.map((i) => i.n),
    [4, 2, 1],
  );
  assert.equal(alterado[1].e.obs, "Bem passado");
});
test("Soma adicionais por unidade e aplica a entrega uma vez", () => {
  const r = cotacao([a, b], produtos, 650);
  assert.deepEqual(
    [r.quantidade, r.base, r.adicionais, r.subtotal, r.total],
    [3, 7270, 800, 8070, 8720],
  );
  assert.equal(cotacao([a], produtos, null).taxa, null);
  assert.equal(cotacao([b], produtos, 0).taxa, 0);
});
test("Recalcula preço e impede finalizar itens excluídos, esgotados ou alterados", () => {
  assert.equal(cotacao([a], [{ ...duplo, centavos: 2000 }], 0).total, 4800);
  for (const lista of [
    [],
    [{ ...duplo, esgotado: true }],
    [{ ...duplo, disponivel: false }],
    [{ ...duplo, extras: [] }],
  ])
    assert.equal(cotacao([a], lista, 0).valida, false);
  assert.equal(cotacao([], produtos, null).valida, false);
});
test("Restaura somente carrinho válido e dentro da vigência", () => {
  const v = JSON.stringify({ ate: 10, itens: [a, b] });
  assert.deepEqual(recuperar(v, 9), [a, b]);
  assert.deepEqual(recuperar(v, 10), []);
  assert.deepEqual(recuperar("incompleto", 1), []);
  assert.equal(valido({ ...a, n: 0 }), false);
  assert.equal(valido({ ...a, n: 1.5 }), false);
});
