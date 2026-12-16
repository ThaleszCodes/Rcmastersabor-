import Navegacao from "./Navegacao";
import Icone from "./Icone";

import { Filtrar, Pedir } from "../data/catalogo";
export default function Hero({ filtrar, pedir }: Filtrar & Pedir) {
  return (
    <header id="inicio" tabIndex={-1}>
      <Navegacao {...{ filtrar, pedir }} />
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
        Ver Cardápio <Icone nome="descer" />
      </a>
    </header>
  );
}
