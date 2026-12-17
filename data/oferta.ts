import type { Produto } from "./catalogo";
export type Oferta = {
  ativa: boolean;
  id: string;
  imagem: string;
  preco: number | null;
  inicio: number | null;
  fim: number | null;
};
export const inicial: Oferta = {
  ativa: true,
  id: "duplo",
  imagem: "",
  preco: null,
  inicio: null,
  fim: null,
};
export function validar(o: Oferta, lista: Produto[]) {
  const item = lista.find((p) => p.id === o?.id && p.disponivel && !p.esgotado);
  if (!item || typeof o.ativa !== "boolean")
    return "Escolha um produto disponível.";
  if (
    o.preco !== null &&
    (!Number.isSafeInteger(o.preco) || o.preco <= 0 || o.preco >= item.centavos)
  )
    return "O preço promocional deve ser positivo e menor que o preço do cardápio.";
  if (
    [o.inicio, o.fim].some(
      (t) =>
        t !== null &&
        (!Number.isSafeInteger(t) || !Number.isFinite(new Date(t).getTime())),
    ) ||
    (o.inicio !== null && o.fim !== null && o.inicio >= o.fim)
  )
    return "O término deve ser depois do início.";
  if (
    typeof o.imagem !== "string" ||
    o.imagem.length > 900000 ||
    (o.imagem &&
      !/^data:image\/(webp|jpeg|png);base64,[a-zA-Z0-9+/]+=*$/.test(o.imagem))
  )
    return "Use uma imagem menor em JPG, PNG ou WebP.";
  return "";
}
export function aplicar(o: Oferta, lista: Produto[], agora: number) {
  const visivel =
    o.ativa &&
    (o.inicio === null || agora >= o.inicio) &&
    (o.fim === null || agora < o.fim) &&
    !validar(o, lista);
  const base = visivel ? lista.find((p) => p.id === o.id) : undefined;
  const destaque = base
    ? { ...base, centavos: o.preco ?? base.centavos }
    : undefined;
  return {
    destaque,
    anterior: base && o.preco !== null ? base.centavos : null,
    produtos: lista
      .filter((p) => p.disponivel)
      .map((p) => (p.id === destaque?.id ? destaque : p)),
  };
}
