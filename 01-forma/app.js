const el = id => document.getElementById(id);
const projects = [
  [0,'Дом в соснах',1,168,'Гостиная с панорамным окном и низким столиком','У окна осталось место для кресла. Из него видно сад, а вечером можно читать при свете торшера. Низкий столик оставляет обзор открытым и с дивана.','Орех|866043','Лён|d9cdb6','Графит|373635'],
  [1,'Галерея',0,92,'Кожаный диван под стеной с графикой','Диван задаёт ширину домашней галереи. Рамы разных размеров собраны вокруг одной оси, а растения по краям мягко отделяют уголок для отдыха.','Коньячная кожа|a25731','Мел|eee8db','Зелень|515d3d'],
  [2,'Линия',1,214,'Столовая с тёмным столом у лестницы','Длинная столешница повторяет направление лестницы. Между обеденной группой и ступенями остаётся свободный проход, даже когда за столом собираются гости.','Дуб|b59573','Камень|323230','Песок|dfd2c1'],
  [3,'Свет и воздух',1,185,'Светлая гостиная с камином и арочными окнами','Высокие окна и камин задают симметрию комнаты. Светлые ткани рассеивают дневной свет, а кресла развёрнуты к дивану, чтобы было удобно разговаривать.','Молочный|f5f0e5','Ясень|bb9f7d','Тауп|9c9084'],
  [5,'Малахит',0,76,'Зелёный уголок в обеденной зоне','Вместо ряда стульев вдоль стены стоит мягкая скамья. Насыщенный зелёный оттенок отделяет столовую от остальной комнаты без перегородки.','Бархат|234e41','Латунь|b9935a','Кремовый|eee3cf'],
  [6,'Тихое утро',0,64,'Спальня в тёплых древесных оттенках','В спальне мало контрастов. Оттенки дерева повторяются в текстиле, а мягкий боковой свет позволяет читать, не включая верхние светильники.','Дерево|9c7154','Хлопок|f4efe6','Глина|b18671']
].map(([photo,title,type,area,alt,description,...materials])=>({
  src:'assets/room'+photo+'.jpg',title,type,area,alt,description,materials,
  meta:el('type').options[type].text+' <i></i> '+area+' м²'
}));

let current=0;
const hero=document.querySelector('.heroimg');
function show(index){
  current=(index+projects.length)%projects.length;
  const item=projects[current];
  hero.src=item.src;
  hero.alt=item.alt;
  el('name').textContent=item.title;
  el('kind').innerHTML=item.meta;
  el('current').textContent=String(current+1).padStart(2,'0');
  document.querySelector('.track span').style.width=(current+1)*100/projects.length+'%';
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)
    hero.animate([{opacity:.65},{opacity:1}],{duration:380});
}
el('prev').onclick=()=>show(current-1);
el('next').onclick=()=>show(current+1);
el('open').onclick=()=>openProject(projects[current]);
function menu(open){
  el('menu').setAttribute('aria-expanded',String(open));
  el('nav').classList.toggle('show',open);
}
el('menu').onclick=()=>menu(!el('nav').classList.contains('show'));
document.addEventListener('click',e=>{if(!e.target.closest('#menu')) menu(false)});
document.addEventListener('keydown',e=>{
  if(e.key==='Escape') menu(false);
  if(el('detail').open || el('top').getBoundingClientRect().bottom<innerHeight/2 || e.target.closest('form') || e.altKey) return;
  if(e.key==='ArrowLeft') show(current-1);
  if(e.key==='ArrowRight') show(current+1);
});
let start;
el('top').addEventListener('touchstart',e=>start=e.touches[0],{passive:true});
el('top').addEventListener('touchend',e=>{
  const end=e.changedTouches[0], dx=start.clientX-end.clientX;
  if(Math.abs(dx)>Math.max(55,Math.abs(start.clientY-end.clientY)*2)) show(current+Math.sign(dx));
});

const cards=projects.map(item=>{
  const button=document.createElement('button');
  button.className='card';
  button.innerHTML='<span class="frame"><img loading="lazy" src="'+item.src+'" alt="'+item.alt+'"></span><strong>'+item.title+'<svg class="up"><use href="#arr"/></svg></strong><span class="meta">'+item.meta+'</span>';
  button.onclick=()=>openProject(item);
  el('grid').append(button);
  return button;
});
const filters=document.querySelectorAll('.filters button');
filters.forEach((button,i)=>button.onclick=()=>{
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b===button)));
  cards.forEach((card,j)=>card.hidden=i!==0 && projects[j].type!==i-1);
});
const dialog=el('detail');
function openProject(item){
  el('dtitle').textContent=item.title;
  el('dmeta').innerHTML=item.meta;
  el('description').textContent=item.description;
  el('dimg').src=item.src;
  el('dimg').alt=item.alt;
  el('materials').innerHTML=item.materials.map(m=>{
    const [name,color]=m.split('|');
    return '<span><i style="background:#'+color+'"></i>'+name+'</span>';
  }).join('');
  el('similar').onclick=()=>{
    el('area').value=item.area;
    el('type').selectedIndex=item.type;
    calculate();
    dialog.close();
    el('area').focus({preventScroll:true});
    el('cost').scrollIntoView();
  };
  dialog.showModal();
  dialog.scrollTop=0;
}
el('close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom) dialog.close();
};
function calculate(){
  const area=el('area');
  el('result').value=area.validity.valid?'от '+(area.valueAsNumber*Number(el('pack').value)).toLocaleString('ru-RU')+' ₽':'—';
}
el('calc').oninput=calculate;
calculate();
el('calc').onsubmit=e=>{
  e.preventDefault();
  calculate();
  const lines=['Форма — бриф на дизайн интерьера','',el('type').value+', '+el('area').value+' м²',
    el('pack').selectedOptions[0].text+' по ставке от '+el('pack').value+' ₽/м²',
    'Стоимость '+el('result').value,'','Пожелания',el('wish').value.trim()||'Обсудить на встрече'];
  const a=document.createElement('a');
  a.href=URL.createObjectURL(new Blob(['\uFEFF'+lines.join('\r\n')],{type:'text/plain;charset=utf-8'}));
  a.download='Форма — бриф.txt';
  a.click();
  setTimeout(()=>URL.revokeObjectURL(a.href),30000);
};
