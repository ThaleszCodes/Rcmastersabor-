"use client";
import { useEntradas } from "./movimento";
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
import Carrinho from "../components/Carrinho";
import { duracao, recuperar, incluir, type Item } from "../data/carrinho";
import Pedido from "../components/Pedido";
export default function Loja({
  dados,
  frete,
}: {
  frete: number | null;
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
  useEntradas(visita, destaque?.id);
  function filtrar(id: number) {
    selecionar(id);
    reiniciar((n) => n + 1);
  }
  const [itens, definir] = useState<Item[]>([]);
  const [cesta, mostrar] = useState(false);
  const [adicao, registrarAdicao] = useState(0);
  const [falha, avisar] = useState(false);
  const chave = "rc-carrinho-v1";
  useEffect(() => {
    try {
      const salvo = localStorage.getItem(chave);
      const linhas = recuperar(salvo, Date.now());
      definir(linhas);
      if (salvo && !linhas.length) localStorage.removeItem(chave);
    } catch {
      avisar(true);
    }
  }, []);
  function guardar(novos: Item[]) {
    definir(novos);
    try {
      if (novos.length)
        localStorage.setItem(
          chave,
          JSON.stringify({ itens: novos, ate: Date.now() + duracao }),
        );
      else localStorage.removeItem(chave);
      avisar(false);
    } catch {
      avisar(true);
    }
  }
  const [pedido, abrir] = useState<{
    produto?: Produto;
    mensagem?: string;
    indice?: number;
    inicial?: Item;
    doMenu?: boolean;
  } | null>(null);
  const pedir = (produto?: Produto) => {
    if (!produto || (produto.disponivel && !produto.esgotado))
      abrir({ produto });
  };
  return (
    <>
      <div className="abertura-rc" aria-hidden="true">
        <Marca />
      </div>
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
          itens={itens}
          {...{
            categoria,
            filtrar: selecionar,
            pedir: (produto?: Produto) => {
              if (produto?.disponivel && !produto.esgotado)
                abrir({ produto, doMenu: true });
            },
            produtos,
            destaque,
            anterior,
          }}
        />
        <Chef />
        <Duvidas falar={(mensagem) => abrir({ mensagem })} filtrar={filtrar} />
      </main>
      <footer className="rodape-rc">
        <div>
          <a href="#inicio" aria-label="RC Master Sabor, voltar ao início">
            <Marca />
          </a>
          <nav aria-label="Rodapé">
            <a href="#menu" onClick={() => filtrar(0)}>
              Cardápio
            </a>
            <a href="#como-pedir">Como pedir</a>
            <a href="#chef">Nossa cozinha</a>
            <a href="#contato">Dúvidas</a>
          </nav>
          <a className="voltar-rc" href="#inicio">
            Voltar ao topo <Icone nome="topo" />
          </a>
        </div>
      </footer>
      <Carrinho
        adicao={adicao}
        frete={frete}
        itens={itens}
        lista={produtos}
        guardar={guardar}
        aberto={cesta}
        mostrar={mostrar}
        falha={falha}
        editar={(indice, produto, resetar) => {
          mostrar(false);
          abrir({
            produto,
            indice,
            inicial: resetar
              ? {
                  ...itens[indice],
                  e: {
                    tamanho: 0,
                    sabor: 0,
                    sem: [],
                    extras: [],
                    obs: itens[indice].e.obs,
                  },
                }
              : itens[indice],
          });
        }}
      />
      {pedido && (
        <Pedido
          {...pedido}
          produto={produtos.find((p) => p.id === pedido.produto?.id)}
          salvar={(item) => {
            guardar(incluir(itens, item, pedido.indice));
            abrir(null);
            if (pedido.doMenu) registrarAdicao((n) => n + 1);
            else mostrar(true);
          }}
          fechar={() => {
            if (pedido.indice !== undefined) mostrar(true);
            abrir(null);
          }}
        />
      )}
    </>
  );
}
