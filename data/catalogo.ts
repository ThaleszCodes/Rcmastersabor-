export type Opcao = { nome: string; adicional: number };
export type Produto = {
  id: string;
  nome: string;
  categoria: number;
  subcategoria?: string;
  descricao: string;
  resumo?: string;
  foto: string;
  recorte?: string;
  centavos: number;
  disponivel: boolean;
  esgotado?: boolean;
  novidade?: boolean;
  vendas?: number;
  tamanhos?: Opcao[];
  sabores?: Opcao[];
  extras?: Opcao[];
  removiveis?: string[];
  alergenicos?: string[];
};
// Dados de demonstração. Confirmar com a loja antes da liberação comercial.
const sabores = [
  { nome: "Cola", adicional: 0 },
  { nome: "Guaraná", adicional: 0 },
];
const extras = [
  { nome: "Cheddar extra", adicional: 250 },
  { nome: "Bacon extra", adicional: 400 },
];
const itens: Produto[] = [
  {
    nome: "Duplo Artesanal Bacon",
    resumo: "Dois burgers artesanais, cheddar, bacon crocante e molho da casa.",
    descricao:
      "Pão brioche, dois burgers artesanais, queijo cheddar, bacon crocante e molho especial da casa.",
    centavos: 2990,
    categoria: 1,
    id: "duplo",
    extras,
    removiveis: ["Molho da casa", "Bacon", "Cheddar"],
    disponivel: true,
    foto: "/p0.webp",
    recorte: "/produtos/p0.png",
  },
  {
    nome: "X-Salada",
    descricao:
      "Pão brioche, burger artesanal, queijo, alface, tomate e molho especial.",
    centavos: 2490,
    categoria: 1,
    id: "salada",
    extras,
    removiveis: ["Alface", "Tomate", "Molho especial", "Queijo"],
    disponivel: true,
    foto: "/p1.webp",
    recorte: "/produtos/p1.png",
  },
  {
    nome: "Coxinha com Catupiry",
    descricao: "Massa macia com frango temperado e Catupiry.",
    centavos: 990,
    categoria: 2,
    id: "coxinha",
    subcategoria: "Coxinhas",
    tamanhos: [
      { nome: "Tradicional", adicional: 0 },
      { nome: "Grande", adicional: 400 },
    ],
    disponivel: true,
    foto: "/p2.webp",
    recorte: "/produtos/p2.png",
  },
  {
    nome: "Pastel de Carne",
    descricao: "Pastel crocante recheado com carne temperada.",
    centavos: 1290,
    categoria: 2,
    id: "pastel",
    subcategoria: "Pastéis",
    extras: [{ nome: "Queijo extra", adicional: 250 }],
    disponivel: true,
    foto: "/p3.webp",
    recorte: "/produtos/p3.png",
  },
  {
    nome: "Morango com Creme",
    descricao: "Creme com calda de morango e chantilly.",
    centavos: 1490,
    categoria: 3,
    id: "morango",
    removiveis: ["Chantilly"],
    disponivel: true,
    foto: "/p4.webp",
    recorte: "/produtos/p4.png",
  },
  {
    nome: "Combo RC",
    descricao: "X-Salada, batata frita média e refrigerante em lata.",
    centavos: 3490,
    categoria: 4,
    id: "combo",
    sabores,
    removiveis: ["Alface", "Tomate"],
    disponivel: true,
    foto: "/p5.webp",
    recorte: "/produtos/p5.png",
  },
  {
    nome: "Refrigerante",
    descricao: "Refrigerante em lata de 350 ml.",
    centavos: 690,
    categoria: 5,
    id: "refri",
    sabores,
    disponivel: true,
    foto: "/p6.webp",
    recorte: "/produtos/p6.png",
  },
];
export const produtos = itens.filter((p) => p.disponivel);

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
