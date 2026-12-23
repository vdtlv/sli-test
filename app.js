const paths = {
 search:'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 list:'M4 5h16M4 12h16M4 19h16',menu:'M3 5h18M3 12h18M3 19h18',
 right:'M9 6l6 6-6 6',arrow:'M6 18 18 6M6 6h12v12',
 moon:'M20 15A9 9 0 0 1 9 3a9 9 0 1 0 11 12Z',
 sun:'M17 12a5 5 0 1 0-10 0 5 5 0 1 0 10 0M12 1v2m0 18v2M1 12h2m18 0h2M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2',
 buttons:'M4 15Q2 15 2 13V7Q2 5 4 5H20Q22 5 22 7V13Q22 15 20 15M10 10l3 11 2-5 5-2z',
 fields:'M8 6H3v12h5m8-12h5v12h-5M10 3h4m-2 0v18m-2 0h4',
 choice:'M21 12a9 9 0 1 1-9-9q2 0 4 1M8 11l4 4L21 5',
 badges:'M3 4h9l9 9-8 8L3 11zM8 8h.1',
 alerts:'M4 17h16l-2-3V9a6 6 0 0 0-12 0v5zM10 20q2 2 4 0',
 tabs:'M3 4h18v16H3zM3 10h18M10 4v6',
 colors:'M12 3a9 9 0 1 0 0 18c5 0-2-7 5-7 7 0 4-11-5-11ZM7 11h.5M11 7h.5M16 9h.5',
 type:'M3 20 10 4l7 16M6 14h8m2 0q5-3 5 1v5m0-4q-7 0-4 4h4',
 sizes:'M3 9h18v8H3zM7 9v4m5-4v2m5-2v4',
 plus:'M12 4v16M4 12h16',check:'M4 12l5 5L20 6',info:'M21 12a9 9 0 1 0-18 0 9 9 0 1 0 18 0M12 11v5m0-9v.5'
}
const $ = selector => document.querySelector(selector)
const icon = key => '<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[key]+'"/></svg>'

const items = {
 ...library(paths,icon),
 badges:['Статусы','Название статуса дублирует значение цвета.',`
 <span class="badge blue">В работе</span><span class="badge green">В продаже</span><span class="badge service">Снят с продажи · на сопровождении</span><span class="badge gray">Снят с продажи · обслуживание завершено</span>`],
 tabs:['Вкладки','Переключайте разделы одной карточки без перехода на новую страницу.',`
 <div class="switcher">${['Продукт','Версии','Программы'].map((s,i)=>'<button aria-pressed="'+(i===0)+'">'+s+'</button>').join('')}</div><small id="panel">Защита семьи</small>`],
 alerts:['Уведомления','Короткое сообщение подтверждает результат действия.',`<div class="notice green">${icon('check')}Изменения сохранены</div>`,`<div class="notice blue">${icon('info')}Осталось заполнить два поля</div>`],
}
document.querySelectorAll('[data-i]').forEach(el=>el.innerHTML=icon(el.dataset.i))
paths.examples='M3 5h18v14H3zM12 5v14M6 9h3m6 0h3'
const foundations=['brand','colors','type','columns','sizes','radius','depth','icons']
const components=['buttons','fields','select','date','choice','radio','switches','badges','tooltip','tabs','alerts']
const patterns=['group','section','steps','validation','actions','modal']
const keys=[...components,...patterns,...foundations]
const link=(id,title,key=id)=>'<a href="#'+id+'">'+icon(key)+title+'</a>'
const group=(name,ids)=>'<small>'+name+'</small>'+ids.map(id=>link(id,items[id][0])).join('')
paths.hypotheses='M9 18h6m-5 3h4M9 15c0-2-4-3-4-7a7 7 0 1 1 14 0c0 4-4 5-4 7z'
$('nav').innerHTML=link('examples','Примеры')+link('hypotheses','Гипотезы')+
 '<details id="design"><summary>'+icon('brand')+'Дизайн-система'+icon('down')+'</summary>'+
 link('overview','Обзор','grid')+group('Основы',foundations)+group('Компоненты',components)+group('Паттерны',patterns)+'</details>'
