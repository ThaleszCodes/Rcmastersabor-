import Image from "next/image";
import Navegacao from "./Navegacao";
import Icone from "./Icone";
import { Filtrar, Pedir } from "../data/catalogo";
import s from "./Hero.module.css";

export default function Hero({
  filtrar,
  pedir,
  comDestaque,
}: Filtrar & Pedir & { comDestaque: boolean }) {
  return (
    <header id="inicio" tabIndex={-1} className={s.hero}>
      <Navegacao {...{ filtrar, pedir, comDestaque }} />
      <div className={s.capa}>
        <aside className={s.aviso}>
          <b>Site em desenvolvimento</b> Ainda estamos ajustando o visual e os pedidos. Confirme produtos e preços pelo WhatsApp.
        </aside>
        <p>Hambúrgueres, salgados e doces</p>
        <h1>
          Sabor que dá{" "}
          <span>
            vontade de{" "}
            <em>
              repetir.
              <svg
                aria-hidden="true"
                viewBox="0 0 200 14"
                preserveAspectRatio="none"
              >
                <path
                  fill="currentColor"
                  d="M1 12Q66 -5 185 3L199 7 168 6 183 9Q98 5 9 14Z"
                />
              </svg>
            </em>
          </span>
        </h1>
        <Image
          src="/hero.webp"
          width={1536}
          height={1024}
          sizes="(max-width: 600px) 98vw, (max-width: 900px) 76vw, 800px"
          alt="Hambúrguer com bacon, cachorro-quente, pastel, minipizza e sobremesa de morango"
          fetchPriority="high"
          loading="eager"
        />
      </div>
      <div className={s.acoes}>
        <a className="btn" href="#menu" onClick={() => filtrar(0)}>
          Ver cardápio <Icone nome="direita" />
        </a>
        <a href="#como-pedir">
          Como pedir <Icone nome="descer" />
        </a>
      </div>
    </header>
  );
}
