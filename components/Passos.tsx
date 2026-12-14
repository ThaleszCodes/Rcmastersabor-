import { Filtrar } from "../data/catalogo";
export default function Passos({ filtrar }: Filtrar) {
  return (
    <section className="cream">
      <h2>Pedir é fácil. Aproveitar é melhor ainda.</h2>
      <ol className="grid md:grid-cols-3 gap-10 max-w-6xl mx-auto my-12">
        {[
          ["Escolha seu favorito", "Filtre por categoria e toque em Pedir."],
          ["Chame no WhatsApp", "Confira a quantidade e envie a mensagem."],
          ["Agora é só aproveitar", "Combine a entrega ou a retirada."],
        ].map(([titulo, texto], i) => (
          <li key={titulo}>
            <b>0{i + 1}</b>
            <h3>{titulo}</h3>
            {texto}
          </li>
        ))}
      </ol>
      <a className="wa" href="#menu" onClick={() => filtrar(0)}>
        Fazer meu pedido
      </a>
    </section>
  );
}
