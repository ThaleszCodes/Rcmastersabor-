import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const css = readFileSync(new URL("../app/design.css", import.meta.url), "utf8");
const tokens = Object.fromEntries(
  [...css.matchAll(/(--[\w-]+):\s*([^;]+);/g)].map((m) => [m[1], m[2].trim()]),
);
function luminance(hex) {
  let h = hex.slice(1);
  if (h.length === 3)
    h = h
      .split("")
      .map((x) => x + x)
      .join("");
  const rgb = h
    .match(/../g)
    .map((x) => parseInt(x, 16) / 255)
    .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}
test("cores de texto e ação do sistema mantêm contraste de pelo menos 4,5:1", () => {
  for (const [a, b] of [
    ["--on-acao", "--acao"],
    ["--on-acao", "--pedido"],
    ["--on-acao", "--contato"],
    ["--texto-cor", "--superficie"],
    ["--texto-suave", "--superficie-painel"],
    ["--texto-selo", "--fundo-selo"],
    ["--erro", "--superficie"],
  ]) {
    const la = luminance(tokens[a]),
      lb = luminance(tokens[b]);
    assert(
      (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05) >= 4.5,
      a + " / " + b,
    );
  }
});
test("tokens de toque, duração e geometria compartilhados", () => {
  assert.equal(tokens["--toque"], "44px");
  assert.equal(tokens["--altura-acao"], "48px");
  assert.equal(tokens["--raio-acao"], "12px");
  assert.equal(tokens["--tempo-entrada"], "740ms");
});
