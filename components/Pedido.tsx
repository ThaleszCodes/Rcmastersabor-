import { Copia } from "./Finalizacao";
import { telefone, linkWhatsApp } from "../data/whatsapp";
import { criarItem, type Item } from "../data/carrinho";
import Opcoes from "./Opcoes";
import { calcular, type Escolhas } from "../data/menu";
import Icone from "./Icone";
import { useState, useRef, useEffect } from "react";
import { Produto, moeda } from "../data/catalogo";
export default function Pedido({
  produto,
  mensagem,
  fechar,
  inicial,
  salvar,
}: {
  produto?: Produto;
  mensagem?: string;
  fechar: () => void;
  inicial?: Item;
  salvar: (item: Item) => void;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    ref.current?.showModal();
  }, []);
  const [n, set] = useState(inicial?.n ?? 1);
  const [e, alterar] = useState<Escolhas>(
    inicial?.e ?? {
      tamanho: 0,
      sabor: 0,
      extras: [],
      sem: [],
      obs: "",
    },
  );
  const zoom = useRef<HTMLDialogElement>(null);
  const pedido = produto && calcular(produto, e, n);
  const subtotal = moeda(pedido?.total ?? 0);
  const texto = mensagem ?? "Olá! Gostaria de informações sobre o cardápio.";
  return (
    <dialog
      className="pedido"
      aria-labelledby="titulo"
      ref={ref}
      onClose={(event) => {
        if (event.target === ref.current) fechar();
      }}
    >
      <div className="fixo">
        <button
          className="fechar"
          aria-label="Fechar"
          onClick={() => ref.current?.close()}
        >
          <Icone nome="fechar" />
        </button>
      </div>
      {produto && (
        <>
          <button
            className="ampliar"
            aria-label={"Ampliar foto de " + produto.nome}
            onClick={() => zoom.current.showModal()}
          >
            <img src={produto.foto} alt="" />
            <span>
              <Icone nome="ampliar" />
              Ampliar
            </span>
          </button>
          <dialog
            className="lupa"
            ref={zoom}
            aria-label={"Foto de " + produto.nome}
            onClick={() => zoom.current.close()}
          >
            <img src={produto.foto} alt={produto.nome} />
            <button className="fechar" aria-label="Fechar foto">
              <Icone nome="fechar" />
            </button>
          </dialog>
        </>
      )}
      <div className="resumo">
        <h3 id="titulo">{produto?.nome || "Fale com a RC"}</h3>
        {produto && (
          <>
            <p>{produto.descricao}</p>
            <p className="alergenicos">
              {produto.alergenicos?.length
                ? "Alérgenos informados: " + produto.alergenicos.join(", ")
                : "Alergênicos ainda não confirmados. Consulte a equipe antes de pedir."}
            </p>
            <p className="previa">
              Prévia com foto, opções e preços ilustrativos.
            </p>
            {pedido && <Opcoes p={produto} e={e} alterar={alterar} />}
            {pedido && (
              <div className="quantidade">
                <div role="group" aria-label="Quantidade">
                  <button
                    aria-label="Diminuir"
                    disabled={n === 1}
                    onClick={() => set(n - 1)}
                  >
                    <Icone nome="menos" />
                  </button>
                  <b>{n}</b>
                  <button
                    aria-label="Aumentar"
                    disabled={n === 99}
                    onClick={() => set(n + 1)}
                  >
                    <Icone nome="mais" />
                  </button>
                </div>
                <div>
                  Subtotal<output aria-live="polite">{subtotal}</output>
                </div>
              </div>
            )}
          </>
        )}
        {produto && pedido ? (
          <button
            className="btn adicionar"
            onClick={() => salvar(criarItem(produto, n, e))}
          >
            {inicial ? "Salvar alterações" : "Adicionar ao carrinho"}{" "}
            <Icone nome="cesta" />
          </button>
        ) : produto ? (
          <p role="alert">Produto esgotado.</p>
        ) : (
          <>
            {" "}
            <small>Mensagem para a RC</small>
            <p className="mensagem">{texto}</p>
            {telefone ? (
              <a
                className="wa"
                href={linkWhatsApp(telefone, texto)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Abrir WhatsApp
              </a>
            ) : (
              <p className="aviso">
                O número da loja ainda não está configurado.
              </p>
            )}
            <Copia texto={texto} rotulo="Copiar mensagem" />
          </>
        )}{" "}
        <button className="voltar" onClick={() => ref.current?.close()}>
          {inicial ? "Cancelar edição" : "Voltar"}
        </button>
      </div>
    </dialog>
  );
}
