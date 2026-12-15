import { categorias, Filtrar } from "../data/catalogo";
export default function Categorias({ filtrar }: Filtrar) {
  return (
    <section id="categorias" className="categorias">
      <h2>
        O que vai <span>pedir hoje?</span>
      </h2>
      <div className="trilha">
        {categorias.slice(1, 4).map((nome, i) => (
          <a key={nome} href="#menu" onClick={() => filtrar(i + 1)}>
            <img width="820" height="695" alt="" src={"/cat" + i + ".webp"} />
            <strong>{nome}</strong>
            <span aria-hidden>
              <svg
                width="100%"
                height="100%"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 12h14m-6-6 6 6-6 6" />
              </svg>
            </span>
          </a>
        ))}
      </div>
      <a className="btn" href="#menu" onClick={() => filtrar(0)}>
        Ver cardápio completo →
      </a>
    </section>
  );
}
