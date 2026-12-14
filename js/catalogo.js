// WhatsApp comercial com DDI e DDD, apenas números. Vazio mantém a prévia.
const phone = ''
const cats=['Todos','Hambúrgueres','Salgados','Doces','Combos','Bebidas']
const data=[
['Duplo Artesanal Bacon','Pão brioche, dois burgers artesanais, queijo cheddar, bacon crocante e molho especial da casa.',29,1],
['X-Salada','Pão brioche, burger artesanal, queijo, alface, tomate e molho especial.',24,1],
['Coxinha com Catupiry','Massa macia, recheio de frango temperado e Catupiry cremoso.',9,2],
['Pastel de Carne','Pastel crocante recheado com carne temperada.',12,2],
['Morango com Creme','Creme especial, calda de morango e chantilly.',14,3],
['Combo RC','X-Salada, batata frita média e refrigerante em lata.',34,4],
['Refrigerante','Lata de 350 ml.',6,5]]

const photos = ["duplo-bacon", "x-salada", "coxinha", "pastel", "morango", "combo", "refrigerante"]
  .map(name => `assets/04-cardapio/${name}.webp`)
