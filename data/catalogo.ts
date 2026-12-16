export const produtos = [
  {
    nome: "Duplo Artesanal Bacon",
    resumo: "Dois burgers artesanais, cheddar, bacon crocante e molho da casa.",
    descricao:
      "Pão brioche, dois burgers artesanais, queijo cheddar, bacon crocante e molho especial da casa.",
    centavos: 2990,
    categoria: 1,
    foto: "/p0.webp",
  },
  {
    nome: "X-Salada",
    descricao:
      "Pão brioche, burger artesanal, queijo, alface, tomate e molho especial.",
    centavos: 2490,
    categoria: 1,
    foto: "/p1.webp",
  },
  {
    nome: "Coxinha com Catupiry",
    descricao: "Massa macia, recheio de frango temperado e Catupiry cremoso.",
    centavos: 990,
    categoria: 2,
    foto: "/p2.webp",
  },
  {
    nome: "Pastel de Carne",
    descricao: "Pastel crocante recheado com carne temperada.",
    centavos: 1290,
    categoria: 2,
    foto: "/p3.webp",
  },
  {
    nome: "Morango com Creme",
    descricao: "Creme especial, calda de morango e chantilly.",
    centavos: 1490,
    categoria: 3,
    foto: "/p4.webp",
  },
  {
    nome: "Combo RC",
    descricao: "X-Salada, batata frita média e refrigerante em lata.",
    centavos: 3490,
    categoria: 4,
    foto: "/p5.webp",
  },
  {
    nome: "Refrigerante",
    descricao: "Lata de 350 ml.",
    centavos: 690,
    categoria: 5,
    foto: "/p6.webp",
  },
];
export type Produto = (typeof produtos)[number];
export const moeda = (valor: number) =>
  (valor / 100).toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
export type Pedir = { pedir: (produto?: Produto) => void };
export type Filtrar = { filtrar: (categoria: number) => void };

type Categoria = {
  id: number;
  nome: string;
  arte?: "burger" | "salgados" | "doces";
};
const grupos: Categoria[] = [
  { id: 1, nome: "Hambúrgueres", arte: "burger" },
  { id: 2, nome: "Salgados", arte: "salgados" },
  { id: 3, nome: "Doces", arte: "doces" },
  { id: 4, nome: "Combos" },
  { id: 5, nome: "Bebidas" },
];

export function montarCategorias(
  grupos: Categoria[],
  itens: Pick<Produto, "categoria">[],
): Categoria[] {
  const presentes = new Set(itens.map((item) => item.categoria));
  return [
    { id: 0, nome: "Todos" },
    ...grupos.filter((grupo) => presentes.has(grupo.id)),
  ];
}
export const categorias = montarCategorias(grupos, produtos);
