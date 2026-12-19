import { telefone } from "../data/whatsapp";
import Icone from "./Icone";
import { useState } from "react";
import type { Filtrar } from "../data/catalogo";
import s from "./Duvidas.module.css";

const perguntas = [
  [
    "Como faço meu pedido?",
    telefone
      ? "Toque em “Pedir”, escolha as opções e adicione os itens ao carrinho. Escolha entrega ou retirada e o pagamento. Prepare a mensagem e envie pelo WhatsApp. O pedido só vale após a confirmação da equipe."
      : "Toque em “Pedir”, personalize os itens e adicione ao carrinho. Revise o pedido, escolha entrega ou retirada e copie a mensagem. O WhatsApp ainda está indisponível.",
    "Quero fazer um pedido. Podem me ajudar?",
  ],
  [
    "Posso receber ou retirar?",
    "Informe seu bairro para consultar o prazo e a taxa de entrega. Se preferir buscar, combine o endereço e o horário de retirada com a equipe.",
    "Quais são as opções de entrega e retirada para hoje?",
  ],
  [
    "Como faço uma encomenda?",
    "Diga o que gostaria de encomendar, a quantidade e a data. A equipe confere a disponibilidade e combina os detalhes com você.",
    "Gostaria de consultar a disponibilidade para uma encomenda.",
  ],
  [
    "Como posso pagar?",
    "Antes de fechar o pedido, diga como prefere pagar. A equipe confirma as opções disponíveis e o total com a entrega, se houver.",
    "Quais formas de pagamento vocês aceitam?",
  ],
  [
    "Qual é o horário de atendimento?",
    "Informe o dia e a hora em que gostaria de receber ou retirar o pedido. A equipe confirma se consegue atender nesse horário.",
    "Qual é o horário de atendimento de hoje?",
  ],
  [
    "Posso mudar os ingredientes?",
    "Inclua o nome do item e a alteração desejada na mensagem. Aguarde a confirmação da equipe sobre a troca e uma possível diferença no preço.",
    "Queria alterar um ingrediente do meu pedido. É possível?",
  ],
];

export default function Duvidas({
  falar,
  filtrar,
}: Filtrar & { falar: (mensagem: string) => void }) {
  const [aberta, selecionar] = useState<number | null>(null);
  const assunto =
    aberta === null
      ? "Tenho uma dúvida sobre o cardápio."
      : perguntas[aberta][2];
  return (
    <section
      tabIndex={-1}
      id="contato"
      className={s.faq}
      aria-labelledby="titulo-faq"
    >
      <div className={s.conteudo} id="faq">
        <div className={s.chamada}>
          <p className={s.rotulo}>Dúvidas frequentes</p>
          <h2 id="titulo-faq">
            <span className={s.intro}>
              Antes de pedir,
              <br />
              tire suas{" "}
            </span>
            <span className={s.curto}>Dúvidas frequentes</span>
            <span className={s.intro}>
              dúvidas.
              <svg
                viewBox="0 0 180 14"
                preserveAspectRatio="none"
                aria-hidden="true"
              >
                <path
                  fill="#ffb321"
                  d="M2 9Q64 -2 147 4Q186 7 176 10Q85 7 3 14Z"
                />
              </svg>
            </span>
          </h2>
          <p className={s.apoio}>
            Não encontrou a resposta? Chama a gente no WhatsApp.
          </p>
        </div>
        <div className={s.lista}>
          {perguntas.map(([pergunta, resposta], i) => {
            const ativa = aberta === i;
            return (
              <div className={s.item} key={pergunta}>
                <h3>
                  <button
                    type="button"
                    id={"pergunta-" + i}
                    aria-expanded={ativa}
                    aria-controls={"resposta-" + i}
                    onClick={() => selecionar(ativa ? null : i)}
                  >
                    <span className={s.numero} aria-hidden="true">
                      0{i + 1}
                    </span>
                    {pergunta}
                    <span className={s.icone} aria-hidden="true" />
                  </button>
                </h3>
                <div
                  id={"resposta-" + i}
                  hidden={!ativa}
                  className={s.resposta}
                >
                  <p>{resposta}</p>
                  {i === 0 && (
                    <a href="#menu" onClick={() => filtrar(0)}>
                      Ver cardápio <Icone nome="direita" />
                    </a>
                  )}
                </div>
              </div>
            );
          })}
          <button className={s.whats} onClick={() => falar("Olá! " + assunto)}>
            <span className={s.marca} aria-hidden="true" />
            Falar no WhatsApp
            <Icone nome="externo" />
          </button>
        </div>
      </div>
    </section>
  );
}
