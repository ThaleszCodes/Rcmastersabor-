import styles from "./Destaque.module.css";

// Recortes no sistema de coordenadas da foto, independentes das ondas do fundo.
const camadas = {
  sanduiche:
    "M147 238 C118 118 292 27 443 36 C588 31 735 114 718 237 Q725 256 702 257 L673 265 Q678 284 696 278 Q724 271 741 306 L757 315 767 313 775 321 784 323 Q785 337 762 336 L767 349 Q747 351 708 324 Q722 343 712 365 Q718 385 696 393 Q726 410 721 440 L719 448 728 459 736 452 740 442 750 456 756 457 Q769 479 760 481 Q749 475 753 501 L761 498 Q765 522 741 529 Q735 514 723 511 C716 598 672 618 546 632 Q430 647 306 631 Q188 617 167 581 Q145 553 145 513 L137 513 126 520 122 531 104 527 105 520 98 508 105 484 99 479 107 466 120 452 131 466 136 460 150 473 141 441 Q132 414 168 393 Q145 386 152 366 Q141 346 155 331 Q129 338 125 353 Q110 362 94 363 L96 345 82 339 84 327 101 318 Q119 320 124 297 Q142 266 179 280 L192 264 Q136 252 147 238Z",
  folha: "M715 119L723 107Q698 49 785 34Q801 111 726 110L717 121Z",
  erva: "M35 451Q39 400 85 413L95 410 87 419Q90 457 35 451Z",
  bacon:
    "M20 148 Q22 142 40 138L44 132 56 119 79 148Q98 141 110 163L124 174 103 189 99 210Q78 205 67 189 Q32 185 27 161Z M125 114L133 112 137 128 129 127Z",
  lasca:
    "M746 205L763 197Q771 179 793 177L808 152 814 154 821 165 845 179 Q838 210 805 213Q793 238 766 239L761 224Z M755 159L759 152 764 155Z",
  mesa: "M41 631 Q44 626 80 626Q112 575 148 622 Q166 616 180 639 Q178 646 153 632 Q141 631 126 656 Q103 674 74 658L73 652Q52 650 41 631Z M24 597L42 588 63 597 56 603 25 604Z M174 665L199 660 196 673Z M676 633L678 631 694 638 Q718 604 759 613L808 609 Q786 679 712 660L692 641Z M766 569L771 563 782 563 788 570Z",
};
export default function Duplo() {
  return (
    <svg
      viewBox="0 0 880 700"
      data-entrada="prato"
      className={styles.produto}
      aria-hidden="true"
    >
      <defs>
        <image
          id="foto-duplo"
          href="/destaque/duplo.webp"
          width="880"
          height="700"
          preserveAspectRatio="none"
        />
        <radialGradient id="sombra-duplo">
          <stop stopColor="#481c05" stopOpacity=".48" />
          <stop offset="1" stopColor="#572006" stopOpacity="0" />
        </radialGradient>
        {Object.entries(camadas).map(([nome, d]) => (
          <clipPath key={nome} id={"recorte-" + nome}>
            <path d={d} />
          </clipPath>
        ))}
      </defs>
      <g fill="url(#sombra-duplo)">
        <ellipse cx="436" cy="621" rx="353" ry="65" />
        <ellipse cx="433" cy="636" rx="244" ry="15" />
        <ellipse cx="751" cy="660" rx="86" ry="16" />
        <ellipse cx="110" cy="656" rx="88" ry="14" />
      </g>
      {Object.keys(camadas).map((nome) => (
        <g key={nome} className={styles[nome]}>
          <use href="#foto-duplo" clipPath={"url(#recorte-" + nome + ")"} />
        </g>
      ))}
    </svg>
  );
}
