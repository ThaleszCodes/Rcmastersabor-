"use client";
import Marca from "../components/Marca";
import Icone from "../components/Icone";
import { useEffect, useState } from "react";
import { aplicar, type Oferta } from "../data/oferta";
import { Produto, produtos as catalogo } from "../data/catalogo";
import Hero from "../components/Hero";
import Categorias from "../components/Categorias";
import Passos from "../components/Passos";
import Destaque from "../components/Destaque";
import Cardapio from "../components/Cardapio";
import Chef from "../components/Chef";
import Duvidas from "../components/Duvidas";
import Pedido from "../components/Pedido";
export default function Loja({
  dados,
}: {
  dados: { oferta: Oferta; agora: number };
}) {
  const [{ oferta, agora }, atualizar] = useState(dados);
  const { produtos, destaque, anterior } = aplicar(oferta, catalogo, agora);
  useEffect(() => {
    const base = performance.now();
    const hora = () => agora + performance.now() - base;
    let ocupado = false;
    const controle = new AbortController();
    async function sincronizar() {
      if (ocupado || document.hidden) return;
      ocupado = true;
      try {
        const r = await fetch("/api/destaque", {
          cache: "no-store",
          signal: controle.signal,
        });
        if (r.ok) atualizar(await r.json());
      } catch {
      } finally {
        ocupado = false;
      }
    }
    const limite = [oferta.inicio, oferta.fim]
      .filter((t) => t > agora)
      .sort((a, b) => a - b)[0];
    const timer =
      limite &&
      setTimeout(
        () => {
          atualizar({ oferta, agora: Math.floor(hora()) });
        },
        Math.min(2147483647, limite - agora + 10),
      );
    if (!oferta.ativa && oferta.inicio && oferta.inicio <= agora) sincronizar();
    const intervalo = setInterval(sincronizar, 60000);
    document.addEventListener("visibilitychange", sincronizar);
    return () => {
      controle.abort();
      clearTimeout(timer);
      clearInterval(intervalo);
      document.removeEventListener("visibilitychange", sincronizar);
    };
  }, [agora, oferta]);
  const [categoria, selecionar] = useState(0);
  const [visita, reiniciar] = useState(0);
  function filtrar(id: number) {
    selecionar(id);
    reiniciar((n) => n + 1);
  }
  const [pedido, abrir] = useState<{
    produto?: Produto;
    mensagem?: string;
  } | null>(null);
  const pedir = (produto?: Produto) => {
    if (!produto || (produto.disponivel && !produto.esgotado))
      abrir({ produto });
  };
  return (
    <>
      <Hero comDestaque={!!destaque} {...{ filtrar, pedir }} />
      <main>
        <Categorias filtrar={filtrar} />
        <Passos filtrar={filtrar} />
        {destaque && (
          <Destaque
            pedir={pedir}
            p={destaque}
            anterior={anterior}
            imagem={oferta.imagem}
          />
        )}
        <Cardapio
          key={visita}
          {...{
            categoria,
            filtrar: selecionar,
            pedir,
            produtos,
            destaque,
            anterior,
          }}
        />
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
      {pedido && (
        <Pedido
          {...pedido}
          produto={produtos.find((p) => p.id === pedido.produto?.id)}
          fechar={() => abrir(null)}
        />
      )}
    </>
  );
}
