import { get, put } from "@vercel/blob";
import { inicial, type Oferta } from "./oferta";
const arquivo = "oferta-v1.json";
export async function carregar() {
  if (!process.env.BLOB_READ_WRITE_TOKEN) {
    if (process.env.VERCEL) throw Error("Armazenamento indisponível");
    return { oferta: inicial, versao: "" };
  }
  const r = await get(arquivo, { access: "private", useCache: false });
  if (!r) return { oferta: inicial, versao: "" };
  if (r.statusCode !== 200) throw Error("Falha de leitura");
  return {
    oferta: (await new Response(r.stream).json()) as Oferta,
    versao: r.blob.etag,
  };
}
export async function salvar(oferta: Oferta, versao: string) {
  const r = await put(arquivo, JSON.stringify(oferta), {
    access: "private",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: !!versao,
    ...(versao ? { ifMatch: versao } : {}),
  });
  return { oferta, versao: r.etag };
}
export async function publico() {
  const { oferta } = await carregar();
  const agora = Date.now();
  if (
    !oferta.ativa ||
    (oferta.fim !== null && oferta.fim <= agora) ||
    (oferta.inicio !== null && oferta.inicio > agora)
  )
    return {
      oferta: {
        ...inicial,
        ativa: false,
        inicio: oferta.ativa && oferta.inicio > agora ? oferta.inicio : null,
      },
      agora,
    };
  return { oferta, agora };
}