const search=$('.search input')
function render(){
 const [id='examples',screen]=(location.hash.slice(1)||'examples').split('/')
 const query=search.value.toLowerCase().trim()
 const detail=!query && keys.includes(id)
 const examples=!query && id==='examples'
 const audit=!query && id==='hypotheses'
 const system=!examples&&!audit&&!query
 $('#design').open=system
 $('#examples').hidden=!examples
 $('#hypotheses').hidden=!audit&&!query
 $('.page').classList.toggle('search-results',!!query)
 $('#catalog').hidden=$('.heading').hidden=examples||audit
 if(examples){
  if(/^[1-5]$/.test(screen)){scene=Number(screen)-1;after=location.hash.split('/')[2]==='after';variant=location.hash.split('/')[3]||''}
  showExamples()
 }
 if(audit||query)showHypotheses(query)
 $('.heading').classList.toggle('single',detail)
 const title=examples?'Примеры':audit?'Гипотезы':query?'Результаты поиска':detail?items[id][0]:'Обзор'
 $('#crumb').textContent=title
 $('.heading h2').textContent=detail||query?title:'Компоненты'
 $('.hero').hidden=!system||detail
 $('.seg').hidden=detail
 document.querySelectorAll('nav a').forEach(a=>a.toggleAttribute('aria-current',!query && a.hash==='#'+(detail||examples||audit?id:'overview')))
 if(examples||audit){
  $('#catalog').replaceChildren()
  return
 }
 const matches=keys.filter(k=>query?(k+" "+items[k].join(" ").replace(/<[^>]*>/g," ")).toLowerCase().includes(query):detail?k===id:true)
 $('#catalog').classList.toggle('detail',detail)
 if(query&&!matches.length&&!$('#hypotheses').hidden){
  $('#catalog').replaceChildren()
  $('#catalog').hidden=$('.seg').hidden=true
  return
 }
 $('#catalog').innerHTML=matches.map(k=>{
 const [name,desc,example,more]=items[k]
 return (!query&&!detail&&k==='brand'?'<h2>Основы</h2>':!query&&!detail&&k==='group'?'<h2>Паттерны</h2>':'')+'<article class="'+k+'">'+(detail?'<p>'+desc+'</p>':'<a href="#'+k+'">'+name+icon('arrow')+'</a>')+'<div class="sample">'+example+'</div>'+(detail&&more?'<div class="sample">'+more+'</div>':'')+'</article>'
 }).join('')||'<p>Ничего не найдено. Попробуйте «Кнопки» или «Статусы».</p>'
}
function reset(){search.value='';document.body.classList.remove('open');render();window.scrollTo(0,0)}
window.onhashchange=reset
search.oninput=()=>{render();window.scrollTo(0,0)}
search.onkeydown=e=>{if(e.key==='Enter'){document.body.classList.remove('open');search.blur()}}
document.onkeydown=e=>{
 if($('dialog[open]'))return
 if(e.key==='Escape'){
  if($('.hint[aria-expanded=true]'))$('.hint').setAttribute('aria-expanded','false')
  else if(search.value||document.body.classList.contains('open'))reset()
 }
 if(e.key==='/' && !e.target.matches('input,textarea,select')){e.preventDefault();document.body.classList.add('open');search.focus()}
}
let timer
function notify(msg){
 $('#toast').textContent=msg
 clearTimeout(timer)
 timer=setTimeout(()=>$('#toast').textContent='',2200)
}
document.onclick=async e=>{
 if(e.target.closest('.mock'))return
 const a=e.target.closest('a')
 if(a && a.hash===location.hash)reset()
 if(e.target.closest('#menu,#shade'))document.body.classList.toggle('open')
 const b=e.target.closest('button')
 if(!b?.closest('.hint'))$('.hint')?.setAttribute('aria-expanded','false')
 if(!b)return
 if(b.matches('.hint'))b.setAttribute('aria-expanded',b.getAttribute('aria-expanded')!=='true')
 if(b.hasAttribute('data-load')){
  b.disabled=true
  b.innerHTML='<i class="loader"></i>Сохраняем'
  setTimeout(()=>{b.textContent='Сохранить';b.disabled=false;if(b.isConnected)notify('Демо · Изменения сохранены')},950)
 }
 if(b.hasAttribute('data-confirm')){
  const remove=b.matches('.danger')
  $('#confirmTitle').textContent=remove?'Удалить черновик?':'Выйти без сохранения?'
  $('#confirmAction').textContent=remove?'Удалить':'Выйти'
  $('#confirm').showModal()
 }
 if(b.closest('.stepbar')){
  const bar=b.parentElement
  const idx=[...bar.children].indexOf(b)
  for(const tab of bar.children)tab.setAttribute('aria-pressed',tab===b)
  ;[...bar.parentElement.children].slice(1).forEach((el,i)=>el.hidden=i!==idx)
  const root=bar.parentElement
  root.querySelector('output').textContent=(root.querySelector('input').value.trim()||'Название не указано')+' · '+root.querySelector('select').value
 }
 if(b.dataset.msg)notify('Демо · '+b.dataset.msg)
 if(b.dataset.color){
 try{await navigator.clipboard.writeText(b.dataset.color);notify('Скопировано '+b.dataset.color)}
 catch{notify(b.dataset.color)}
 }
 if(b.closest('.switcher')){
 const tabs=[...b.parentNode.children]
 tabs.forEach(t=>t.setAttribute('aria-pressed',t===b))
 $('#panel').textContent=['Защита семьи','Версия 1.0','Страхование жизни'][tabs.indexOf(b)]
 }
 if(b.closest('.seg'))layout(b.dataset.i)
 if(b.id==='theme')theme(!document.body.classList.contains('dark'))
}
function layout(mode){
 $('#catalog').classList.toggle('rows',mode==='list')
 document.querySelectorAll('.seg button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.i===mode))
}
function theme(dark){
 document.body.classList.toggle('dark',dark)
 $('#theme').innerHTML=icon(dark?'sun':'moon')
}
$('#confirm').onclose=e=>{if(e.target.returnValue==='ok')notify('Демо · Действие подтверждено')}
document.addEventListener('change',e=>{
 if(e.target.matches('[data-reveal]'))e.target.parentElement.nextElementSibling.hidden=!e.target.checked
})
document.addEventListener('submit',e=>{
 if(!e.target.matches('.validate'))return
 e.preventDefault()
 const input=e.target.querySelector('input')
 const valid=input.checkValidity()
 input.setAttribute('aria-invalid',!valid)
 $('#feedback').textContent=valid?'Ставка указана верно':'Укажите ставку от 0 до 100 %'
 if(!valid)input.focus()
})
theme(false)
layout('grid')
render()
document.addEventListener('input',e=>{
 const control=e.target
 if(control.matches('.field input[pattern]')){
  control.setAttribute('aria-invalid',!control.checkValidity())
 }
 if(control.closest('.validate')){
  control.removeAttribute('aria-invalid')
  $('#feedback').textContent='Допустимые значения от 0 до 100 %'
 }
})
