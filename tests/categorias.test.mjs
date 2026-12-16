import test from "node:test";
import assert from "node:assert/strict";
import { montarCategorias } from "../data/catalogo.ts";

const grupos = [
  { id: 3, nome: "Sobremesas", arte: "doces" },
  { id: 1, nome: "Lanches", arte: "burger" },
  { id: 7, nome: "Sucos" },
];
test("renomear e reordenar mantém a arte e o filtro vinculados ao ID", () => {
  const itens = [1, 3, 1, 7].map((categoria) => ({ categoria }));
  const filtros = montarCategorias(grupos, itens);
  assert.deepEqual(
    filtros.map((c) => c.id),
    [0, 3, 1, 7],
  );
  assert.deepEqual(
    filtros.filter((c) => c.arte),
    grupos.slice(0, 2),
  );
});
test("a última remoção oculta a categoria e a reposição restaura o mesmo ID", () => {
  const itens = [{ categoria: 7 }];
  assert.deepEqual(
    montarCategorias(grupos, itens).map((c) => c.id),
    [0, 7],
  );
  itens.push({ categoria: 1 });
  assert.deepEqual(
    montarCategorias(grupos, itens).map((c) => c.id),
    [0, 1, 7],
  );
  assert.deepEqual(montarCategorias(grupos, []), [{ id: 0, nome: "Todos" }]);
});
