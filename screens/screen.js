function mount(canvas,title){
 const index=Number(canvas.dataset.screen)-1
 const [width,height]=screenSizes[index]
 canvas.style.setProperty('--height',Math.round(1440*height/width)+'px')
 canvas.innerHTML=screenMarkup(index,title)
 for(const [selector,child] of [['.badge','dot'],['.toggle','knob'],['.progress','fill']]){
  canvas.querySelectorAll(selector).forEach(el=>el.insertAdjacentHTML('afterbegin','<i class="'+child+'"></i>'))
 }
 canvas.querySelector('summary')?.insertAdjacentHTML('beforeend',glyph('down'))
}
const surface=document.querySelector('.canvas')
if(surface){
 mount(surface,document.title)
 if(location.search==='?size=original'){
  const [w,h]=screenSizes[Number(surface.dataset.screen)-1]
  surface.style.zoom=w/1440
  surface.style.setProperty('--height',1440*h/w+'px')
 }
}
