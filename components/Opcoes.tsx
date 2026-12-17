import { Produto, moeda } from "../data/catalogo";
import { marcar, type Escolhas } from "../data/menu";
import s from "./Opcoes.module.css";
export default function Opcoes({
  p,
  e,
  alterar,
}: {
  p: Produto;
  e: Escolhas;
  alterar: (v: Escolhas) => void;
}) {
  const valor = (n: number) => (n > 0 ? " + " + moeda(n) : "");
  return (
    <div className={s.opcoes}>
      {(["tamanho", "sabor"] as const).map((k) => {
        const lista = k === "tamanho" ? p.tamanhos : p.sabores;
        return lista?.length ? (
          <label key={k}>
            {k === "tamanho"
              ? "Tamanho"
              : p.id === "combo"
                ? "Sabor do refrigerante"
                : "Sabor"}
            <select
              value={e[k]}
              onChange={(event) =>
                alterar({ ...e, [k]: Number(event.target.value) })
              }
            >
              {lista.map((op, i) => (
                <option key={op.nome} value={i}>
                  {op.nome}
                  {valor(op.adicional)}
                </option>
              ))}
            </select>
          </label>
        ) : null;
      })}
      {(["extras", "sem"] as const).map((k) => {
        const lista =
          k === "extras"
            ? p.extras
            : p.removiveis?.map((nome) => ({ nome, adicional: 0 }));
        return lista?.length ? (
          <fieldset key={k}>
            <legend>
              {k === "extras"
                ? "Adicionar complementos"
                : "Retirar ingredientes"}
            </legend>
            {lista.map(({ nome, adicional }) => (
              <label key={nome}>
                <input
                  type="checkbox"
                  checked={e[k].includes(nome)}
                  onChange={(ev) =>
                    alterar(marcar(e, k, nome, ev.target.checked))
                  }
                />
                {k === "sem" ? "Sem " + nome.toLowerCase() : nome}
                {adicional > 0 && <span>{valor(adicional)}</span>}
              </label>
            ))}
          </fieldset>
        ) : null;
      })}
      <label>
        Observações
        <textarea
          rows={2}
          maxLength={240}
          placeholder="Alguma preferência? (opcional)"
          value={e.obs}
          onChange={(ev) => alterar({ ...e, obs: ev.target.value })}
        />
      </label>
    </div>
  );
}
