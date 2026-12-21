import { useEffect, useRef, useState } from "react";
import { Filtrar, Pedir } from "../data/catalogo";
import Marca from "./Marca";
import Icone from "./Icone";
import s from "./Navegacao.module.css";

const todos = [
  ["inicio", "Início"],
  ["categorias", "Categorias"],
  ["como-pedir", "Como pedir"],
  ["destaque", "Destaque"],
  ["menu", "Cardápio"],
  ["chef", "Sobre"],
  ["contato", "Contato"],
];

export default function Navegacao({
  filtrar,
  pedir,
  comDestaque,
}: Filtrar & Pedir & { comDestaque: boolean }) {
  const links = todos.filter(([id]) => comDestaque || id !== "destaque");
  const [aberto, abrir] = useState(false);
  const [oculto, ocultar] = useState(false);
  const [compacto, compactar] = useState(false);
  const [atual, ativar] = useState("inicio");
  const nav = useRef<HTMLElement>(null);
  const botao = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const secoes = () =>
      links.flatMap(([id]) => {
        const el = document.getElementById(id);
        return el ? [el] : [];
      });
    let quadro = 0;
    let anterior = 0;
    const categorias = document.getElementById("categorias");
    function atualizar() {
      quadro = 0;
      const y = Math.max(0, window.scrollY);
      compactar(y > 48);
      if (y <= 8 || Math.abs(y - anterior) >= 5) {
        const caixa = categorias?.getBoundingClientRect();
        const acimaDoMeio = !caixa || caixa.top + caixa.height / 2 >= 0;
        if (y <= 8) ocultar(false);
        else if (y > anterior) ocultar(true);
        else if (acimaDoMeio) ocultar(false);
        anterior = y;
      }
      const limite = Math.max(96, Math.min(innerHeight * 0.28, 220));
      const fim =
        scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
      const visivel = secoes()
        .filter((el) => el.getBoundingClientRect().top <= limite)
        .pop();
      ativar(fim ? "contato" : (visivel?.id ?? "inicio"));
    }
    function agendar() {
      if (!quadro) quadro = requestAnimationFrame(atualizar);
    }
    const largura = matchMedia("(min-width: 1060px)");
    const fechar = () => abrir(false);
    largura.addEventListener("change", fechar);
    const observer = new ResizeObserver(agendar);
    secoes().forEach((el) => observer.observe(el));
    const principal = document.querySelector("main");
    if (principal) observer.observe(principal);
    window.addEventListener("scroll", agendar, { passive: true });
    window.addEventListener("resize", agendar);
    atualizar();
    return () => {
      cancelAnimationFrame(quadro);
      observer.disconnect();
      largura.removeEventListener("change", fechar);
      window.removeEventListener("scroll", agendar);
      window.removeEventListener("resize", agendar);
    };
  }, [comDestaque]);
  useEffect(() => {
    if (!aberto) return;
    function fora(e: Event) {
      if (!nav.current?.contains(e.target as Node)) abrir(false);
    }
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") {
        abrir(false);
        botao.current?.focus();
      }
    }
    document.addEventListener("pointerdown", fora);
    document.addEventListener("focusin", fora);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("pointerdown", fora);
      document.removeEventListener("focusin", fora);
      document.removeEventListener("keydown", escape);
    };
  }, [aberto]);
  function navegar(id: string) {
    abrir(false);
    if (id === "menu") filtrar(0);
    document.getElementById(id)?.focus({ preventScroll: true });
  }
  const whatsapp = (
    <button
      type="button"
      className={s.whats + " wa"}
      aria-label="Pedir no WhatsApp"
      onClick={() => {
        abrir(false);
        pedir();
      }}
    >
      <span>Pedir no WhatsApp</span>
    </button>
  );
  return (
    <nav
      aria-label="Navegação principal"
      className={s.barra}
      ref={nav}
      data-compacto={compacto}
      data-oculto={oculto && !aberto}
    >
      {aberto && (
        <div
          className={s.fundo}
          aria-hidden="true"
          onClick={() => abrir(false)}
        />
      )}
      <div className={s.interior}>
        <a
          className={s.marca}
          href="#inicio"
          aria-label="RC Master Sabor, início"
          onClick={() => navegar("inicio")}
        >
          <Marca />
        </a>
        <div className={s.atalhos}>
          <a
            className={s.cardapio}
            aria-current={atual === "menu" ? "location" : undefined}
            href="#menu"
            onClick={() => navegar("menu")}
          >
            Cardápio
          </a>
          {whatsapp}
          <button
            className={s.toggle}
            type="button"
            aria-label={aberto ? "Fechar menu" : "Abrir menu"}
            aria-expanded={aberto}
            aria-controls="links-principais"
            ref={botao}
            onClick={() => abrir(!aberto)}
          >
            <Icone nome={aberto ? "fechar" : "menu"} />
          </button>
        </div>
        <div className={s.links} id="links-principais" data-aberto={aberto}>
          {links.map(([id, label]) => (
            <a
              key={id}
              href={"#" + id}
              aria-current={atual === id ? "location" : undefined}
              onClick={() => navegar(id)}
            >
              {label}
              <Icone nome="direita" />
            </a>
          ))}
        </div>
        <div className={s.desktop}>{whatsapp}</div>
      </div>
    </nav>
  );
}
