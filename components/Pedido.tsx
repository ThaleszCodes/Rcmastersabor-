import Icone from "./Icone";
import { useState, useRef, useEffect } from "react";
import { Produto, moeda } from "../data/catalogo";
export default function Pedido({
  produto,
  mensagem,
  fechar,
}: {
  produto?: Produto;
  mensagem?: string;
  fechar: () => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const [n, set] = useState(1);
  const telefone = process.env.NEXT_PUBLIC_WHATSAPP;
  const subtotal = moeda((produto?.centavos || 0) * n);
  const texto = produto
    ? "Olá! Quero pedir " +
      n +
      " × " +
      produto.nome +
      ". Subtotal de " +
      subtotal +
      ". Pode confirmar a disponibilidade?"
    : (mensagem ?? "Olá! Gostaria de informações sobre o cardápio.");
  const envio = telefone && /^\d{12,13}$/.test(telefone);
  return (
    <dialog
      className="pedido"
      aria-labelledby="titulo"
      ref={ref}
      onClose={fechar}
    >
      <button
        className="fechar"
        aria-label="Fechar"
        onClick={() => ref.current?.close()}
      >
        <Icone nome="fechar" />
      </button>
      {produto && <img src={produto.foto} alt="" />}
      <div className="resumo">
        <h3 id="titulo">{produto?.nome || "Fale com a RC"}</h3>
        {produto && (
          <>
            <p>{produto.descricao}</p>
            <div className="quantidade">
              <div role="group" aria-label="Quantidade">
                <button
                  aria-label="Diminuir"
                  disabled={n === 1}
                  onClick={() => set(n - 1)}
                >
                  <Icone nome="menos" />
                </button>
                <b>{n}</b>
                <button
                  aria-label="Aumentar"
                  disabled={n === 99}
                  onClick={() => set(n + 1)}
                >
                  <Icone nome="mais" />
                </button>
              </div>
              <div>
                Subtotal<output>{subtotal}</output>
              </div>
            </div>
          </>
        )}
        <small>Mensagem para a RC</small>
        <p className="mensagem">{texto}</p>
        {envio ? (
          <a
            className="wa"
            href={
              "https://wa.me/" + telefone + "?text=" + encodeURIComponent(texto)
            }
          >
            Enviar pelo WhatsApp
          </a>
        ) : (
          <p className="aviso">
            Prévia sem envio. WhatsApp ainda não configurado.
          </p>
        )}
        <button className="voltar" onClick={() => ref.current?.close()}>
          Voltar
        </button>
      </div>
    </dialog>
  );
}
