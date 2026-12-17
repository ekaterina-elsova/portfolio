const $=id=>document.getElementById(id);
let data=[{name:'Запуск сайта',tasks:[['Собрать референсы',0,0,'МК'],['Написать тексты',0,1,'АН'],['Сверстать главную',1,2,'ДС'],['Подготовить иллюстрации',1,0,'МК'],['Утвердить структуру',2,3,'АН'],['Купить домен',2,2,'ДС']]},{name:'Маркетинг',tasks:[['План публикаций',0,1,'АН'],['Собрать материалы',1,0,'МК']]}];
let active=0,mode,index,drag;
const key='pulse-portfolio-2', labels=['Дизайн','Контент','Разработка','Проект'],states=['В планах','В работе','Готово'];
try{data=JSON.parse(localStorage.getItem(key))||data}catch{}
function save(){
 try{localStorage.setItem(key,JSON.stringify(data))}catch{$('note').textContent='Хранение отключено. Скачайте копию перед выходом.'}
 draw();
}
function button(parent,text,action){
 const b=document.createElement('button');b.textContent=text;b.onclick=action;parent.append(b);return b
}
function move(i,s){data[active].tasks[i][1]=s;save()}
function draw(){
 $('projects').replaceChildren();$('columns').replaceChildren();
 data.forEach((v,i)=>button($('projects'),v.name,()=>{active=i;draw()}).setAttribute('aria-pressed',active===i));
 let {name,tasks}=data[active];$('heading').textContent=name;
 $('done').textContent='Готово '+tasks.filter(t=>t[1]===2).length+' из '+tasks.length;
 states.forEach((state,s)=>{
  let lane=document.createElement('section');lane.className='lane';$('columns').append(lane);
  lane.innerHTML='<h3>'+state+' · '+tasks.filter(t=>t[1]===s).length+'</h3>';
  button(lane.firstChild,'+',()=>edit('task',-1,s)).ariaLabel='Добавить в «'+state+'»';
  lane.ondragover=e=>{if(drag!=null){e.preventDefault();lane.classList.add('over')}};
  lane.ondragleave=()=>lane.classList.remove('over');
  lane.ondrop=e=>{e.preventDefault();if(drag!=null)move(drag,s);drag=null};
  tasks.forEach(([text,status,color,who],i)=>{
   if(status!==s)return;
   let b=button(lane,'',()=>edit('task',i,s));b.className='card';b.draggable=matchMedia('(min-width:761px)').matches;
   b.ondragstart=e=>{drag=i;e.dataTransfer.setData('text/plain',text)};
   b.ondragend=()=>{drag=null;document.querySelectorAll('.over').forEach(l=>l.classList.remove('over'))};
   b.innerHTML='<span class="c'+color+'">'+labels[color]+'</span><strong></strong><footer>'+(s===2?'✓ Завершено':s?'◐ В работе':'○ В планах')+'<b></b></footer>';
   b.querySelector('strong').textContent=text;b.querySelector('b').textContent=who;
  });
 })
}
function edit(m,i=-1,s=0){
 mode=m;index=i;$('name').value=i<0?'':data[active].tasks[i][0];
 $('name').setCustomValidity('');$('title').textContent=m==='project'?'Новый проект':i<0?'Новая задача':'Изменить задачу';
 $('del').hidden=i<0;$('statusWrap').hidden=m==='project';$('status').selectedIndex=s;
 $('edit').showModal();$('name').focus()
}
$('plus').onclick=()=>edit('project');
$('add').onclick=$('new').onclick=()=>edit('task');
$('cancel').onclick=()=>$('edit').close();
$('del').onclick=()=>{if(confirm('Удалить задачу?')){data[active].tasks.splice(index,1);$('edit').close();save()}};
$('name').oninput=()=>$('name').setCustomValidity('');
document.querySelector('form').onsubmit=e=>{
 e.preventDefault();const name=$('name').value.trim(),s=$('status').selectedIndex;
 if(!name){$('name').setCustomValidity('Введите название');$('name').reportValidity();return}
 if(mode==='project'){active=data.push({name,tasks:[]})-1}
 else if(index<0)data[active].tasks.push([name,s,3,'Я']);
 else data[active].tasks[index].splice(0,2,name,s);
 $('edit').close();save();$('board').scrollIntoView()
};
for(const id of ['kan','rows'])$(id).onclick=()=>{
 $('columns').classList.toggle('list',id==='rows');
 for(const k of ['kan','rows'])$(k).setAttribute('aria-pressed',k===id)
};
$('export').onclick=()=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([JSON.stringify(data,null,2)],{type:'application/json'}));a.download='Pulse.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)};
draw();

matchMedia('(min-width:761px)').addEventListener('change',draw);
