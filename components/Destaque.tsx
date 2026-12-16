import { Pedir, produtos, moeda } from "../data/catalogo";
import styles from "./Destaque.module.css";
import Duplo from "./Duplo";

export default function Destaque({ pedir }: Pedir) {
  const p = produtos[0];
  return (
    <section
      tabIndex={-1}
      id="destaque"
      className={styles.destaque}
      aria-labelledby="nome-destaque"
    >
      <svg
        aria-hidden="true"
        viewBox="0 0 880 495"
        preserveAspectRatio="none"
        className={styles.desktop}
      >
        <path
          fill="#c4112c"
          d="M0 34 C355 103 510 -19 880 46 V381 C560 222 399 575 0 425Z"
        />
        <path
          fill="url(#luz-desktop)"
          d="M0 57 C354 111 523 -16 880 73 V338 C551 196 360 598 0 388Z"
        />
        <defs>
          <radialGradient id="luz-desktop" cx="69%" cy="45%" r="72%">
            <stop stopColor="#ec163a" />
            <stop offset=".64" stopColor="#a40713" />
            <stop offset="1" stopColor="#880000" />
          </radialGradient>
        </defs>
      </svg>
      <svg
        aria-hidden="true"
        viewBox="0 0 400 710"
        preserveAspectRatio="none"
        className={styles.mobile}
      >
        <path
          fill="#bf1029"
          d="M0 35 C147 94 235 -13 400 43 V576 C283 494 175 659 0 600Z"
        />
        <path
          fill="url(#luz-mobile)"
          d="M0 55 C156 103 239 -19 400 66 V550 C280 482 136 656 0 577Z"
        />
        <defs>
          <radialGradient id="luz-mobile" cx="49%" cy="72%" r="74%">
            <stop stopColor="#ed173b" />
            <stop offset=".68" stopColor="#990008" />
            <stop offset="1" stopColor="#870000" />
          </radialGradient>
        </defs>
      </svg>
      <div className={styles.frame}>
        <div className={styles.info}>
          <span className={styles.selo}>Destaque da semana</span>
          <h2 id="nome-destaque">{p.nome}</h2>
          <p>{p.descricao}</p>
          <strong>{moeda(p.centavos)}</strong>
          <button className="wa" onClick={() => pedir(p)}>
            Pedir no WhatsApp
          </button>
        </div>
        <Duplo />
      </div>
    </section>
  );
}
