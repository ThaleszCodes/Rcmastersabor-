const formas = {
  coracao: "M12 21 3.7 13C-2 6.5 6.5 0 12 6.5 17.5 0 26 6.5 20.3 13Z",
  grade: "M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",
  lista: "M3 5h3m4 0h11M3 12h3m4 0h11M3 19h3m4 0h11",
  cesta: "M3 9h18l-2 11H5L3 9ZM7 9l4-6m6 6-4-6M9 13v3m6-3v3",
  remover: "M3 6h18M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7m4-7v7",
  busca: "M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0Zm-2 5 6 6",
  ampliar: "M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5",
  menu: "M3 5h18M3 12h18M3 19h18",
  fechar: "M5 5l14 14M5 19L19 5",
  mais: "M5 12h14M12 5v14",
  menos: "M5 12h14",
  direita: "M4 12h16m-7-7 7 7-7 7",
  topo: "M12 20V4m-7 7 7-7 7 7",
  externo: "M5 19L19 5M6 5H19V18",
  descer: "m6 6 6 5 6-5m-12 7 6 5 6-5",
};
export default function Icone({ nome }: { nome: keyof typeof formas }) {
  return (
    <svg
      className="icone-rc"
      aria-hidden="true"
      width="21"
      height="21"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    >
      <path d={formas[nome]} />
    </svg>
  );
}
