const $=id=>document.getElementById(id);
const flowers=[
 ['Нежное утро',12,3900,'Кремовые розы и веточки эвкалипта'],
 ['Ягодный сад',9,4900,'Пышный букет в оттенках спелых ягод'],
 ['Первое тепло',7,3500,'Розовые тюльпаны с сочной зеленью'],
 ['Свой букет',6,4200,'Сезонные цветы в выбранной палитре']
];
const cart=[];
const rub=n=>n.toLocaleString('ru-RU')+' ₽';
let current;
flowers.slice(0,3).forEach(([name,pic,price,desc],i)=>{
 const b=document.createElement('button');b.className='flower';
 b.innerHTML='<span class="frame"><img src="'+pic+'.jpg" alt="'+desc+'"><i aria-hidden="true">+</i></span><span class="caption"><b>'+name+'</b>от '+rub(price)+'</span><small>'+desc+'</small>';
 b.onclick=()=>openFlower(i);$('flowers').append(b)
});
function openFlower(i){
 current=i;const [name,pic,,desc]=flowers[i];
 $('image').src=pic+'.jpg';$('image').alt=desc;
 $('name').textContent=name;$('details').textContent=desc;$('palette').hidden=i!==3;
 document.querySelector('form').reset();update();$('product').showModal();$('product').scrollTop=0
}
function update(){$('price').textContent=rub(flowers[current][2]+Number($('size').value))}
$('size').onchange=update;
$('create').onclick=()=>openFlower(3);
document.querySelectorAll('.x').forEach(x=>x.onclick=()=>x.closest('dialog').close());
document.querySelector('form').onsubmit=e=>{
 e.preventDefault();const [name,pic,price]=flowers[current];
 cart.push({name,pic,price:price+Number($('size').value),size:$('size').selectedOptions[0].text,palette:current===3?$('color').value:'',card:$('card').value.trim()});
 $('product').close();basket()
};
const describe=item=>[item.name+' · '+rub(item.price),item.size,item.palette,item.card&&'Открытка «'+item.card+'»'].filter(Boolean).join('\n');
function basket(){
 $('count').textContent=cart.length;$('items').replaceChildren();
 cart.forEach((item,i)=>{
  const row=document.createElement('div');row.className='item';
  row.innerHTML='<img alt="" src="'+item.pic+'.jpg"><p></p><button aria-label="Удалить букет">×</button>';
  row.querySelector('p').textContent=describe(item);
  row.querySelector('button').onclick=()=>{cart.splice(i,1);basket()};
  $('items').append(row)
 });
 $('sum').textContent=cart.length?'Итого '+rub(cart.reduce((s,v)=>s+v.price,0)):'Корзина пока пуста';
 $('download').hidden=!cart.length;
 if(!$('basket').open)$('basket').showModal()
}
$('bag').onclick=basket;
$('back').onclick=()=>{$('basket').close();$('collection').scrollIntoView()};
$('download').onclick=()=>{
 const link=document.createElement('a');
 link.href=URL.createObjectURL(new Blob(['\uFEFFЛепесток\n\n'+cart.map(describe).join('\n\n')+'\n\n'+$('sum').textContent],{type:'text/plain;charset=utf-8'}));
 link.download='Лепесток — заказ.txt';link.click();setTimeout(()=>URL.revokeObjectURL(link.href),10000)
};
