import styles from "./Destaque.module.css";

// Recortes no sistema de coordenadas da foto, independentes das ondas do fundo.
const camadas = {
  sanduiche:
    "M146 239 C119 122 307 21 451 35 C570 30 734 95 719 238 L720 253 Q705 260 672 266 Q677 284 696 276 Q727 269 741 301 L756 313 769 312 777 321 786 321 Q785 337 764 338 L768 351 Q745 354 711 326 L718 345 711 384 695 394 Q727 407 722 442 L718 451 728 459 741 441 749 455 756 456 765 480 754 482 752 501 763 498 756 522 741 531 724 512 C718 598 678 622 548 635 Q438 648 307 633 Q193 625 166 584 Q144 552 144 514 L128 517 121 533 103 528 102 516 96 506 104 484 97 479 107 465 119 450 130 465 138 458 150 471 141 442 Q131 414 167 393 L151 384 145 346 151 332 Q132 337 125 355 L96 365 92 346 81 340 83 326 115 314 Q133 266 165 275 L181 278 191 265 Q134 251 146 239Z",
  folha:
    "M713 120 L721 107 Q693 48 786 32 Q799 121 726 111 L716 123Z M33 452 Q38 399 85 412 L97 408 98 412 89 419 Q91 460 33 452Z",
  bacon:
    "M19 147 L45 130 55 116 81 147 96 146 126 174 104 189 99 212 Q75 206 67 189 L37 179Z M124 113 L134 111 139 130 128 129Z M744 204 L764 196 779 181 792 177 807 150 845 178 830 208 809 213 792 234 765 241Z M754 161 L759 150 766 155Z",
  mesa: "M41 628 L80 625 Q114 570 148 621 Q166 615 182 640 L177 643 152 635 Q109 693 41 634Z M23 596 L44 586 66 596 56 604 24 605Z M171 665 L201 658 197 675Z M674 634 L677 630 694 636 Q717 604 759 612 L810 607 Q787 679 711 662 L692 642Z M764 570 L769 561 785 561 790 571Z",
};
export default function Duplo() {
  return (
    <svg viewBox="0 0 880 700" className={styles.produto} aria-hidden="true">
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
        <ellipse cx="436" cy="628" rx="330" ry="49" />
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
