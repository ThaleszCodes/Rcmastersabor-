import { useState, useRef, useEffect } from "react";
import { Produto, moeda } from "../data/catalogo";
export default function Pedido({
  produto,
  fechar,
}: {
  produto?: Produto;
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
    : "Olá! Gostaria de informações sobre o cardápio.";
  return (
    <dialog
      aria-labelledby="titulo"
      ref={ref}
      onClose={fechar}
      className="m-auto p-7 rounded-2xl w-96 max-w-[92%] backdrop:bg-black/60"
    >
      <h3 id="titulo">{produto?.nome || "Fale com a RC"}</h3>
      {produto && (
        <div className="flex items-center justify-between my-5">
          <button
            aria-label="Diminuir"
            disabled={n === 1}
            onClick={() => set(n - 1)}
          >
            −
          </button>
          {n}
          <button
            aria-label="Aumentar"
            disabled={n === 99}
            onClick={() => set(n + 1)}
          >
            +
          </button>
          <output>{subtotal}</output>
        </div>
      )}
      <p className="my-4">{texto}</p>
      {telefone && /^\d{12,13}$/.test(telefone) ? (
        <a
          className="wa"
          href={
            "https://wa.me/" + telefone + "?text=" + encodeURIComponent(texto)
          }
        >
          Enviar pelo WhatsApp
        </a>
      ) : (
        <p>Prévia sem envio. WhatsApp ainda não configurado.</p>
      )}
      <button className="block mt-4" onClick={() => ref.current?.close()}>
        Voltar
      </button>
    </dialog>
  );
}
