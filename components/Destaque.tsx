import Icone from "./Icone";
import { Pedir, Produto, moeda } from "../data/catalogo";
import styles from "./Destaque.module.css";
import Duplo from "./Duplo";

export default function Destaque({
  pedir,
  p,
  anterior,
  imagem,
}: Pedir & { p: Produto; anterior: number | null; imagem: string }) {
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
          d="M0 22 C325 100 560 -38 880 42 V370 C552 308 322 540 0 445Z"
        />
        <path
          fill="url(#luz-desktop)"
          d="M0 42 C325 112 560 -24 880 63 V342 C552 277 322 525 0 420Z"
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
          d="M0 20 C146 91 242 -21 400 39 V585 C272 529 144 671 0 603Z"
        />
        <path
          fill="url(#luz-mobile)"
          d="M0 39 C145 104 240 -9 400 62 V560 C270 500 140 656 0 579Z"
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
        <div data-entrada="oferta" className={styles.info}>
          <span className={styles.selo}>Destaque da semana</span>
          <h2 id="nome-destaque">{p.nome}</h2>
          <p>{p.descricao}</p>
          <strong>
            {anterior && <del>{moeda(anterior)}</del>}
            {moeda(p.centavos)}
          </strong>
          <button className="btn" onClick={() => pedir(p)}>
            <Icone nome="mais" /> Pedir
          </button>
        </div>
        {!imagem && p.id === "duplo" ? (
          <Duplo />
        ) : (
          <img
            data-entrada="prato"
            className={styles.foto}
            src={imagem || p.foto}
            alt={p.nome}
          />
        )}
      </div>
    </section>
  );
}
