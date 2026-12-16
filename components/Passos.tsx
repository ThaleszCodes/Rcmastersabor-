import { Filtrar } from "../data/catalogo";
import styles from "./Passos.module.css";

const etapas = [
  [
    "Escolha seu favorito",
    "Navegue pelo cardápio e escolha o que deu vontade.",
    "cardapio",
  ],
  [
    "Chame no WhatsApp",
    "Envie seu pedido direto para a nossa equipe.",
    "conversa",
  ],
  [
    "Pronto, agora é só aproveitar",
    "Preparamos tudo fresquinho para você saborear.",
    "lanche",
  ],
];

export default function Passos({ filtrar }: Filtrar) {
  return (
    <section
      tabIndex={-1}
      id="como-pedir"
      className={styles.passos}
      aria-labelledby="titulo-passos"
    >
      <h2 id="titulo-passos">
        Pedir é fácil. <span>Aproveitar é melhor ainda.</span>
      </h2>
      <ol role="list">
        {etapas.map(([titulo, texto, icone], i) => (
          <li key={icone}>
            <div aria-hidden="true" className={styles.arte}>
              <span>0{i + 1}</span>
              <img
                src={`/passos/${icone}.svg`}
                alt=""
                width="100"
                height="100"
              />
            </div>
            <h3>{titulo}</h3>
            <p>{texto}</p>
            {i < 2 && <span className={styles.seta} aria-hidden="true" />}
          </li>
        ))}
      </ol>
      <a className="wa" href="#menu" onClick={() => filtrar(0)}>
        Fazer meu pedido
      </a>
    </section>
  );
}
