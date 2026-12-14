import { useState } from "react";
import { Filtrar, Pedir } from "../data/catalogo";
export default function Hero({ filtrar, pedir }: Filtrar & Pedir) {
  const [open, set] = useState(false);
  return (
    <header
      id="inicio"
      onKeyDown={(e) => {
        if (e.key === "Escape") set(false);
      }}
    >
      <nav className="flex items-center justify-between relative mx-auto">
        <a className="brand" href="#inicio">
          RC Master Sabor
        </a>
        <div data-open={open} onClick={() => set(false)}>
          <a href="#inicio">Início</a>
          <a href="#menu" onClick={() => filtrar(0)}>
            Cardápio
          </a>
          <a href="#chef">Sobre</a>
          <a href="#contato">Contato</a>
        </div>
        <button
          className="wa"
          onClick={() => {
            set(false);
            pedir();
          }}
          aria-label="Pedir no WhatsApp"
        >
          <span className="hidden md:inline">Pedir no WhatsApp</span>
        </button>
        <button
          className="md:hidden nav-toggle"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          <svg
            aria-hidden="true"
            width="23"
            height="23"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          >
            <path
              d={open ? "M5 5L19 19M5 19L19 5" : "M3 5H21M3 12H21M3 19H21"}
            />
          </svg>
        </button>
      </nav>
      <p className="mt-12 tracking-wider">Lanches e doces feitos com carinho</p>
      <h1>Sabor que dá vontade de repetir.</h1>
      <img
        src="/hero.webp"
        width="1536"
        height="1024"
        alt="Lanches e sobremesas RC"
        fetchPriority="high"
      />
      <a href="#menu" onClick={() => filtrar(0)}>
        Ver Cardápio{" "}
        <svg
          aria-hidden="true"
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 6 6 5 6-5m-12 7 6 5 6-5" />
        </svg>
      </a>
    </header>
  );
}
