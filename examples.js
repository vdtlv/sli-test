const scenes = [
 ['Главная','Каталог продуктов','Группы свёрнуты. Чтобы увидеть продукты, нужно открыть раздел.','Продукты сразу видны в таблице. Статус, код и версия доступны без перехода в карточку.'],
 ['Выбор продукта','Продукты в продаже','В раскрытом разделе похожие продукты расположены в нескольких рядах карточек.','Фильтр оставляет продукты в продаже. Выделенная строка и панель справа помогают проверить код и версию перед открытием.'],
 ['Начало формы','Создание · Основная информация','Начало длинной формы открывается в боковой панели.','Форма занимает отдельную страницу. Слева видны этапы, а подписи остаются над заполненными полями.'],
 ['Конец формы','Создание · Дополнительные настройки','В нижней части формы повторяются пары «Да / Нет».','Условия собраны по смыслу. Подписи объясняют последствия выбора, а перед созданием можно проверить параметры.'],
 ['Карточка','Карточка продукта','После сохранения открывается карточка с несколькими блоками настроек.','Статус и версия видны в заголовке. Данные сгруппированы по назначению. Снятие с продажи требует подтверждения.']
]
let scene=0
let after=false
let variant=''
const scaleStages=new ResizeObserver(entries=>{
 for(const {target,contentRect} of entries)if(contentRect.width)target.style.setProperty('--scale',contentRect.width/1440)
})
document.querySelectorAll('.stage').forEach(el=>scaleStages.observe(el))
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
 const cards=hypothesisCards(scene)
 $('#related').innerHTML=`<div class="hyp-header"><h2>Гипотезы экрана</h2><span>${cards.length}</span><a href="#hypotheses">Все гипотезы ${icon('right')}</a></div>${cards.join('')}`
 $('#test-plan').hidden=scene!==0
 $('#research').innerHTML=scene===0?catalogHypothesis:''
 $('#demoCounts').hidden=!after
 $('#demoCounts').textContent=scene<2?'Демо · Счётчики взяты из задания. Часть продуктов, кодов и история версий добавлены для примера.':scene===4?'Демо · История версий и последствия снятия с продажи требуют проверки с командой продукта.':'Демо · Обязательность полей, варианты значений и зависимости настроек требуют проверки с аналитиками.'
 $('#variants').hidden=!after||![2,3].includes(scene)
 $('#variants').innerHTML=[['','Исходное состояние'],['errors','Ошибки заполнения'],['checks','Правила оформления'],['dependent','Зависимые поля'],['review','Проверка данных']].map(([id,label])=>`<button data-variant="${id}" aria-pressed="${variant===id}">${label}</button>`).join('')
 if(after&&variant)$('#screenTitle').textContent=$('#zoomTitle').textContent=$('#variants [aria-pressed=true]').textContent
 $('[data-step="-1"]').innerHTML=$('[data-step="1"]').innerHTML=icon('right')
 $('#expand').innerHTML=icon('arrow')
 const [w,h]=screenSizes[scene]
 const page=$('#openScreen')
 page.hidden=!after
 page.href='screens/'+(scene+1)+'.html'+(variant?'?state='+variant:'')
 page.innerHTML='Открыть макет · 1440 × '+Math.round(1440*h/w)+' '+icon('arrow')
 const view=after?screenMarkup(scene,title,variant):`<img src="examples/${scene+1}.png?v=3x" alt="Исходный экран. ${label}">`
 document.querySelectorAll('.stage').forEach(el=>el.innerHTML=view)
}
document.addEventListener('click',e=>{
 const button=e.target.closest('#examples button')
 if(!button||button.closest('.mock'))return
 const {mode,step,scene:index}=button.dataset
 if(button.id==='expand')return $('dialog').showModal()
 if(button.id==='closeZoom')return $('dialog').close()
 if(mode!==undefined)after=mode==='1'
 if(index!==undefined)scene=Number(index)
 if(step)scene=(scene+Number(step)+scenes.length)%scenes.length
 if(index!==undefined||step)variant=''
 if(button.hasAttribute('data-variant'))variant=button.dataset.variant
 history.replaceState(null,'','#examples/'+(scene+1)+(after?'/after'+(variant?'/'+variant:''):''))
 const parent=button.parentNode
 showExamples()
 if(!button.isConnected)parent.querySelector('[aria-pressed=true]').focus({preventScroll:true})
})
