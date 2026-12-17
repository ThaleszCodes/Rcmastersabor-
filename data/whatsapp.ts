import { parsePhoneNumberFromString } from "libphonenumber-js/max";
export function validarNumero(valor?: string) {
  if (!valor || !/^\+?[\d() .-]+$/.test(valor.trim())) return null;
  const digitos = valor.replace(/\D/g, "");
  const numero =
    digitos.length <= 11 && !valor.trim().startsWith("+")
      ? "55" + digitos
      : digitos;
  if (!/^55[1-9]\d(?:9\d{8}|[2-5]\d{7})$/.test(numero)) return null;
  const fone = parsePhoneNumberFromString("+" + numero);
  return fone?.country === "BR" &&
    fone.isValid() &&
    ["FIXED_LINE", "MOBILE", "FIXED_LINE_OR_MOBILE"].includes(
      fone.getType() ?? "",
    )
    ? numero
    : null;
}
export const telefone = validarNumero(process.env.NEXT_PUBLIC_WHATSAPP);
export function linkWhatsApp(destino: string, texto: string, web = false) {
  const numero = validarNumero(destino);
  if (!numero) return null;
  const endereco = web
    ? "https://web.whatsapp.com/send?phone=" + numero + "&text="
    : "https://wa.me/" + numero + "?text=";
  return (
    endereco +
    encodeURIComponent(
      new TextDecoder().decode(new TextEncoder().encode(texto)),
    )
  );
}
