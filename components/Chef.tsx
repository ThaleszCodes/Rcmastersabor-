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
              alt="A chef da RC Master Sabor sorri de óculos, touca e uniforme preto com acabamento branco"
              loading="lazy"
              decoding="async"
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
            <defs>
              <linearGradient id="chef-ouro" x2="0.35" y2="1">
                <stop stopColor="#ffda73" />
                <stop offset="1" stopColor="#ffb42a" />
              </linearGradient>
              <path id="chef-arco" d="M24 61a36 36 0 1 1 72 0" />
              <path id="chef-base" d="M13 59a47 47 0 0 0 94 0" />
            </defs>
            <circle
              cx="60"
              cy="60"
              r="55"
              stroke="#ffc044"
              strokeWidth="9"
              strokeDasharray="1 10.52"
              strokeLinecap="round"
              fill="#ffc044"
            />
            <circle cx="60" cy="60" r="55" fill="url(#chef-ouro)" />
            <g stroke="currentColor" fill="none">
              <circle cx="60" cy="60" r="52" strokeWidth="1.4" />
              <circle
                cx="60"
                cy="60"
                r="30"
                strokeDasharray="1 3.2"
                strokeLinecap="round"
              />
            </g>
            <g textAnchor="middle" fill="currentColor">
              <text>
                <textPath href="#chef-arco" startOffset="50%">
                  FEITO COM
                </textPath>
              </text>
              <text>
                <textPath href="#chef-base" startOffset="50%">
                  CARINHO
                </textPath>
              </text>
              <text className={s.monograma} x="59" y="70">
                RC
              </text>
              <path d="M60 84c-14-9-4-14 0-9 4-5 14 0 0 9M15 60l4-6 4 6-4 6zm82 0 4-6 4 6-4 6z" />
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
            Quem prepara os lanches e salgados da RC também monta as nossas
            taças, camada por camada. Em uma delas, a chef combina o azedinho do
            abacaxi com a doçura do brigadeiro branco.
          </p>
          <p className={s.assinatura}>
            RC Master Sabor
            <svg
              aria-hidden="true"
              viewBox="0 0 42 42"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M17 35C-7 5 13 1 18 18C34 -8 52 8 17 35L12 39" />
            </svg>
          </p>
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
