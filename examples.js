const scenes = [
 ['Главная','Каталог продуктов','Группы свёрнуты. Чтобы увидеть продукты, нужно открыть раздел.','Продукты сразу видны в таблице. Статус, код и версия доступны без перехода в карточку.'],
 ['Выбор продукта','Продукты в продаже','В раскрытом разделе похожие продукты расположены в нескольких рядах карточек.','Фильтр оставляет продукты в продаже. Выделенная строка и панель справа помогают проверить код и версию перед открытием.'],
 ['Начало формы','Создание · Основная информация','Начало длинной формы открывается в боковой панели.','Форма занимает отдельную страницу. Слева видны этапы, а подписи остаются над заполненными полями.'],
 ['Конец формы','Создание · Правила и ограничения','В нижней части формы повторяются пары «Да / Нет».','Условия собраны по смыслу. Подписи объясняют последствия выбора, а перед созданием можно проверить параметры.'],
 ['Карточка','Продукт создан','После сохранения открывается карточка с несколькими блоками настроек.','Статус и версия видны в заголовке. Список задач показывает, какие настройки остались до запуска.']
]
let scene=0
let after=false
const demoName='Конструктор ДСЖ № 16'
const pill=(text,kind='blue')=>'<span class="badge '+kind+'">'+text+'</span>'
const cta=text=>'<span class="cta">'+text+'</span>'

