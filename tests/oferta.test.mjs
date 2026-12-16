import test from "node:test";
import assert from "node:assert/strict";
import { inicial, aplicar, validar } from "../data/oferta.ts";
import { produtos } from "../data/catalogo.ts";
const oferta = {
  ...inicial,
  id: "pastel",
  preco: 950,
  inicio: 1000,
  fim: 2000,
};
test("Início inclusivo e término exclusivo, sem mudar o preço base", () => {
  for (const agora of [999, 1000, 1999, 2000]) {
    const { destaque, produtos: lista } = aplicar(oferta, produtos, agora);
    const ativo = agora >= 1000 && agora < 2000;
    assert.equal(destaque?.id, ativo ? "pastel" : undefined);
    assert.equal(
      lista.find((p) => p.id === "pastel").centavos,
      ativo ? 950 : 1290,
    );
  }
});
test("Desativação, remoção e indisponibilidade retiram o destaque", () => {
  assert.equal(
    aplicar({ ...oferta, ativa: false }, produtos, 1500).destaque,
    undefined,
  );
  const indisponiveis = produtos.map((p) => ({
    ...p,
    disponivel: p.id !== "pastel",
  }));
  const r = aplicar(oferta, indisponiveis, 1500);
  assert.equal(r.destaque, undefined);
  assert.ok(!r.produtos.some((p) => p.id === "pastel"));
  assert.equal(aplicar(oferta, r.produtos, 1500).destaque, undefined);
});
test("Rejeita datas e descontos inválidos", () => {
  for (const caso of [
    { preco: 1290 },
    { preco: 0 },
    { preco: 1.2 },
    { inicio: 2000 },
    { fim: 900 },
    { imagem: "https://example.org" },
  ])
    assert.ok(validar({ ...oferta, ...caso }, produtos));
});
