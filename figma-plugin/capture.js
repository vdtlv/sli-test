const source=document.querySelector('#source')
const choices=document.querySelector('#choices')
const report=document.querySelector('#report')
const submit=document.querySelector('button')
const size=document.querySelector('select')
const mapping=[0,1,2,3,4,2,3,3,3]
titles.forEach((title,i)=>{
 choices.insertAdjacentHTML('beforeend','<label><input type="checkbox" checked>'+title+'<small></small></label>')
 const canvas=document.createElement('div')
 canvas.className='canvas'
 canvas.dataset.screen=mapping[i]+1
 canvas.dataset.variant=['errors','dependent','review','checks'][i-5]||''
 source.append(canvas)
 mount(canvas,title)
})
function updateSizes(){
 choices.querySelectorAll('small').forEach((label,i)=>{
  const [w,h]=screenSizes[mapping[i]]
  label.textContent=size.value==='original'?w+' × '+h:'1440 × '+Math.round(1440*h/w)
 })
}
size.onchange=updateSizes
updateSizes()

// Measure visible layers relative to their parent, keeping SVGs as vectors.
function capture(el,parent){
 if(el.matches('[data-check]'))return null
 const r=el.getBoundingClientRect()
 if(!r.width||!r.height)return null
 const style=getComputedStyle(el)
 const out={name:el.className||el.tagName,x:r.left-parent.left,y:r.top-parent.top,w:r.width,h:r.height}
 if(el.tagName==='svg'){
  out.name='Иконка'
  out.svg=el.outerHTML
  return out
 }
 if(el.matches('.sber-logo')){
  out.name='Логотип'
  out.svg=atob(el.src.split(',')[1])
  return out
 }
 out.bg=style.backgroundColor
 out.radius=parseFloat(style.borderRadius)||0
 out.border=style.borderLeftWidth==='1px'?style.borderLeftColor:null
 out.children=[]
 if(!out.border){
  for(const edge of ['Top','Bottom']){
   if(style['border'+edge+'Width']==='1px'){
    out.children.push({name:'Разделитель',x:0,y:edge==='Top'?0:r.height-1,w:r.width,h:1,bg:style['border'+edge+'Color'],radius:0})
   }
  }
 }
 if(el.matches('input,select')){
  const value=el.tagName==='SELECT'?el.selectedOptions[0].textContent:el.type==='date'?el.value.split('-').reverse().join('.'):el.value
  out.children.push({text:value||el.placeholder,x:parseFloat(style.paddingLeft),y:(r.height-18)/2,w:r.width-20,h:18,size:14,weight:400,color:value?style.color:'rgb(89, 105, 118)'})
  return out
 }
 for(const node of el.childNodes){
  if(node.nodeType===1){
   const child=capture(node,r)
   if(child)out.children.push(child)
  }else if(node.nodeType===3 && node.textContent.trim()){
   const text=node.textContent.trim()
   const start=node.textContent.indexOf(text)
   const range=document.createRange()
   range.setStart(node,start)
   range.setEnd(node,start+text.length)
   const rect=range.getBoundingClientRect()
   if(rect.width)out.children.push({text,x:rect.left-r.left,y:rect.top-r.top,w:rect.width,h:rect.height,
    size:parseFloat(style.fontSize),weight:Number(style.fontWeight),color:style.color})
  }
 }
 return out
}
submit.onclick=async()=>{
 await document.fonts.ready
 const frames=[]
 choices.querySelectorAll('input').forEach((checkbox,i)=>{
  if(!checkbox.checked)return
  const el=source.children[i].firstElementChild
  const data=capture(el,el.getBoundingClientRect())
  data.name='0'+(i+1)+' · '+titles[i]
  data.target=size.value==='original'?screenSizes[mapping[i]]:[data.w,data.h]
  frames.push(data)
 })
 if(!frames.length){report.textContent='Выберите хотя бы один экран';return}
 submit.disabled=true
 report.textContent='Создаём фреймы…'
 parent.postMessage({pluginMessage:frames},'*')
}
window.onmessage=e=>{
 if(e.data.pluginMessage){report.textContent=e.data.pluginMessage;submit.disabled=false}
}
