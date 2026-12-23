function mount(canvas,title){
 const index=Number(canvas.dataset.screen)-1
 canvas.innerHTML=screenMarkup(index,title,canvas.dataset.variant||new URLSearchParams(location.search).get('state')||'')
}
const surface=document.querySelector('.canvas')
if(surface){
 mount(surface,document.title)
 if(location.search.includes('size=original'))surface.style.zoom=screenSizes[Number(surface.dataset.screen)-1][0]/1440
}
