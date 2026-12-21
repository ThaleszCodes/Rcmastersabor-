import Icone from "./Icone";
import { categorias, Filtrar } from "../data/catalogo";
import s from "./Categorias.module.css";

// Contornos no sistema de coordenadas das três fotos originais (820 × 695).
const recortes = {
  burger: {
    foto: "/cat0.webp",
    caminho: `M171 277C164 204 224 153 295 120C365 85 443 86 556 119C647 151 668 208 675 284L625 301Q720 362 650 358L680 411Q688 423 684 431Q705 437 694 455L684 451Q682 489 657 473Q659 493 642 499Q619 583 440 572Q208 594 172 505Q144 520 147 487Q126 467 146 447L161 452Q157 430 180 424L167 385Q116 373 228 299Z
 M710 280Q727 213 783 210Q784 276 710 280 M30 503Q71 459 105 498Q90 545 30 503`,
  },
  salgados: {
    foto: "/cat1.webp",
    caminho: `M123 409L55 248Q56 243 67 241L217 192L208 148Q207 141 224 139L411 102Q419 99 420 111L439 240L461 171Q463 162 472 166L678 218Q689 220 686 230L641 378Q689 371 728 449Q740 469 686 486L636 518Q659 564 559 569Q452 593 370 589Q107 611 118 506Q56 421 93 421Z
 M617 612Q695 588 702 675Q655 669 617 612 M640 162L666 111L693 139Z`,
  },
  doces: {
    foto: "/cat2.webp",
    caminho: `M235 224Q202 65 345 171Q461 0 498 209Q641 112 582 247Q746 313 641 377L618 490Q709 421 727 506L690 563Q724 653 613 669Q553 664 548 577Q396 594 249 578Q313 725 115 618Q35 610 44 548L21 540L63 525L47 505L82 512L69 480L103 497Q100 432 174 422L161 368Q58 292 235 224Z
 M607 159Q607 31 683 51L700 44L699 64L726 70L714 78Q747 155 607 159`,
  },
};
export default function Categorias({ filtrar }: Filtrar) {
  const placas = categorias.filter((c) => c.arte);
  return (
    <section
      tabIndex={-1}
      id="categorias"
      aria-labelledby="titulo-categorias"
      className={s.secao}
    >
      <h2 id="titulo-categorias">
        O que vai <span>pedir hoje?</span>
      </h2>
      {placas.length > 0 && (
        <div
          data-entrada="placas"
          className={s.trilha}
          data-total={placas.length}
        >
          {placas.map(({ nome, id, arte }) => {
            if (!arte) return null;
            const { foto, caminho } = recortes[arte];
            return (
              <a
                key={id}
                href="#menu"
                aria-label={`Ver ${nome} no cardápio`}
                onClick={() => filtrar(id)}
                data-arte={arte}
              >
                <div className={s.foto} aria-hidden="true">
                  <svg viewBox="0 0 820 695" focusable="false">
                    <defs>
                      <clipPath id={`recorte-${id}`}>
                        <path d={caminho} />
                      </clipPath>
                    </defs>
                    <image
                      href={foto}
                      width="820"
                      height="695"
                      clipPath={`url(#recorte-${id})`}
                    />
                  </svg>
                </div>
                <strong>{nome}</strong>
                <span className={s.seta}>
                  <Icone nome="direita" />
                </span>
              </a>
            );
          })}
        </div>
      )}
      <a className="btn btn-secundario" href="#menu" onClick={() => filtrar(0)}>
        Ver cardápio completo <Icone nome="direita" />
      </a>
    </section>
  );
}
