import { Pedir } from "../data/catalogo";
export default function Duvidas({ pedir }: Pedir) {
  return (
    <section id="contato" className="max-w-4xl mx-auto">
      <h2>Antes de pedir, tire suas dúvidas.</h2>
      <div className="my-8 text-left">
        {[
          [
            "Como faço meu pedido?",
            "Toque em Pedir, ajuste a quantidade e confira o subtotal. Envie a mensagem pelo WhatsApp e aguarde a confirmação da equipe.",
          ],
          [
            "Vocês trabalham com encomendas?",
            "Informe a data e a quantidade pelo WhatsApp para consultar a disponibilidade.",
          ],
          [
            "Quais formas de pagamento aceitam?",
            "Confirme as opções com a equipe antes de fechar o pedido.",
          ],
          [
            "Qual é o horário de atendimento?",
            "Consulte a equipe para saber o horário do dia.",
          ],
          [
            "Posso falar com vocês pelo WhatsApp?",
            "Use o botão Fale com a gente para iniciar a conversa.",
          ],
        ].map(([q, a]) => (
          <details className="border-b border-red-100 py-4" key={q}>
            <summary className="font-bold cursor-pointer">{q}</summary>
            {a}
          </details>
        ))}
      </div>
      <button className="wa" onClick={() => pedir()}>
        Fale com a gente
      </button>
    </section>
  );
}
