const logoSource=typeof document==='undefined'?'logo.svg':new URL('../logo.svg',document.currentScript.src).href
function glyph(name,color='#56646d'){
 const d={
  add:'M12 4v16M4 12h16',right:'M9 6l6 6-6 6',down:'M6 9l6 6 6-6',
  next:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
  sort:'M12 20V4m-6 6 6-6 6 6',check:'M4 12l5 5L20 6',
  pending:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0'
 }[name]
 return `<svg aria-hidden="true" class="glyph" xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`
}
const demoName='Конструктор ДСЖ № 16'
const pill=(text,kind='blue')=>'<span class="badge '+kind+'">'+text+'</span>'
const cta=text=>'<span class="cta">'+text+'</span>'

function productList(selected,active=selected?2:0){
 const states=[
  ['В работе',1,'blue'],
  ['В продаже',99,'green'],
  ['На сопровождении',13,'service'],
  ['Обслуживание завершено',72,'gray']
 ]
 const totals=[['Все',states.reduce((sum,state)=>sum+state[1],0)],...states]
 const filters=totals.map(([name,count],i)=>{
  const label=i<3?name:'Сняты с продажи · '+name.toLowerCase()
  return `<button type="button" data-status="${i}" aria-pressed="${i===active}" class="${i===active?'active':''}">${label}<span>${count}</span></button>`
 }).join('')
 const preview=selected && active===2
 const products=[demoName,'Защита семьи','Активный капитал','Семейный резерв','Будущее детей','Фонд здоровья']
 const rows=products.map((name,i)=>{
  const state=active===2?1:[1,0,2,1,3,1][i]
  if(active && state!==active-1)return ''
  const [label,,color]=states[state]
  const status=pill(state<2?label:'Снят с продажи · '+label.toLowerCase(),color)
  return `<tr class="${preview&&!i?'picked':''}"><td><b>${name}</b></td><td>${['ДСЖ','НСЖ','ИСЖ'][i%3]}-0${16+i}</td><td>${i%3+1}.0</td><td>${status}</td><td>${glyph('right')}</td></tr>`
 }).join('')
 return `<div class="line"><strong>Продукты</strong>${cta(glyph('add','white')+' Создать продукт')}</div>
 <div class="filters" data-preview="${selected}">${filters}<span class="type-filter">Все типы ${glyph('down')}</span></div>
 <div class="split"><div class="sheet grow">
 <table><thead><tr><th>Название ${glyph('sort')}</th><th>Код</th><th>Версия</th><th>Статус</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
 ${preview?`<div class="sheet preview">${pill('В продаже','green')}<h3>${demoName}</h3>Код продукта<b>ДСЖ-016</b>Версия<b>1.0</b>Дата начала продаж<b>01.12.2026</b>${cta('Открыть карточку' + glyph('next','white'))}</div>`:''}</div>`
}
function creation(rules){
 const steps=['Основная информация','Условия действия','Правила и ограничения','Проверка']
 const current=rules?2:0
 const fields=[['Название продукта *',demoName],['Код продукта *','ДСЖ-016'],['Версия','1.0'],['Тип продукта *','ДСЖ '+glyph('down')],['Дата начала действия','01.12.2026']]
 const options=[['Расторжение договора','Клиент может прекратить договор досрочно'],['Индивидуальный тариф','Задаётся отдельно для каждого договора'],['Автопродление','Договор продлевается на следующий срок']]
 return `<div class="line"><strong>Создание продукта</strong><span class="saved">${glyph('check','#087966')} Черновик сохранён</span></div>
 <div class="split"><div class="steps">${steps.map((s,i)=>`<div class="${i===current?'active':''}"><em>${i<current?glyph('check','#087966'):i+1}</em>${s}</div>`).join('')}</div>
 <div class="sheet grow"><h3>${steps[current]}</h3>
 ${rules?options.map(([title,hint],i)=>`<div class="line rule"><div><b>${title}</b><small>${hint}</small></div><div class="toggle ${i?'off':''}"></div></div>`).join(''):
 '<div class="formgrid">'+fields.map(([label,value])=>`<div>${label}<div class="box">${value}</div></div>`).join('')+'</div>'}
 <div class="line actions"><b>${rules?glyph('back','#087966')+' Назад':'Сохранить и выйти'}</b>${cta((rules?'Проверить данные':'Далее') + glyph('next','white'))}</div></div></div>`
}
function productCard(){
 return `<div class="line"><strong>${demoName}</strong>${pill('В работе')}<b>Версия 1.0</b></div>
 <div class="success">${glyph('check','#087966')} Продукт создан. Продолжите настройку, чтобы подготовить его к продаже.</div>
 <div class="split"><div class="sheet grow"><h3>Основная информация</h3>
 ${[['Код продукта','ДСЖ-016'],['Тип продукта','ДСЖ'],['Дата начала действия','01.12.2026'],['Автопродление','Нет']].map(([k,v])=>`<div class="line rule">${k}<b>${v}</b></div>`).join('')}
 </div><div class="sheet grow"><div class="line"><h3>Подготовка к продаже</h3><b>1 из 4</b></div>
 <div class="progress"></div><div class="tasks"><b class="saved">${glyph('check','#087966')} Основная информация</b>${glyph('pending')} Характеристики продукта<br>${glyph('pending')} Программы страхования<br>${glyph('pending')} Проверка параметров</div>${cta('Добавить характеристики' + glyph('next','white'))}</div></div>`
}

const screenSizes=[[486,265],[503,265],[484,265],[503,264],[483,264]]
function screenMarkup(scene,title){
 const content=scene<2?productList(scene===1):scene<4?creation(scene===3):productCard()
 return `<div class="mock" role="group" aria-label="Новый макет. ${title}"><div class="bar"><img class="sber-logo" src="${logoSource}" alt="СберСтрахование жизни">${scene<2?'<div class="bar-search">Поиск<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#56646d" stroke-width="2"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg></div>':'<div class="bar-back">К списку продуктов</div>'}<div class="profile"><b>АА</b>${glyph('down')}</div></div><div class="workspace">${content}</div></div>`
}

if(typeof module!=='undefined' && module.exports)module.exports={screenMarkup,screenSizes,glyph}

if(typeof document!=='undefined')document.addEventListener('click',event=>{
 const button=event.target.closest('[data-status]')
 if(!button)return
 const active=Number(button.dataset.status)
 const selected=button.closest('.filters').dataset.preview==='true'
 const workspace=button.closest('.workspace')
 workspace.innerHTML=productList(selected,active)
 workspace.querySelector('[data-status="'+active+'"]').focus({preventScroll:true})
})
