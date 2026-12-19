import { partes, ficha, type Dados, type Campo } from "../../data/formulario";
import s from "./estilo.module.css";
export default function Resumo({
  d,
  editar,
}: {
  d: Dados;
  editar?: (i: number) => void;
}) {
  function lista(cs: Campo[], valores: Record<string, string>) {
    return (
      <dl>
        {cs.map(([k, q]) => (
          <div key={k}>
            <dt>{q}</dt>
            <dd>{valores[k]?.trim() || "A confirmar"}</dd>
          </div>
        ))}
      </dl>
    );
  }
  return (
    <>
      {partes.map(({ titulo, campos }, i) => (
        <section className={s.resumo} key={titulo}>
          <h2>{titulo}</h2>
          {lista(campos, d.campos)}
          {i === 4 &&
            d.itens.map((item, j) => (
              <div key={j}>
                <h3>Produto {j + 1}</h3>
                {lista(ficha, item)}
              </div>
            ))}
          {editar && (
            <button type="button" onClick={() => editar(i)}>
              Editar esta parte
            </button>
          )}
        </section>
      ))}
    </>
  );
}
