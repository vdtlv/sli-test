const logoSource=typeof document==='undefined'?'logo.svg':new URL('../logo.svg',document.currentScript.src).href
// SB Sans files are only available in the local workspace and offline exports.
if(typeof document!=='undefined' && document.currentScript?.src &&
   (location.protocol==='file:' || ['localhost','127.0.0.1','[::1]'].includes(location.hostname))){
 const fonts=document.createElement('link')
 fonts.rel='stylesheet'
 fonts.href=new URL('../local-fonts.css',document.currentScript.src).href
 document.head.append(fonts)
}
function glyph(name,color='#56646d'){
 const d={
  add:'M12 4v16M4 12h16',right:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
  next:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
  sort:'M12 20V4m-6 6 6-6 6 6',check:'M4 12l5 5L20 6',
  pending:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0'
 }[name]
 return `<svg aria-hidden="true" class="glyph" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
}

const screenSizes=[[1458,795],[1509,795],[1452,795],[1509,792],[1449,792]]
const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('"','&quot;')
const btn=(act,t,c='',a='')=>`<button type="button" class="${c}" data-do="${act}" ${a}>${t}</button>`
const pick=(act,t,on)=>btn(act,t,on?'chosen':'',`aria-pressed="${on}"`)
const line=(a,b)=>`<div class="line">${a}${b}</div>`
const info=(k,v)=>line(`<small>${k}</small>`,`<b>${v}</b>`)
const statuses=['Все','В работе','В продаже','На сопровождении','Обслуживание завершено']
const kinds=['Все','ИСЖ','НСЖ','ДСЖ']
const badge=i=>`<span class="badge ${['','blue','green','service','gray'][i]}"><i></i>${i>2?'Снят с продажи · '+statuses[i].toLowerCase():statuses[i]}</span>`
const rows=[
 ['КДСЖ Товарный кредит',3,1],['КДСЖ ПК Конструктор_NEW (2026)',3,9],['Рассрочка в плюсе',2,1],['Финансовый щит здоровья',3,2],
 ['Конструктор ДСЖ ver 16',3,8],['Удобная страховка',3,3],['КДСЖ ПК Комфортная защита',3,3],['ДСЖ ПУ Страховка с выгодой',3,2]]
let products
const sampleProducts=()=>Array.from({length:195},(_,i)=>{
 const [name,type,v]=rows[i]||[['Защита семьи','Активный капитал','Семейный резерв','Будущее детей'][i%4]+' № '+i,i%3+1,i%5+1]
 return [name,kinds[type],i===4?'SBI_CLBUILDER_V16':'SBI_'+String(i+1).padStart(4,'0'),v+'.0',i<68?2:i===68?1:i<122?3:4]
})
const versions=p=>[[p[3],p[4]],...[1,2].filter(n=>parseInt(p[3])>n).map(n=>[(parseInt(p[3])-n)+'.0',n+2])]
function versionList(s){
 return versions(s.product).map(([v,status],i)=>pick('ver:'+i,`<b>Версия ${esc(v)}</b>${badge(status)}`,s.ver===i)).join('')
}
function productList(s){
 const filtered=products.filter(p=>(!s.type||p[1]===kinds[s.type])&&p.slice(0,4).join(' ').toLowerCase().includes(s.query.trim().toLowerCase()))
 const list=filtered.filter(p=>!s.status||p[4]===s.status)
 if(s.sort!=null)list.sort((a,b)=>s.dir*String(a[s.sort]).localeCompare(String(b[s.sort]),'ru',{numeric:true}))
 const start=s.page*8
 const filters=statuses.map((n,i)=>pick('status:'+i,(i>2?'Сняты с продажи · '+n.toLowerCase():n)+`<span>${i?filtered.filter(p=>p[4]===i).length:filtered.length}</span>`,s.status===i)).join('')
 const preview=s.preview?`<div class="sheet peek">${line('<small>Выбранный продукт</small>',btn('close','×','cross','aria-label="Закрыть"'))}
 <h3>${esc(s.product[0])}</h3>${info('Код',s.product[2])}${info('Тип',s.product[1])}${info('Дата создания','23.10.2025')}
 <h4>Версии продукта</h4><div class="versions">${versionList(s)}</div>${btn('open','Открыть продукт '+glyph('next','white'),'cta')}</div>`:''
 return line('<strong>Продукты</strong>',btn('new',glyph('add','white')+'Создать продукт','cta'))+
 `<div class="filters">${filters}</div><div class="split"><div class="sheet kinds"><h4>Тип продукта</h4>${kinds.map((t,i)=>pick('type:'+i,t,i===s.type)).join('')}</div>
 <div class="sheet grow"><table><thead><tr>${['Наименование','Тип','Код','Версия','Статус'].map((t,i)=>`<th>${btn('sort:'+i,t+(s.sort===i?s.dir===1?' ↑':' ↓':' ↕'))}</th>`).join('')}</tr></thead>
 <tbody>${list.slice(start,start+8).map(p=>`<tr data-do="row:${products.indexOf(p)}" class="${s.preview&&s.product===p?'chosen':''}"><td>${btn('row:'+products.indexOf(p),esc(p[0]))}</td><td>${esc(p[1])}</td><td>${esc(p[2])}</td><td>${esc(p[3])}</td><td>${badge(p[4])}</td></tr>`).join('')}</tbody></table>
 ${line(`<small>${list.length?`${start+1}–${Math.min(start+8,list.length)} из ${list.length}`:'Продуктов не найдено'}</small>`,`<div class="cluster">${btn('prev',glyph('back'),'outline',`aria-label="Назад" ${start?'':'disabled'}`)}${s.page+1} / ${Math.max(1,Math.ceil(list.length/8))}${btn('next',glyph('next'),'outline',`aria-label="Вперёд" ${start+8>=list.length?'':'disabled'}`)}</div>`)}</div>${preview}</div>`
}


const groups=['Основная информация','Условия страхования','Параметры по умолчанию','Правила оформления','Дополнительные настройки','Проверка данных']
// Подпись, тип элемента, значение, подсказка, индекс связанного переключателя
const fields=[
 [
 ['Наименование','text','','Например, «Защита семьи»'],
 ['Код','text','','Идентификатор продукта в системе'],
 ['Версия','number','1.0','Номер создаваемой версии'],
 ['Тип продукта',kinds.slice(1),''],
 ['Дата создания','date','2026-12-05']
 ],[
 ['Групповой полис'],['Инвестиционный полис'],['Обязательность застрахованного',null,'Да'],['Обязательность сегмента'],
 ['Признак продукта',['Массовый','Индивидуальный'],'Массовый'],['Кредитный продукт'],['Тип продукта для отчетности',['Страхование жизни','НС'],'Страхование жизни'],['Присутствует ДИД']
 ],[
 ['Валюта по умолчанию',['Российский рубль','Юань'],'Российский рубль'],['Банк по умолчанию (продавец)','text','ПАО СБЕРБАНК'],
 ['Страхователь по умолчанию для групповых полисов','text','ПАО СБЕРБАНК'],['Канал продаж по умолчанию',['Банк','Онлайн'],''],
 ['Период оплаты по умолчанию',['Единовременно','Ежемесячно'],'Единовременно'],['Присутствуют экстрапремии'],['Рассчитывать тариф для продукта в карточке полиса'],['Выкупные суммы для продукта']
 ],[
 ['Меняется застрахованный в убытках'],['Обязательность условий инвестирования'],['Проверять на уникальность застрахованного в групповом договоре'],['Разделять сумму с покрытия по рассрочкам'],
 ['Удалять групповые полисы после удаления индивидуальных',null,'Да','Вместе с индивидуальным полисом удалится связанный групповой.'],['Считать число полисов от числа групповых полисов'],['Полис по умолчанию оплачен',null,'Нет','Новый полис сразу получит отметку об оплате.'],['Допустимо создание нескольких экземпляров одного покрытия'],['Разрешено сохранять несколько программ в один групповой полис'],['Предоставление в банк']
 ],[
 ['Сдвиг даты релиза','number','','Количество дней относительно даты релиза'],['Отключить привязку к справочнику «Условия инвестирования»',null,'Нет'],
 ['Новая схема смены статусов у полиса','switch','Нет','Включите, чтобы указать дату перехода на новую схему.'],['Дата начала новой схемы смены статусов у полиса','date','','',2],
 ['Автоматизированный процесс «Не вступил в силу»','switch','Нет','Включите, чтобы задать дату запуска процесса.'],['Дата начала процесса «Не вступил в силу»','date','','',4]
 ]]
const defaults=()=>fields.map(g=>g.map(([,type,v])=>v??(type?'':'Нет')))
const visibleField=(s,g,f)=>f[4]==null||s.values[g][f[4]]==='Да'
function fieldError(s,g,i){
 const v=s.values[g][i].trim()
 if(!v&&(g===0||fields[g][i][4]!=null))return ['Введите наименование','Укажите код','Введите версию','Выберите тип продукта','Выберите дату'][g===0?i:4]
 if(!g&&i===2&&Number(v)<=0)return 'Версия должна быть больше нуля'
}
const checkLabels={
 'Обязательность застрахованного':'Требовать указания застрахованного',
 'Обязательность сегмента':'Требовать указания сегмента',
 'Присутствует ДИД':'Предусмотреть ДИД',
 'Присутствуют экстрапремии':'Предусмотреть экстрапремии',
 'Выкупные суммы для продукта':'Предусмотреть выкупные суммы',
 'Меняется застрахованный в убытках':'Разрешить смену застрахованного при урегулировании убытков',
 'Обязательность условий инвестирования':'Требовать указания условий инвестирования',
 'Проверять на уникальность застрахованного в групповом договоре':'Проверять уникальность застрахованного в групповом договоре',
 'Разделять сумму с покрытия по рассрочкам':'Распределять сумму покрытия по платежам рассрочки',
 'Считать число полисов от числа групповых полисов':'Рассчитывать число полисов по количеству групповых полисов',
 'Полис по умолчанию оплачен':'Считать новый полис оплаченным',
 'Допустимо создание нескольких экземпляров одного покрытия':'Разрешить несколько экземпляров одного покрытия',
 'Разрешено сохранять несколько программ в один групповой полис':'Разрешить несколько программ в одном групповом полисе',
 'Предоставление в банк':'Предоставлять данные в банк'
}
function selectWrap(control){
 return `<span class="select-wrap">${control}${glyph('down','currentColor')}</span>`
}
function param(s,g,f,i){
 const [label,type,,hint,dep]=f,v=s.values[g][i],id=g+'-'+i
 const err=s.errors&&fieldError(s,g,i)
 const attrs=`data-field="${id}" aria-label="${label}" aria-invalid="${!!err}" ${!g||dep!=null?'required':''}`
 if(!type)return `<label class="param check-option"><input type="checkbox" data-check="${id}" ${v==='Да'?'checked':''}><i aria-hidden="true">${glyph('check','white')}</i><span>${checkLabels[label]||label}${hint?`<small>${hint}</small>`:''}</span></label>`
 const control=type==='switch'?btn('toggle:'+i,'<i></i>','switch',`role="switch" aria-label="${label}" aria-checked="${v==='Да'}"`):
 Array.isArray(type)?selectWrap(`<select ${attrs}>${['',...type].map(t=>`<option value="${t}" ${v===t?'selected':''}>${t||'Выберите значение'}</option>`).join('')}</select>`):
 `<input ${attrs} type="${type}" value="${esc(v)}" ${type==='number'?'step="any"':''} placeholder="Введите значение">`
 return `<div class="param ${type==='switch'?'pair':''} ${(!g&&!i)||type==='switch'||dep!=null?'wide':''}"><div>${label}${!g||dep!=null?' *':''}${hint&&(type==='switch')?`<small>${hint}</small>`:''}</div>${control}${err?`<small class="invalid">${err}</small>`:type&&hint&&type!=='switch'?`<small>${hint}</small>`:''}</div>`
}
const displayValue=v=>esc(/^\d{4}-\d\d-\d\d$/.test(v)?v.split('-').reverse().join('.'):v||'не задано')
function formSection(s,g){
 const controls=[],checks=[],dependent=[]
 fields[g].forEach((f,i)=>{
  if(!visibleField(s,g,f))return
  const group=!f[1]?checks:f[1]==='switch'||f[4]!=null?dependent:controls
  group.push(param(s,g,f,i))
 })
 const heading=['','Условия полиса','Расчёт и выплаты'][g]
 const options=checks.length?`<div class="option-group wide">${heading?`<h4>${heading}</h4>`:''}<div class="option-grid">${checks.join('')}</div></div>`:''
 return `<div class="params">${controls.join('')}${options}${dependent.join('')}</div>`
}
function creation(s){
 const g=s.step
 const steps=groups.map((t,i)=>pick('step:'+i,`<em>${i+1}</em>${t}`,i===g)).join('')
 const review=fields.map((group,j)=>{
  const entries=group.map((f,i)=>visibleField(s,j,f)?[f[0],displayValue(s.values[j][i])]:null).filter(Boolean)
  const limit=[5,3,2,2,2][j]
  const more=entries.length>limit?btn('more:'+j,s.expanded[j]?'Свернуть':'Ещё '+(entries.length-limit)+' '+glyph('down'),'more'):''
  const text=entries.slice(0,s.expanded[j]?undefined:limit).map(([k,v])=>`${k} — <b>${v}</b>`).join(' &nbsp; · &nbsp; ')
  return `<div class="summary">${line(`<b>${groups[j]}</b>`,`<div class="cluster">${more}${btn('edit:'+j,'Изменить','linker')}</div>`)}<small>${text}</small></div>`
 }).join('')
 return line(`<strong>${s.editing?'Редактирование продукта':s.version?'Создание версии':'Создание продукта'}</strong>`,`<small>Шаг ${g+1} из 6</small>`)+`<div class="split formwrap"><div class="sheet rail"><h4>Разделы формы</h4>${steps}</div>
 <div class="sheet grow editor">${line(`<h3>${groups[g]}</h3>`,`<small>${g===5?'Проверьте значения перед сохранением':!g?'* Обязательные поля':g===4?'* Обязательно при включении':'Дополнительные параметры'}</small>`)}
 ${g===5?review:formSection(s,g)}
 <div class="foot">${line(btn(g?'back':'list',g?'Назад':'Отмена','outline'),`<div class="cluster">${g<4?btn('review','Перейти к проверке','linker'):''}${btn('continue',g===5?s.editing?'Сохранить изменения':s.version?'Создать версию':'Создать продукт':g===4?'Проверить данные':'Далее '+glyph('next','white'),'cta')}</div>`)}</div></div></div>`
}


function productCard(s){
 const [v,status]=versions(s.product)[s.ver],name=esc(s.product[0])
 const hasProgram=!s.product.data||s.product[2]==='SBI_CLBUILDER_V16'
 const tabs=['Обзор','Характеристики · 1','Программы · '+Number(hasProgram),'Шаблон реестра · 0/0','История версий']
 const block=(g,title,ids)=>`<div class="sheet">${line(`<h3>${title}</h3>`,btn('modify:'+g,'Редактировать','linker'))}${ids.map(i=>info(fields[g][i][0],displayValue(s.values[g][i]))).join('')}</div>`
 const overview=`<div class="overview">${block(0,'Основные сведения',[1,3,4])}${block(1,'Условия страхования',[0,1,2,3,4])}${block(2,'Финансовые параметры',[0,4,1,5])}${block(3,'Правила оформления',[6,3,9])}</div>`
 const body=[overview,info('Признак продукта',esc(s.values[1][4])),hasProgram?'Защита жизни заемщика (возраст Застрахованного до 75 лет, ВП ФЛ) вер. 1':'Программы пока не добавлены',info('Количество полей выбрано / всего','0 / 0'),`<div class="versions">${versionList(s)}</div>`][s.tab]
 return line(`<div class="cluster"><strong>${name}</strong>${badge(status)}</div>`,`<div class="cluster">${status===2?btn('remove','Снять с продажи','outline risky'):''}${btn('version',glyph('add','white')+'Создать новую версию','cta')}</div>`)+
 `<div class="meta">Версия ${esc(v)} &nbsp; · &nbsp; ${esc(s.product[2])}</div>
 <div class="filters">${tabs.map((t,i)=>pick('tab:'+i,t,s.tab===i)).join('')}</div>${s.tab?`<div class="sheet"><h3>${tabs[s.tab]}</h3>${body}</div>`:body}
 ${s.modal?`<div class="veil"><div class="sheet" role="alertdialog" aria-label="Снять с продажи?"><h3>Снять с продажи?</h3><b>${name} · Версия ${esc(v)}</b><p>После подтверждения продукт станет недоступен для оформления новых договоров.</p><small>Демонстрация. Данные в сервисе не изменятся.</small>${line(btn('cancel','Отмена','outline'),btn('confirm','Снять с продажи','cta red'))}</div></div>`:''}`
}
function loadProduct(s){
 const p=s.product
 s.values=p.data?structuredClone(p.data):defaults()
 s.values[0]=[p[0],p[2],versions(p)[s.ver][0],p[1],p.data?.[0][4]||'2025-10-23']
 if(!p.data){s.values[1][0]='Да';s.values[1][2]='Нет'}
 s.mode='card';s.tab=0
}
function demoBody(s){
 const searchBar=`<div class="bar-search"><input aria-label="Поиск продуктов" placeholder="Поиск" value="${esc(s.query)}" data-query><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#56646d" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></div>`
 return `<div class="bar"><img class="sber-logo" src="${logoSource}" alt="СберСтрахование жизни">${s.mode==='list'?searchBar:btn('list','К списку продуктов','bar-back')}<div class="profile"><b>АА</b>${glyph('down')}</div></div><div class="workspace">${s.mode==='list'?productList(s):s.mode==='form'?creation(s):productCard(s)}</div>`
}
let demo
function screenMarkup(index,title,variant=''){
 const [w,h]=screenSizes[index]
 products=sampleProducts()
 const s=demo={expanded:[],type:0,status:index===1?2:0,query:'',page:0,preview:index===1,product:products[4],ver:0,mode:index<2?'list':'form',values:defaults(),step:index===3?4:0}
 if(index===4)loadProduct(s)
 if(index===3||variant)s.values[0]=['Защита семьи','SBI_FAMILY','1.0','НСЖ','2026-12-05']
 if(variant==='errors'){s.step=0;s.values[0][1]='';s.values[0][3]='';s.errors=true}
 if(variant==='dependent'){s.step=4;s.values[4][2]='Да';s.values[4][3]='2027-01-01'}
 if(variant==='checks')s.step=3
 if(variant==='review')s.step=5
 return `<div class="mock" style="min-height:${Math.round(1440*h/w)}px" role="group" aria-label="Новый макет. ${esc(title)}">${demoBody(s)}</div>`
}
function demoAction(s,action){
 const [cmd,a]=action.split(':'),i=Number(a)
 if(s.modal&&!['cancel','confirm'].includes(cmd))return
 switch(cmd){
 case 'type':case 'status':s[cmd]=i;s.page=0;s.preview=false;break
 case 'sort':s.dir=s.sort===i?-s.dir:1;s.sort=i;s.page=0;break
 case 'prev':s.page--;s.preview=false;break
 case 'next':s.page++;s.preview=false;break
 case 'row':s.product=products[i];s.preview=true;s.ver=0;break
 case 'close':s.preview=false;break
 case 'ver':s.ver=i;if(s.mode==='card')loadProduct(s);break
 case 'list':s.mode='list';s.preview=false;break
 case 'open':loadProduct(s);break
 case 'tab':s.tab=i;break
 case 'remove':s.modal=true;break
 case 'cancel':s.modal=false;break
 case 'confirm':s.product[4]=3;s.modal=false;s.status=0;s.page=0;break
 case 'new':case 'version':case 'modify':
  s.version=cmd==='version';s.editing=cmd==='modify'
  if(s.version)s.values[0][2]=(parseInt(s.product[3])+1)+'.0'
  if(cmd==='new')s.values=defaults()
  s.mode='form';s.step=i||0;s.errors=false;break
 case 'toggle':s.values[s.step][i]=s.values[s.step][i]==='Да'?'Нет':'Да';break
 case 'more':s.expanded[i]=!s.expanded[i];break
 case 'back':s.step--;break
 case 'step':case 'edit':case 'continue':case 'review':{
  const target=cmd==='review'?5:cmd==='continue'?s.step+1:i
  if(target>=5||cmd==='continue'){
   const invalid=fields.findIndex((group,g)=>(target>=5||g===s.step)&&group.some((f,j)=>visibleField(s,g,f)&&fieldError(s,g,j)))
   if(invalid>=0){s.step=invalid;s.errors=true;break}
  }
  s.errors=false
  if(target<6){s.step=target;break}
  const [name,code,v,type]=s.values[0]
  const p=[name,type,code,v,s.editing?s.product[4]:1]
  p.data=structuredClone(s.values)
  if(s.editing)Object.assign(s.product,p)
  else {products.unshift(p);s.product=p}
  s.ver=0;s.status=s.type=s.page=0;s.query='';loadProduct(s)
 }
 }
}
if(typeof document!=='undefined'){
 const redraw=()=>document.querySelectorAll('.stage .mock,.canvas .mock').forEach(el=>el.innerHTML=demoBody(demo))
 document.addEventListener('click',e=>{
  const control=e.target.closest('.mock [data-do]')
  if(!control)return
  const root=control.closest('.mock')
  demoAction(demo,control.dataset.do)
  redraw()
  root.querySelector('.veil button,[aria-invalid=true]')?.focus({preventScroll:true})
 })
 document.addEventListener('input',e=>{
  const el=e.target
  if(!el.closest('.mock'))return
  if(el.hasAttribute('data-query')){
   demo.query=el.value;demo.page=0;demo.preview=false
   document.querySelectorAll('.mock .workspace').forEach(w=>w.innerHTML=productList(demo))
   document.querySelectorAll('[data-query]').forEach(input=>{if(input!==el)input.value=el.value})
  }
  if(el.dataset.check){
   const [g,i]=el.dataset.check.split('-').map(Number)
   demo.values[g][i]=el.checked?'Да':'Нет'
   document.querySelectorAll(`[data-check="${el.dataset.check}"]`).forEach(input=>input.checked=el.checked)
  }
  if(el.dataset.field){
   const [g,i]=el.dataset.field.split('-').map(Number)
   demo.values[g][i]=el.value
   document.querySelectorAll(`[data-field="${el.dataset.field}"]`).forEach(input=>{
    if(input!==el)input.value=el.value
    if(!fieldError(demo,g,i)){input.setAttribute('aria-invalid','false');input.closest('.param').querySelector('.invalid')?.remove()}
   })
  }
 })
 document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&demo?.modal&&document.querySelector('.mock .veil')){e.preventDefault();demo.modal=false;redraw()}
 })
}
if(typeof module!=='undefined'&&module.exports)module.exports={screenMarkup,screenSizes,glyph}
