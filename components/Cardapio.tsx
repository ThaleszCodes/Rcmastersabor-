import { Filtrar, Pedir, categorias, produtos, moeda } from "../data/catalogo";
export default function Cardapio({
  categoria,
  filtrar,
  pedir,
}: Filtrar & Pedir & { categoria: number }) {
  return (
    <section id="menu" className="max-w-6xl mx-auto">
      <h2>Cardápio para matar a fome</h2>
      <p>Prévia com produtos e preços ilustrativos</p>
      <div className="flex flex-wrap gap-2 justify-center my-8">
        {categorias.map((c, i) => (
          <button
            key={c}
            aria-pressed={categoria === i}
            onClick={() => filtrar(i)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
        {produtos
          .filter((p) => !categoria || p.categoria === categoria)
          .map((p) => (
            <article
              key={p.nome}
              className="rounded-2xl shadow-lg overflow-hidden flex flex-col"
            >
              <img
                src={p.foto}
                alt=""
                loading="lazy"
                className="w-full aspect-video object-cover"
              />
              <div className="p-5 flex flex-col grow gap-3">
                <h3>{p.nome}</h3>
                <p className="grow">{p.descricao}</p>
                <div className="flex items-center justify-between">
                  <strong>{moeda(p.centavos)}</strong>
                  <button className="wa" onClick={() => pedir(p)}>
                    Pedir
                  </button>
                </div>
              </div>
            </article>
          ))}
      </div>
    </section>
  );
}
