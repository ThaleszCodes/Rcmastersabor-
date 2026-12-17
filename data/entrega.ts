export function taxaEntrega() {
  const valor = process.env.TAXA_ENTREGA_CENTAVOS;
  return valor && /^\d{1,8}$/.test(valor) ? Number(valor) : null;
}