function productList(selected){
 const states=[
  ['В работе',1,'blue'],
  ['В продаже',99,'green'],
  ['На сопровождении',13,'service'],
  ['Обслуживание завершено',72,'gray']
 ]
 const totals=[['Все',states.reduce((sum,state)=>sum+state[1],0)],...states]
 const labels=totals.map(([name,count],i)=>`<b class="${i===(selected?2:0)?'active':''}">${name}<span>${count}</span></b>`)
 const filters=labels.slice(0,3).join('')+`
  <details class="retired">
   <summary>Сняты с продажи <span>${states[2][1]+states[3][1]}</span></summary>
   <div>${labels.slice(3).join('')}</div>
  </details>`
 const products=[demoName,'Защита семьи','Активный капитал','Семейный резерв','Будущее детей','Фонд здоровья']
 const rows=products.map((name,i)=>{
  const state=selected?1:[1,0,2,1,3,1][i]
  const [label,,color]=states[state]
  const status=state<2?pill(label,color):
   `<div class="retired-row">${pill('Снят с продажи',color)}<small>${label}</small></div>`
  return `<tr class="${selected&&!i?'picked':''}"><td><b>${name}</b></td><td>${['ДСЖ','НСЖ','ИСЖ'][i%3]}-0${16+i}</td><td>${i%3+1}.0</td><td>${status}</td><td>›</td></tr>`
 }).join('')
 return `<div class="line"><strong>Продукты</strong>${cta('＋ Создать продукт')}</div>
 <div class="filters">${filters}</div>
 <div class="split"><div class="sheet grow"><div class="line"><span class="box grow">⌕　Поиск по названию или коду</span><span class="box">Все типы　⌄</span></div>
 <table><thead><tr><th>Название ↑</th><th>Код</th><th>Версия</th><th>Статус</th><th></th></tr></thead><tbody>${rows}</tbody></table></div>
 ${selected?`<div class="sheet preview">${pill('В продаже','green')}<h3>${demoName}</h3>Код продукта<b>ДСЖ-016</b>Версия<b>1.0</b>Дата начала продаж<b>01.12.2026</b>${cta('Открыть карточку →')}</div>`:''}</div>`
}
function creation(rules){
 const steps=['Основная информация','Условия действия','Правила и ограничения','Проверка']
 const current=rules?2:0
 const fields=[['Название продукта *',demoName],['Код продукта *','ДСЖ-016'],['Версия','1.0'],['Тип продукта *','ДСЖ　⌄'],['Дата начала действия','01.12.2026']]
 const options=[['Расторжение договора','Клиент может прекратить договор досрочно'],['Индивидуальный тариф','Задаётся отдельно для каждого договора'],['Автопродление','Договор продлевается на следующий срок']]
 return `<div class="line"><strong>Создание продукта</strong><span class="saved">✓　Черновик сохранён</span></div>
 <div class="split"><div class="steps">${steps.map((s,i)=>`<div class="${i===current?'active':''}"><em>${i<current?'✓':i+1}</em>${s}</div>`).join('')}</div>
 <div class="sheet grow"><h3>${steps[current]}</h3>
 ${rules?options.map(([title,hint],i)=>`<div class="line rule"><div><b>${title}</b><small>${hint}</small></div><div class="toggle ${i?'off':''}"></div></div>`).join(''):
 '<div class="formgrid">'+fields.map(([label,value])=>`<div>${label}<div class="box">${value}</div></div>`).join('')+'</div>'}
 <div class="line actions"><b>${rules?'← Назад':'Сохранить и выйти'}</b>${cta(rules?'Проверить данные →':'Далее →')}</div></div></div>`
}
function productCard(){
 return `<div class="line"><strong>${demoName}</strong>${pill('В работе')}<b>Версия 1.0</b></div>
 <div class="success">✓　Продукт создан. Продолжите настройку, чтобы подготовить его к продаже.</div>
 <div class="split"><div class="sheet grow"><h3>Основная информация</h3>
 ${[['Код продукта','ДСЖ-016'],['Тип продукта','ДСЖ'],['Дата начала действия','01.12.2026'],['Автопродление','Нет']].map(([k,v])=>`<div class="line rule">${k}<b>${v}</b></div>`).join('')}
 </div><div class="sheet grow"><div class="line"><h3>Подготовка к продаже</h3><b>1 из 4</b></div>
 <div class="progress"></div><div class="tasks"><b class="saved">✓　Основная информация</b>○　Характеристики продукта<br>○　Программы страхования<br>○　Проверка параметров</div>${cta('Добавить характеристики →')}</div></div>`
}
const catalogHypothesis = `
 <div><dt>Наблюдение</dt><dd>На главной видны только группы и счётчики. Чтобы сравнить версии, аналитик раскрывает группы и просматривает карточки по очереди.</dd></div>
 <div><dt>Гипотеза</dt><dd>Если сразу показать продукты в таблице и сохранить счётчики по четырём статусам, аналитик быстрее найдёт нужную версию и реже перепутает продукты на сопровождении с теми, обслуживание которых завершено.</dd></div>
 <div><dt>Как проверить</dt><dd>Попросим аналитиков в обоих вариантах найти заданную версию снятого с продажи продукта, который ещё сопровождается. Сравним время до верного выбора и долю ошибочных открытий.</dd></div>
`
function showExamples(){
 const [label,title,beforeText,afterText]=scenes[scene]
 $('#screens').innerHTML=scenes.map(([name],i)=>`<button data-scene="${i}" aria-pressed="${i===scene}">${name}</button>`).join('')
 document.querySelectorAll('.comparison').forEach(el=>el.innerHTML=['Было','Стало'].map((name,i)=>`<button data-mode="${i}" aria-pressed="${!!i===after}">${name}</button>`).join(''))
 $('#screenTitle').textContent=$('#zoomTitle').textContent=title
 $('#counter').textContent=(scene+1)+' / 5'
 $('#note').textContent=after?afterText:beforeText
 $('#research').hidden=scene!==0
 $('#research').innerHTML=scene===0?catalogHypothesis:''
 $('#demoCounts').hidden=!after||scene>1
 $('[data-step="-1"]').innerHTML=$('[data-step="1"]').innerHTML=icon('right')
 $('#expand').innerHTML=icon('arrow')
 const content=scene<2?productList(scene===1):scene<4?creation(scene===3):productCard()
 const view=after?`<div class="mock" role="group" aria-label="Новый макет. ${title}"><div class="bar">${$('.brand').innerHTML}<span>Продукты</span><em>АА</em></div><div class="workspace">${content}</div></div>`:`<img src="examples/${scene+1}.png" alt="Исходный экран. ${label}">`
 document.querySelectorAll('.stage').forEach(el=>el.innerHTML=view)
}
document.addEventListener('click',e=>{
 document.querySelectorAll('.retired[open]').forEach(el=>{if(!el.contains(e.target))el.open=false})
 const button=e.target.closest('#examples button')
 if(!button)return
 const {mode,step,scene:index}=button.dataset
 if(button.id==='expand')return $('dialog').showModal()
 if(button.id==='closeZoom')return $('dialog').close()
 if(mode!==undefined)after=mode==='1'
 if(index!==undefined)scene=Number(index)
 if(step)scene=(scene+Number(step)+scenes.length)%scenes.length
 const parent=button.parentNode
 showExamples()
 if(!button.isConnected)parent.querySelector('[aria-pressed=true]').focus({preventScroll:true})
})
