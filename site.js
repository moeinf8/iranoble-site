{
const $=id=>document.getElementById(id), fa=n=>n.toLocaleString('fa-IR');
const norm=s=>s.replace(/ي/g,'ی').replace(/ك/g,'ک').replace(/[أإآ]/g,'ا').replace(/\u200c/g,' ')
  .replace(/[۰-۹]/g,d=>'۰۱۲۳۴۵۶۷۸۹'.indexOf(d)).replace(/[٠-٩]/g,d=>'٠١٢٣٤٥٦٧٨٩'.indexOf(d)).toLowerCase();
// norm replaces characters one for one, so match positions hold in the original title
const rows=Object.fromEntries(Object.entries(BANK).map(([k,v])=>[k,[...new Set(v)].map(t=>[t,norm(t)])]));
const names={petition:'دادخواست',law:'قانون',brief:'لایحه',contract:'قرارداد',notice:'اظهارنامه'};
const tabs=[...document.querySelectorAll('#kinds button')], MAX=matchMedia('(max-width:640px)').matches?5:8;
let kind='petition';
function item(title,words){
  const li=document.createElement('li'), n=norm(title), hit=new Array(title.length).fill(false);
  for(const w of words) for(let i=n.indexOf(w);i>-1;i=n.indexOf(w,i+w.length)) hit.fill(true,i,i+w.length);
  for(let i=0;i<title.length;){
    let j=i; while(j<title.length&&hit[j]===hit[i]) j++;
    const el=hit[i]?document.createElement('mark'):null, text=title.slice(i,j);
    if(el){el.textContent=text;li.append(el)} else li.append(text);
    i=j;
  }
  return li;
}
function draw(pick){
  const words=norm($('q').value).split(/\s+/).filter(Boolean), found={};
  for(const k in rows) found[k]=words.length?rows[k].filter(r=>words.every(w=>r[1].includes(w))):rows[k];
  if(pick&&!found[kind].length) kind=Object.keys(names).find(k=>found[k].length)||kind;
  for(const b of tabs){b.querySelector('b').textContent=fa(found[b.dataset.k].length);b.setAttribute('aria-pressed',b.dataset.k===kind)}
  const list=found[kind], shown=list.slice(0,MAX);
  $('results').replaceChildren(...shown.map(r=>item(r[0],words)));
  $('count').textContent=!list.length?'عنوانی با این عبارت پیدا نشد. واژهٔ کوتاه‌تری بنویسید.'
    :list.length>MAX?`${fa(MAX)} عنوان از ${fa(list.length)} مورد در «${names[kind]}»`:`${fa(list.length)} عنوان در «${names[kind]}»`;
}
for(const w of ['چک','مهریه','تخلیه','سرقفلی']){
  const b=document.createElement('button'); b.type='button'; b.textContent=w;
  b.onclick=()=>{$('q').value=w;draw(true)}; $('try').append(b);
}
for(const b of tabs) b.onclick=()=>{kind=b.dataset.k;draw()};
$('q').oninput=()=>draw(true);
$('searchForm').onsubmit=e=>e.preventDefault();
$('q').value='چک'; draw(true);

const days={'۱۰':['gavel','فردا، ۹:۳۰','رسیدگی شعبهٔ ۱۲ حقوقی','موکل: سامان کریمی'],'۱۱':['bell-ringing','جمعه ۱۱ دی','مهلت تجدیدنظر','مطالبهٔ وجه چک'],
'۱۲':['chats-circle','شنبه ۱۲ دی، ۱۷:۰۰','جلسه با موکل','بررسی قرارداد اجاره'],'۱۳':['bell-ringing','یکشنبه ۱۳ دی','مهلت رفع نقص','دعوای تخلیه'],'۱۴':['users-three','دوشنبه ۱۴ دی، ۱۰:۰۰','جلسهٔ کارشناسی','ارزیابی ملک']};
const note=$('dayNote'), dayButtons=[...document.querySelectorAll('.cal button')];
function pick(b){
  const [icon,when,title,sub]=days[b.dataset.d];
  note.querySelector('use').setAttribute('href','#i-'+icon);
  note.querySelector('span').textContent=when; note.querySelector('b').textContent=title; note.querySelector('i').textContent=sub;
  for(const x of dayButtons) x.setAttribute('aria-pressed',x===b);
}
for(const b of dayButtons) b.onclick=()=>pick(b);
pick(dayButtons[0]);
const menu=document.querySelector('.menu');
menu.onclick=e=>{if(e.target.closest('a')) menu.open=false};
document.addEventListener('click',e=>{if(!menu.contains(e.target)) menu.open=false});
document.addEventListener('keydown',e=>{if(e.key==='Escape') menu.open=false});
}
