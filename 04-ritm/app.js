const $=id=>document.getElementById(id);
const programs=[
 ['Сильная база',15,'Первые занятия в зале или возвращение после перерыва. Разберём технику основных движений и составим план на четыре недели.',45],
 ['Сила и форма',5,'Для тех, кто уже знаком с тренажёрами. Отслеживаем рабочие веса и меняем нагрузку с учётом восстановления.',60],
 ['Свобода движения',4,'Работа над подвижностью плеч, спины и таза. Чередуем плавные движения на коврике с упражнениями на баланс.',40]
];
let selected=0;
function select(i){
 selected=i;
 [...$('options').children].forEach((b,j)=>b.setAttribute('aria-pressed',j===i));
 let [title,id,desc,min]=programs[i];$('picture').src=id+'.jpg';$('picture').alt=['Бег по ступеням','Гантели в зале','Занятие на коврике'][i];
 $('desc').textContent=min+' минут. '+desc;
}
[...$('options').children].forEach((b,i)=>b.onclick=()=>select(i));select(0);
const days=[];
for(let i=0;days.length<3;i++){
 const date=new Date();date.setDate(date.getDate()+i);date.setHours(8,0,0,0);
 if([1,3,5].includes(date.getDay()) && date>new Date())days.push(date)
}
function day(i){
 [...$('dates').children].forEach((b,j)=>b.setAttribute('aria-pressed',i===j));
 $('slots').replaceChildren();
 [8,13,19].forEach((hour,j)=>{
 const index=(i+j)%3,[name,,,minutes]=programs[index],date=new Date(days[i]);date.setHours(hour);
 const row=document.createElement('div');row.className='slot';
 row.innerHTML='<b>'+String(hour).padStart(2,'0')+':00</b><div>'+name+'<small>'+minutes+' минут</small></div><button>В календарь ＋</button>';
 row.querySelector('button').onclick=()=>download(date,name,minutes);
 $('slots').append(row)
 })
}
function download(date,name,min){
 const stamp=d=>d.toISOString().replace(/[-:]/g,'').split('.')[0]+'Z';
 const file=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//RITM//Training//RU','BEGIN:VEVENT','UID:'+date.getTime()+'@ritm.local','DTSTAMP:'+stamp(new Date()),'DTSTART:'+stamp(date),'DTEND:'+stamp(new Date(+date+min*60000)),'SUMMARY:РИТМ — '+name,'BEGIN:VALARM','TRIGGER:-PT30M','ACTION:DISPLAY','DESCRIPTION:Тренировка','END:VALARM','END:VEVENT','END:VCALENDAR',''].join('\r\n');
 const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([file],{type:'text/calendar'}));a.download=name+'.ics';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),10000)
}
days.forEach((date,i)=>{const b=document.createElement('button');b.textContent=date.toLocaleDateString('ru-RU',{weekday:'short',day:'numeric',month:'short'});b.onclick=()=>day(i);$('dates').append(b)});
$('pick').onclick=()=>day(selected);day(0);
