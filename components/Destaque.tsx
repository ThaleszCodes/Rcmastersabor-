import { Pedir, produtos, moeda } from "../data/catalogo";
export default function Destaque({ pedir }: Pedir) {
  const p = produtos[0];
  return (
    <section className="especial">
      <div>
        <mark>Destaque da semana</mark>
        <h2>{p.nome}</h2>
        <p>{p.descricao}</p>
        <h3>{moeda(p.centavos)}</h3>
        <button className="wa" onClick={() => pedir(p)}>
          Pedir no WhatsApp
        </button>
      </div>
      <img src="/cat0.webp" alt={p.nome} />
    </section>
  );
}
