import test from "node:test";
import assert from "node:assert/strict";
import { produtos } from "../data/catalogo.ts";
import { criarItem, cotacao } from "../data/carrinho.ts";
import { mensagem, verificar, dinheiro } from "../data/finalizacao.ts";
import { validarNumero, linkWhatsApp } from "../data/whatsapp.ts";
const item = criarItem(
  produtos.find((p) => p.id === "pastel"),
  2,
  {
    extras: ["Queijo extra"],
    sem: [],
    sabor: 0,
    tamanho: 0,
    obs: "Quente & crocante 🥟",
  },
);
const f = {
  modo: "Entrega",
  endereco: "Rua de Teste, 2",
  pagamento: "Dinheiro",
  troco: true,
  nota: "50,00",
};
const r = cotacao([item], produtos, 650);
test("Valida números brasileiros e preserva a mensagem nos dois links", () => {
  for (const n of [
    "",
    undefined,
    "+1 212 555 0123",
    "+55 23 99999-9999",
    "53 9999-9999",
    "abc",
  ]) {
    assert.equal(validarNumero(n), null);
    assert.equal(linkWhatsApp(n, "teste"), null);
  }
  const texto = mensagem(r, f);
  for (const web of [false, true]) {
    const u = new URL(linkWhatsApp("+55 (53) 99999-9999", texto, web));
    assert.equal(u.hostname, web ? "web.whatsapp.com" : "wa.me");
    assert.equal(
      u.searchParams.get("phone") || u.pathname.slice(1),
      "5553999999999",
    );
    assert.equal(u.searchParams.get("text"), texto);
  }
});
test("Inclui personalizações, taxa e troco em centavos", () => {
  const msg = mensagem(r, f);
  for (const s of [
    "2 × Pastel",
    "Queijo extra",
    "Quente & crocante 🥟",
    "30,80",
    "37,30",
    "12,70",
    f.endereco,
  ])
    assert.ok(msg.includes(s), s);
  assert.equal(dinheiro("0,5"), 50);
  assert.equal(dinheiro("1.333"), null);
  assert.ok(verificar({ ...f, nota: "37,30" }, r));
  assert.equal(mensagem(r, { ...f, endereco: " " }), "");
});
test("Frete a confirmar e retirada via Pix não geram troco incorreto", () => {
  const pendente = mensagem(cotacao([item], produtos, null), f);
  assert.match(pendente, /Total sem entrega/);
  assert.doesNotMatch(pendente, /Troco de/);
  const retirada = mensagem(cotacao([item], produtos, 0), {
    ...f,
    modo: "Retirada",
    pagamento: "Pix",
  });
  assert.match(retirada, /Pix/);
  assert.doesNotMatch(retirada, /Rua de Teste|Troco|Entrega/);
});
