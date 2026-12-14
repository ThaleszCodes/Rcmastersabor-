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
          onClick={() => pedir()}
          aria-label="Pedir no WhatsApp"
        >
          <span className="hidden md:inline">Pedir no WhatsApp</span>
        </button>
        <button
          className="md:hidden text-2xl"
          aria-label="Menu"
          aria-expanded={open}
          onClick={() => set(!open)}
        >
          {open ? "×" : "☰"}
        </button>
      </nav>
      <p className="mt-12 tracking-wider">Lanches e doces feitos com carinho</p>
      <h1>Sabor que dá vontade de repetir.</h1>
      <img
        src="/hero.webp"
        alt="Lanches e sobremesas RC"
        fetchPriority="high"
      />
      <a href="#menu" onClick={() => filtrar(0)}>
        Ver Cardápio <span className="block text-2xl">⌄</span>
      </a>
    </header>
  );
}
