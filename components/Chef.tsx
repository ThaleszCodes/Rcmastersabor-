import styles from "./Chef.module.css";

export default function Chef() {
  return (
    <section id="chef" className={styles.chef} aria-labelledby="titulo-chef">
      <div className={styles.composicao}>
        <div className={styles.retrato}>
          <img
            width="1057"
            height="1355"
            src="/chef.webp"
            alt="Chef da RC Master Sabor sorrindo, de touca e uniforme pretos"
            loading="lazy"
          />
        </div>
        <div className={styles.historia}>
          <span aria-hidden="true" className={styles.fundo}>
            SABOR
          </span>
          <p className={styles.rotulo}>A cozinha da RC</p>
          <h2 id="titulo-chef">Por trás de cada sabor</h2>
          <p className={styles.texto}>
            Aqui, cada lanche e cada doce são preparados com carinho, cuidado e
            aquele gostinho especial de comida feita em casa.
          </p>
          <div className={styles.assinatura}>
            <svg aria-hidden="true" viewBox="0 0 72 9" width="84" height="10">
              <path
                d="M2 6Q30 1 70 4"
                stroke="#f6a008"
                strokeWidth="4"
                fill="none"
                strokeLinecap="round"
              />
            </svg>
            Feito com carinho
          </div>
        </div>
      </div>
    </section>
  );
}
