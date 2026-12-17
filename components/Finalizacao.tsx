import { useRef, useState } from "react";
import { telefone, linkWhatsApp } from "../data/whatsapp";
import { dinheiro, type Finalizacao } from "../data/finalizacao";
import { moeda } from "../data/catalogo";
import s from "./Finalizacao.module.css";

export function Preferencias({
  f,
  alterar,
  total,
  frete,
  ocupado,
}: {
  f: Finalizacao;
  alterar: (f: Finalizacao) => void;
  total: number;
  frete: number | null;
  ocupado: boolean;
}) {
  const nota = dinheiro(f.nota);
  return (
    <fieldset className={s.form} disabled={ocupado}>
      <legend>Como quer receber?</legend>
      <div className={s.modos}>
        {(["Entrega", "Retirada"] as const).map((m) => (
          <label key={m}>
            <input
              type="radio"
              name="receber"
              checked={f.modo === m}
              onChange={() => alterar({ ...f, modo: m })}
            />
            {m}
          </label>
        ))}
      </div>
      {f.modo === "Entrega" && (
        <label>
          Endereço de entrega
          <textarea
            autoComplete="street-address"
            maxLength={240}
            rows={2}
            placeholder="Rua, número, bairro e complemento"
            value={f.endereco}
            onChange={(e) => alterar({ ...f, endereco: e.target.value })}
          />
        </label>
      )}
      {f.modo === "Retirada" && (
        <p>Combine o horário e o local de retirada com a equipe.</p>
      )}
      <label>
        Forma de pagamento
        <select
          value={f.pagamento}
          onChange={(e) =>
            alterar({ ...f, pagamento: e.target.value, troco: false, nota: "" })
          }
        >
          {[
            "A combinar",
            "Pix",
            "Cartão de crédito",
            "Cartão de débito",
            "Dinheiro",
          ].map((p) => (
            <option key={p}>{p}</option>
          ))}
        </select>
      </label>
      <p>A loja confirma a forma de pagamento na conversa.</p>
      {f.pagamento === "Dinheiro" && (
        <>
          <label className={s.check}>
            <input
              type="checkbox"
              checked={f.troco}
              onChange={(e) => alterar({ ...f, troco: e.target.checked })}
            />
            Preciso de troco
          </label>
          {f.troco && (
            <>
              <label>
                Troco para quanto? (R$)
                <input
                  type="text"
                  inputMode="decimal"
                  maxLength={10}
                  placeholder="Ex. 50,00"
                  value={f.nota}
                  onChange={(e) => alterar({ ...f, nota: e.target.value })}
                />
              </label>
              {nota > total && (
                <p>
                  {frete === null
                    ? "O troco depende do valor da entrega."
                    : "Troco de " + moeda(nota - total)}
                </p>
              )}
            </>
          )}
        </>
      )}
    </fieldset>
  );
}

export function Copia({
  texto,
  rotulo = "Copiar pedido",
}: {
  texto: string;
  rotulo?: string;
}) {
  const [info, avisar] = useState("");
  const caixa = useRef<HTMLTextAreaElement>(null);
  async function copiar() {
    try {
      await navigator.clipboard.writeText(texto);
      avisar("Copiado. Cole na conversa com a RC.");
    } catch {
      avisar("Selecione o texto abaixo e use Copiar.");
      requestAnimationFrame(() => {
        caixa.current?.focus();
        caixa.current?.select();
      });
    }
  }
  return (
    <div className={s.copia}>
      <button type="button" onClick={copiar}>
        {rotulo}
      </button>
      <p role="status">{info}</p>
      {info.startsWith("Selecione") && (
        <textarea
          ref={caixa}
          aria-label="Texto para copiar"
          rows={6}
          readOnly
          value={texto}
        />
      )}
    </div>
  );
}

export function Compartilhar({ texto }: { texto: string }) {
  const [estado, marcar] = useState(0);
  const link = linkWhatsApp(telefone, texto);
  const longo = link && link.length > 4000;
  return (
    <div className={s.pronto}>
      <h3 role="status">
        {
          [
            "Pedido preparado",
            "Envio informado por você",
            "Confirmação informada por você",
          ][estado]
        }
      </h3>
      <p>
        {
          [
            "Envie a mensagem na conversa e aguarde a confirmação da loja.",
            "Você marcou que enviou a mensagem. Aguarde a resposta da RC.",
            "Você marcou que a loja confirmou o pedido.",
          ][estado]
        }
      </p>
      <div className={s.texto}>{texto}</div>
      {estado === 0 && (
        <>
          {link && (
            <a
              className="wa"
              href={longo ? linkWhatsApp(telefone, "") : link}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir WhatsApp
            </a>
          )}
          {link ? (
            <p>
              {longo
                ? "Pedido longo. Copie o texto e cole na conversa com"
                : "Se o WhatsApp não abrir, copie o pedido e envie para"}{" "}
              +{telefone}.
            </p>
          ) : (
            <p>
              O número da loja ainda não está configurado. Você pode copiar o
              pedido.
            </p>
          )}
          <Copia texto={texto} />
          {link && (
            <a
              className={s.web}
              href={linkWhatsApp(telefone, longo ? "" : texto, true)}
              target="_blank"
              rel="noopener noreferrer"
            >
              Abrir WhatsApp Web
            </a>
          )}
        </>
      )}
      {telefone && (
        <div className={s.etapas}>
          <p>
            Controle pessoal. O site não recebe confirmação automática do
            WhatsApp.
          </p>
          {estado < 2 && (
            <button onClick={() => marcar(estado + 1)}>
              {estado === 0
                ? "Já enviei a mensagem"
                : "A loja confirmou meu pedido"}
            </button>
          )}
          {estado > 0 && (
            <button onClick={() => marcar(estado - 1)}>
              Desfazer marcação
            </button>
          )}
        </div>
      )}
    </div>
  );
}
