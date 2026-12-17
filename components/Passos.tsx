import { useEffect, useRef } from "react";
import { Filtrar } from "../data/catalogo";
import { telefone } from "../data/whatsapp";
import Icone from "./Icone";
import s from "./Passos.module.css";

const etapas = [
  {
    titulo: "Escolha um item",
    texto: (
      <>
        No cardápio, toque em <strong>Pedir</strong> no item que você quer.
      </>
    ),
    icone: "cardapio",
  },
  {
    titulo: "Monte seu carrinho",
    texto: (
      <>
        Escolha as opções e toque em <strong>Adicionar ao carrinho</strong>.
      </>
    ),
    icone: "quantidade",
  },
  telefone
    ? {
        titulo: "Envie pelo WhatsApp",
        texto: (
          <>
            Revise o pedido e toque em <strong>Enviar pelo WhatsApp</strong>.
            Envie a mensagem no aplicativo e aguarde a confirmação da equipe.
          </>
        ),
        icone: "conversa",
      }
    : {
        titulo: "Veja a prévia",
        texto: (
          <>
            Toque em <strong>Revisar pedido</strong> para conferir os itens.{" "}
            <strong>O envio pelo WhatsApp ainda está indisponível.</strong>
          </>
        ),
        icone: "conversa",
      },
];

export default function Passos({ filtrar }: Filtrar) {
  const lista = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const el = lista.current;
    if (!el || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          el.dataset.visivel = "true";
          observer.disconnect();
        }
      },
      { threshold: 0.12 },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <section
      id="como-pedir"
      tabIndex={-1}
      className={s.passos}
      aria-labelledby="titulo-passos"
    >
      <h2 id="titulo-passos">
        Como pedir em <span>3 passos</span>
      </h2>
      <ol ref={lista} role="list">
        {etapas.map(({ titulo, texto, icone }, i) => (
          <li key={icone}>
            <div className={s.arte} aria-hidden="true">
              <span>0{i + 1}</span>
              <img
                src={`/passos/${icone}.svg`}
                alt=""
                width="104"
                height="104"
              />
            </div>
            <div>
              <h3>{titulo}</h3>
              <p>{texto}</p>
            </div>
            {i < etapas.length - 1 && (
              <svg
                aria-hidden="true"
                className={s.seta}
                viewBox="0 0 120 32"
                fill="none"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 25Q57 -8 111 23" strokeDasharray="1 8" />
                <path d="m106 11 8 14-16 2" />
              </svg>
            )}
          </li>
        ))}
      </ol>
      <a className={s.acao + " btn"} href="#menu" onClick={() => filtrar(0)}>
        Ver cardápio <Icone nome="direita" />
      </a>
    </section>
  );
}
