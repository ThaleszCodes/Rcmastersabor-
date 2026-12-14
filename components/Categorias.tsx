import { categorias, Filtrar } from "../data/catalogo";
export default function Categorias({ filtrar }: Filtrar) {
  return (
    <section className="categorias">
      <h2>
        O que vai <span>pedir hoje?</span>
      </h2>
      <div className="trilha">
        {categorias.slice(1, 4).map((nome, i) => (
          <a key={nome} href="#menu" onClick={() => filtrar(i + 1)}>
            <img alt="" src={"/cat" + i + ".webp"} />
            <strong>{nome}</strong>
            <span aria-hidden>→</span>
          </a>
        ))}
      </div>
      <a className="btn" href="#menu" onClick={() => filtrar(0)}>
        Ver cardápio completo →
      </a>
    </section>
  );
}
