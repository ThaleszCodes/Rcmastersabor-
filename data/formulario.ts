export type Campo = [string, string, string, string[]?];
export type Parte = { titulo: string; dica: string; campos: Campo[] };
export const partes: Parte[] = [
  {
    titulo: "A sua história",
    dica: "Conte do seu jeito. A gente cuida de transformar suas palavras no texto do site.",
    campos: [
      [
        "chef",
        "Como você quer ser apresentada?",
        "Nome ou apelido e o que você faz na RC.",
      ],
      [
        "historia",
        "Como a RC Master Sabor começou?",
        "Quando, em que cidade e qual foi a primeira receita? O que significa RC?",
      ],
      [
        "especial",
        "O que faz seus clientes voltarem?",
        "Uma receita sua, um jeito de preparar ou um pedido que ficou na memória.",
      ],
      [
        "foto",
        "Podemos usar a foto da chef que está no site?",
        "",
        ["Sim, está aprovada", "Quero trocar a foto", "Preciso conferir"],
      ],
      [
        "marca",
        "O nome, a logo e as cores estão certos?",
        "Se quiser mudar algo na apresentação ou na assinatura, conte aqui.",
      ],
    ],
  },
  {
    titulo: "Contato e horários",
    dica: "Confira os contatos que já temos. Informe apenas dados comerciais que podem aparecer no site.",
    campos: [
      [
        "whats",
        "Os pedidos vão para (53) 99177-3206?",
        "",
        ["Sim", "Quero corrigir abaixo"],
      ],
      [
        "rede",
        "O Instagram é @rcmastersabor?",
        "",
        ["Sim", "Quero corrigir abaixo"],
      ],
      [
        "contato",
        "Algum contato para corrigir ou incluir?",
        "WhatsApp com DDD, redes sociais ou e-mail comercial.",
      ],
      [
        "cidade",
        "Em qual cidade e bairro fica a RC?",
        "Cidade, estado e bairro.",
      ],
      [
        "horario",
        "Em quais dias e horários recebe pedidos?",
        "Inclua folgas, feriados e o horário do último pedido.",
      ],
      [
        "fora",
        "O que fazer quando estiver fechado?",
        "",
        [
          "Aceitar agendamentos",
          "Pedir para voltar no próximo horário",
          "Combinar pelo WhatsApp",
        ],
      ],
    ],
  },
  {
    titulo: "Entrega e retirada",
    dica: "Se alguma informação mudar conforme o pedido, explique como vocês combinam.",
    campos: [
      [
        "modo",
        "Como o cliente recebe?",
        "",
        ["Entrega e retirada", "Só entrega", "Só retirada", "A combinar"],
      ],
      [
        "frete",
        "Onde entrega e quanto cobra?",
        "Uma região por linha. Informe bairros, taxas, prazo e se há entrega grátis.",
      ],
      [
        "buscar",
        "Como funciona a retirada?",
        "Endereço e referência. Se for em casa, pode escrever “informar só pelo WhatsApp”.",
      ],
      [
        "minimo",
        "Há pedido mínimo ou valor mínimo para entrega?",
        "Informe em reais ou escreva “sem mínimo”.",
      ],
      [
        "preparo",
        "Quanto tempo leva para ficar pronto?",
        "Tempo médio para cada tipo de pedido.",
      ],
    ],
  },
  {
    titulo: "Pagamento e encomendas",
    dica: "Só precisamos das formas de pagamento. Não informe chaves Pix, dados bancários ou senhas.",
    campos: [
      [
        "pagamento",
        "Quais pagamentos aceita?",
        "Pix, dinheiro, débito, crédito, vale. Aceita troco? A maquininha vai na entrega?",
      ],
      [
        "quando",
        "Quando o cliente paga?",
        "Na confirmação, na entrega ou na retirada? Há sinal para encomendas?",
      ],
      [
        "encomendas",
        "Como funcionam as encomendas?",
        "Quais produtos, quantidades mínimas, antecedência e datas especiais.",
      ],
      [
        "cancelamento",
        "Como o cliente altera ou cancela?",
        "Prazo para avisar, regras de sinal e como resolver problemas com o pedido.",
      ],
      [
        "confirmar",
        "Quando o pedido está confirmado?",
        "Por exemplo, após sua resposta no WhatsApp ou depois do pagamento.",
      ],
    ],
  },
  {
    titulo: "Cardápio de verdade",
    dica: "As fotos e os preços atuais são ilustrativos. Você pode preencher uma ficha por produto ou indicar onde encontrar sua lista pronta.",
    campos: [
      [
        "grupos",
        "Quais categorias quer mostrar?",
        "Lanches, salgados, taças, tortas, bebidas… O que tirar ou acrescentar?",
      ],
      [
        "lista",
        "Já tem cardápio ou tabela de preços?",
        "Cole a lista, indique um link ou diga que vai enviar pelo WhatsApp. Se preferir, use as fichas abaixo.",
      ],
    ],
  },
  {
    titulo: "Fotos e promoções",
    dica: "Se enviar fotos pelo WhatsApp para quem está fazendo o site, escreva o nome do produto junto de cada foto.",
    campos: [
      [
        "imagens",
        "Quais fotos podemos publicar?",
        "Indique as que aprova, as que quer substituir e o link da pasta, se tiver.",
      ],
      [
        "destaque",
        "Qual produto merece o destaque da semana?",
        "Produto, preço normal, preço promocional, início e fim com data e hora. Ou escreva “sem promoção”.",
      ],
      [
        "selos",
        "Alguma novidade ou produto mais vendido?",
        "Informe quais são novidades e quais lideram as vendas com base nos pedidos.",
      ],
      [
        "duvidas",
        "O que os clientes mais perguntam?",
        "Escreva as perguntas e como costuma responder.",
      ],
      [
        "final",
        "O que mais quer ajustar no site?",
        "Pode apontar qualquer detalhe ou dizer o que ainda falta enviar.",
      ],
      [
        "aprovacao",
        "Em que ponto está a aprovação?",
        "",
        [
          "Ainda faltam informações",
          "Quero revisar antes de publicar",
          "Aprovo os dados e imagens que indiquei",
        ],
      ],
    ],
  },
];
export const ficha: Campo[] = [
  ["nome", "Nome e categoria", "Ex. Pastel de carne, salgados"],
  ["preco", "Preço de venda", "Valor em R$ por unidade, porção ou tamanho."],
  [
    "conteudo",
    "O que vem no pedido?",
    "Ingredientes, recheio, quantidade, peso ou quantas pessoas serve.",
  ],
  ["variacoes", "Tamanhos, sabores e valores", "Liste cada opção e o preço."],
  [
    "extras",
    "O que pode adicionar ou retirar?",
    "Adicionais e valores. Ingredientes que podem ser retirados.",
  ],
  [
    "alergia",
    "Quais alergênicos precisam ser informados?",
    "Inclua possíveis traços. Se tiver dúvida, escreva “preciso conferir”.",
  ],
  [
    "estoque",
    "Quando está disponível?",
    "Todos os dias, só por encomenda, dias específicos ou esgotado.",
  ],
  [
    "imagem",
    "Qual é a foto deste produto?",
    "Nome do arquivo, link ou “vou enviar depois”.",
  ],
];
export type Dados = {
  campos: Record<string, string>;
  itens: Record<string, string>[];
};
export function valido(d: Dados) {
  const grupo = (v: Record<string, string>, lista: Campo[]) =>
    v &&
    typeof v === "object" &&
    !Array.isArray(v) &&
    Object.entries(v).every(
      ([k, x]) =>
        typeof x === "string" &&
        x.length <= 4000 &&
        lista.some(([id, , , opts]) => id === k && (!opts || opts.includes(x))),
    );
  return !!(
    d &&
    grupo(
      d.campos,
      partes.flatMap((s) => s.campos),
    ) &&
    d.campos.aprovacao &&
    Array.isArray(d.itens) &&
    d.itens.length <= 100 &&
    d.itens.every((i) => grupo(i, ficha) && i.nome?.trim()) &&
    (Object.values(d.campos).filter((x) => x.trim()).length > 1 ||
      d.itens.length) &&
    JSON.stringify(d).length <= 400000
  );
}
