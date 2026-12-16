"use client";
import Marca from "../components/Marca";
import Icone from "../components/Icone";
import { useState } from "react";
import { Produto } from "../data/catalogo";
import Hero from "../components/Hero";
import Categorias from "../components/Categorias";
import Passos from "../components/Passos";
import Destaque from "../components/Destaque";
import Cardapio from "../components/Cardapio";
import Chef from "../components/Chef";
import Duvidas from "../components/Duvidas";
import Pedido from "../components/Pedido";
export default function Page() {
  const [categoria, filtrar] = useState(0);
  const [pedido, abrir] = useState<{
    produto?: Produto;
    mensagem?: string;
  } | null>(null);
  const pedir = (produto?: Produto) => abrir({ produto });
  return (
    <>
      <Hero {...{ filtrar, pedir }} />
      <main>
        <Categorias filtrar={filtrar} />
        <Passos filtrar={filtrar} />
        <Destaque pedir={pedir} />
        <Cardapio {...{ categoria, filtrar, pedir }} />
        <Chef />
        <Duvidas falar={(mensagem) => abrir({ mensagem })} filtrar={filtrar} />
      </main>
      <footer className="flex justify-around py-8">
        <a href="#inicio" aria-label="RC Master Sabor, voltar ao início">
          <Marca compacta />
          <Icone nome="topo" />
        </a>
        <a href="#menu" onClick={() => filtrar(0)}>
          Cardápio <Icone nome="direita" />
        </a>
      </footer>
      {pedido && <Pedido {...pedido} fechar={() => abrir(null)} />}
    </>
  );
}
