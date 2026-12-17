"use client";
import { useState, useRef } from "react";
import { produtos, moeda } from "../../../data/catalogo";
import { inicial, validar, type Oferta } from "../../../data/oferta";
import s from "./Painel.module.css";
const data = (ms: number | null) =>
  ms === null ? "" : new Date(ms - 10800000).toISOString().slice(0, 16);
const instante = (v: string) => (v ? Date.parse(v + ":00-03:00") : null);
async function reduzir(file: File) {
  if (file.size > 12000000 || !/^image\/(png|jpeg|webp)$/.test(file.type))
    throw Error();
  const img = await createImageBitmap(file);
  const escala = Math.min(1, 1200 / Math.max(img.width, img.height));
  const c = document.createElement("canvas");
  c.width = Math.round(img.width * escala);
  c.height = Math.round(img.height * escala);
  c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
  img.close();
  return c.toDataURL("image/webp", 0.84);
}
export default function Painel() {
  const [senha, chave] = useState("");
  const [versao, versaoAtual] = useState<string | null>(null);
  const [o, editar] = useState<Oferta>(inicial);
  const [preco, valor] = useState("");
  const [aviso, mensagem] = useState("");
  const [ocupado, aguardar] = useState(false);
  const arquivo = useRef<HTMLInputElement>(null);
  const item = produtos.find((p) => p.id === o.id && !p.esgotado);
  function mudar(parte: Partial<Oferta>) {
    editar({ ...o, ...parte });
    mensagem("");
  }
  function limpar() {
    if (arquivo.current) arquivo.current.value = "";
  }
  async function enviar() {
    const oferta = {
      ...o,
      preco: preco.trim()
        ? Math.round(Number(preco.replace(",", ".")) * 100)
        : null,
    };
    if (versao !== null) {
      if (preco && !/^\d+([,.]\d{1,2})?$/.test(preco))
        return mensagem("Digite o preço como 19,90.");
      const erro = validar(oferta, produtos);
      if (erro) return mensagem(erro);
    }
    aguardar(true);
    mensagem("");
    try {
      const r = await fetch("/api/destaque", {
        method: "POST",
        headers: {
          Authorization: "Bearer " + senha.trim(),
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          acao: versao === null ? "abrir" : "salvar",
          oferta,
          versao,
        }),
      });
      const json = await r.json();
      if (!r.ok) {
        mensagem(json.erro);
        return;
      }
      editar(json.oferta);
      versaoAtual(json.versao);
      valor(
        json.oferta.preco === null
          ? ""
          : (json.oferta.preco / 100).toFixed(2).replace(".", ","),
      );
      if (versao !== null)
        mensagem(
          !oferta.ativa
            ? "Seção desativada."
            : oferta.fim && oferta.fim <= Date.now()
              ? "Salvo. O período já terminou."
              : oferta.inicio > Date.now()
                ? "Destaque agendado."
                : "Destaque salvo.",
        );
    } catch {
      mensagem("Não foi possível salvar ou carregar. Confira sua conexão.");
    } finally {
      aguardar(false);
    }
  }
  return (
    <main className={s.painel}>
      <a href="/">← RC Master Sabor</a>
      <h1>Destaque da semana</h1>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          enviar();
        }}
      >
        <fieldset disabled={ocupado}>
          {versao === null ? (
            <label>
              Senha do painel
              <input
                type="password"
                required
                autoComplete="current-password"
                value={senha}
                onChange={(e) => chave(e.target.value)}
              />
            </label>
          ) : (
            <>
              <label className={s.check}>
                <input
                  type="checkbox"
                  checked={o.ativa}
                  onChange={(e) => mudar({ ativa: e.target.checked })}
                />
                Exibir a seção no site
              </label>
              <label>
                Produto
                <select
                  value={o.id}
                  onChange={(e) => {
                    limpar();
                    valor("");
                    mudar({ id: e.target.value, imagem: "", preco: null });
                  }}
                >
                  {!item && (
                    <option value={o.id} disabled>
                      Produto indisponível
                    </option>
                  )}
                  {produtos
                    .filter((p) => !p.esgotado)
                    .map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.nome} · {moeda(p.centavos)}
                      </option>
                    ))}
                </select>
              </label>
              <div className={s.foto}>
                {item && (
                  <img
                    alt={item.nome}
                    src={
                      o.imagem ||
                      (item.id === "duplo" ? "/destaque/duplo.webp" : item.foto)
                    }
                  />
                )}
                <div>
                  <label>
                    Trocar foto
                    <input
                      ref={arquivo}
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={async (e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        aguardar(true);
                        try {
                          const imagem = await reduzir(f);
                          if (imagem.length > 900000) throw Error();
                          mudar({ imagem });
                        } catch {
                          mensagem(
                            "Escolha uma foto menor em JPG, PNG ou WebP.",
                          );
                          limpar();
                        } finally {
                          aguardar(false);
                        }
                      }}
                    />
                  </label>
                  {o.imagem && (
                    <button
                      type="button"
                      onClick={() => {
                        limpar();
                        mudar({ imagem: "" });
                      }}
                    >
                      Restaurar foto original
                    </button>
                  )}
                </div>
              </div>
              <label>
                Preço promocional em reais
                <input
                  value={preco}
                  inputMode="decimal"
                  placeholder="Usar preço do cardápio"
                  onChange={(e) => {
                    valor(e.target.value);
                    mensagem("");
                  }}
                />
              </label>
              <p>O desconto também vale no cardápio e no pedido.</p>
              <div className={s.datas}>
                {(["inicio", "fim"] as const).map((k) => (
                  <label key={k}>
                    {k === "inicio" ? "Início" : "Término"}
                    <input
                      type="datetime-local"
                      value={data(o[k])}
                      onChange={(e) => mudar({ [k]: instante(e.target.value) })}
                    />
                  </label>
                ))}
              </div>
              <p>
                Horário de Brasília. Sem datas, o destaque fica ativo até você
                desativar. No término, a seção sai do ar e o preço volta ao
                normal.
              </p>
            </>
          )}
          <p role="status">{aviso}</p>
          <button className="btn" type="submit">
            {ocupado
              ? "Aguarde…"
              : versao === null
                ? "Entrar"
                : "Salvar alterações"}
          </button>
          {versao !== null && (
            <button
              type="button"
              onClick={() => {
                chave("");
                versaoAtual(null);
                mensagem("");
                editar(inicial);
              }}
            >
              Sair
            </button>
          )}
        </fieldset>
      </form>
    </main>
  );
}
