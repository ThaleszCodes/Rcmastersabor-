const money=value=>value.toLocaleString('pt-BR',{style:'currency',currency:'BRL'})
function order(i){
 const item=data[i]
 let amount=1
 const el=id=>document.getElementById(id)
 el('heading').textContent=item?item[0]:'Mensagem para a RC'
 el('counter').hidden=!item
 el('notice').hidden=el('back').hidden=!!phone
 el('sendOrder').hidden=!phone
 function update(){
  let message=i===-1?'Olá! Gostaria de fazer um pedido.':'Olá! Tenho uma dúvida sobre o cardápio.'
  if(item){
   const sum=money((item[2]*100+90)*amount/100)
   el('quantity').value=amount
   el('subtotal').textContent=sum
   el('minus').disabled=amount===1
   el('plus').disabled=amount===99
   message='Olá! Quero pedir '+amount+' × '+item[0]+'. Subtotal de '+sum+'. Pode confirmar a disponibilidade?'
  }
  el('msg').textContent=message
  if(phone)el('sendOrder').href='https://wa.me/'+phone+'?text='+encodeURIComponent(message)
 }
 el('minus').onclick=()=>{if(amount>1)amount--;update()}
 el('plus').onclick=()=>{if(amount<99)amount++;update()}
 update()
 el('box').showModal()
}
function card(i){let [name,desc,n]=data[i];return '<article class="'+(i?'':'feature')+'"><img alt="" src="'+photos[i]+'"><div>'+(i?'':'<mark>Destaque da semana</mark>')+'<h3>'+name+'</h3><p>'+desc+'</p><aside class="row"><strong>R$ '+n+',90</strong><button class="wa" aria-label="Pedir '+name+'" onclick="order('+i+')">Pedir</button></aside></div></article>'}
function show(k) {
 const filters = document.getElementById('filters')
 const star = document.getElementById('star')
 const products = document.getElementById('products')
 const all = document.getElementById('all')
 if(!filters.children.length)filters.innerHTML=cats.map((c,i)=>'<button aria-pressed="'+(i===k)+'" onclick="show('+i+')">'+c+'</button>').join('')
 Array.from(filters.children).forEach((el,j)=>el.setAttribute("aria-pressed",j===k))
 star.innerHTML=k<2?card(0):''
 products.innerHTML=data.map((d,i)=>i&&(!k||d[3]==k)?card(i):'').join('')
 all.hidden=!k}
show(0)
const toggle = document.getElementById('toggle')
const questions = document.getElementById('questions')
const nav=document.querySelector('nav')
function expand(open){nav.classList.toggle('open',open);toggle.setAttribute('aria-expanded',open)}
expand(false)
document.addEventListener('click',e=>expand(toggle.contains(e.target)&&!nav.classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){expand(false);toggle.focus()}})
questions.innerHTML=['Como faço meu pedido?','Vocês trabalham com encomendas?','Quais formas de pagamento aceitam?','Qual é o horário de atendimento?','Posso falar com vocês pelo WhatsApp?'].map((q,i)=>'<details><summary>'+q+'</summary><p>'+['Toque em Pedir, ajuste a quantidade e confira o subtotal. Envie a mensagem pelo WhatsApp e aguarde a confirmação da equipe.','Informe a data e a quantidade pelo WhatsApp para consultar a disponibilidade.','Confirme as opções de pagamento com a equipe antes de fechar o pedido.','Consulte a equipe para saber o horário do dia.','Sim. Use o botão Fale com a gente para iniciar a conversa.'][i]+'</p></details>').join('')
