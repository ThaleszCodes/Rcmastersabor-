import s from "./Chef.module.css";

export default function Chef() {
  return (
    <section
      tabIndex={-1}
      id="chef"
      className={s.chef}
      aria-labelledby="titulo-chef"
    >
      <div className={s.composicao}>
        <div className={s.retrato}>
          <div className={s.foto}>
            <img
              width="1057"
              height="1355"
              src="/chef.webp"
              alt="Chef da RC Master Sabor sorrindo, de touca e uniforme pretos"
              loading="lazy"
            />
          </div>
          <svg
            className={s.raios}
            aria-hidden="true"
            viewBox="0 0 70 70"
            fill="none"
            stroke="#ed9c0d"
            strokeWidth="6"
            strokeLinecap="round"
          >
            <path d="M9 56l24 1M16 24l24 16M48 7l7 21" />
          </svg>
          <svg
            className={s.selo}
            viewBox="0 0 120 120"
            role="img"
            aria-label="Feito com carinho"
          >
            <circle cx="60" cy="60" r="58" fill="#ffbe38" />
            <circle
              cx="60"
              cy="60"
              r="53"
              stroke="currentColor"
              strokeWidth="1.3"
              fill="none"
            />
            <defs>
              <path id="chef-arco" d="M20 64a40 40 0 1 1 80 0" />
              <path id="chef-base" d="M12 58a48 48 0 0 0 96 0" />
            </defs>
            <text textAnchor="middle" fill="currentColor">
              <textPath href="#chef-arco" startOffset="50%">
                FEITO COM
              </textPath>
              <textPath href="#chef-base" startOffset="50%">
                CARINHO
              </textPath>
            </text>
            <g fill="currentColor">
              <circle cx="17" cy="60" r="2.6" />
              <circle cx="103" cy="60" r="2.6" />
              <path d="M60 84Q29 65 36 48C41 37 55 39 60 51C69 32 90 42 84 58Q80 69 60 84Z" />
            </g>
          </svg>
        </div>
        <div className={s.historia}>
          <p className={s.rotulo}>A cozinha da RC</p>
          <h2 id="titulo-chef">
            Por trás de{" "}
            <span>
              cada sabor
              <svg
                aria-hidden="true"
                viewBox="0 0 300 20"
                preserveAspectRatio="none"
              >
                <path
                  fill="#ffb522"
                  d="M2 14Q105 -4 258 5Q320 10 286 13Q130 8 6 20Z"
                />
              </svg>
            </span>
          </h2>
          <p className={s.texto}>
            Do pão douradinho ao recheio dos doces, a gente cuida de cada
            detalhe pra levar até você aquele gostinho de comida feita em casa.
          </p>
          <p className={s.assinatura}>RC Master Sabor</p>
        </div>
      </div>
      <svg
        className={s.onda}
        aria-hidden="true"
        viewBox="0 0 1400 80"
        preserveAspectRatio="none"
      >
        <path fill="white" d="M0 10Q330 91 730 38T1400 30V80H0Z" />
      </svg>
    </section>
  );
}
