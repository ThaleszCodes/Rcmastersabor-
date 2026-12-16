const numero = process.env.NEXT_PUBLIC_WHATSAPP;
export const telefone = numero && /^\d{12,13}$/.test(numero) ? numero : null;
