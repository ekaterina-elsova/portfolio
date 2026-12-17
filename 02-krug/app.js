const $=id=>document.getElementById(id);
const menu=[['Флэт уайт','Двойной эспрессо с молоком, 200 мл',290],['Капучино','Эспрессо и молочная пенка, 250 мл',270],['Фильтр дня','Чёрный кофе, 250 мл',230],['Тост с авокадо','Хлеб на закваске, авокадо и зелень',490],['Круассан','Слоёное тесто на сливочном масле',220],['Гранола','Йогурт, ягоды и орехи',390]];
const counts=menu.map(()=>0);
let filter=0;
function draw(){
 let total=0;
 $('items').replaceChildren();$('list').replaceChildren();
 menu.forEach(([name,desc,price],i)=>{
  let n=counts[i];total+=price*n;
  if(!filter||filter===(i<3?1:2)) $('list').insertAdjacentHTML('beforeend','<div class="row"><p>'+name+'<small>'+desc+'</small></p><b>'+price+' ₽</b><button data-add="'+i+'" aria-label="Добавить '+name+'">+</button></div>');
  if(n) $('items').insertAdjacentHTML('beforeend','<div class="row"><p>'+name+'<small>'+price*n+' ₽</small></p><div class="qty"><button data-sub="'+i+'" aria-label="Убрать '+name+'">−</button>'+n+'<button data-add="'+i+'" aria-label="Добавить '+name+'">+</button></div></div>');
 });
 $('total').textContent=total?'Итого '+total+' ₽ · Покажите заказ бариста':'Выберите кофе или завтрак в меню';
 $('order').textContent='Мой заказ · '+counts.reduce((a,b)=>a+b);
}
[...$('tabs').children].forEach((btn,i)=>btn.onclick=()=>{
 filter=i;for(const b of $('tabs').children)b.setAttribute('aria-pressed',b===btn);draw()
});
document.addEventListener('click',e=>{
 let {add,sub}=e.target.dataset;
 if(add!=null||sub!=null){
  if(add!=null) counts[add]++;else counts[sub]--;
  draw();if(!$('bill').open)$('bill').showModal();
  else ($('items').querySelector(add!=null?'[data-add="'+add+'"]':'[data-sub="'+sub+'"]')||$('more')).focus();
 }
});
$('order').onclick=()=>$('bill').showModal();
$('close').onclick=()=>$('bill').close();
$('more').onclick=()=>{$('bill').close();$('food').scrollIntoView()};
draw();
