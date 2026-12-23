figma.showUI(__html__,{width:395,height:335})
function paint(value){
 if(!value||value==='rgba(0, 0, 0, 0)')return []
 const parts=value.match(/[\d.]+/g).map(Number)
 return [{type:'SOLID',color:{r:parts[0]/255,g:parts[1]/255,b:parts[2]/255}}]
}
async function fonts(){
 const available=(await figma.listAvailableFontsAsync()).map(f=>f.fontName)
 const result={}
 for(const weight of [400,500,600]){
  const family=weight===600?'SB Sans Display':'SB Sans Text'
  const style={400:'Regular',500:'Medium',600:'SemiBold'}[weight]
  const match=name=>available.find(f=>f.family===name && f.style.replace(/ /g,'').toLowerCase()===style.toLowerCase())
  const font=match(family)||match('Inter')||
   {family:'Inter',style:weight===600?'Semi Bold':style}
  await figma.loadFontAsync(font)
  result[weight]=font
 }
 return result
}
function draw(data,parent,loaded){
 let node
 if(data.text){
  node=figma.createText()
  node.fontName=loaded[data.weight]||loaded[400]
  node.fontSize=data.size
  node.lineHeight={unit:'PIXELS',value:data.h}
  node.characters=data.text
  node.fills=paint(data.color)
  if(node.width>data.w+1)node.fontSize*=data.w/node.width
 }else if(data.svg){
  node=figma.createNodeFromSvg(data.svg)
  node.resize(data.w,data.h)
  node.name=data.name
 }else{
  node=figma.createFrame()
  node.name=data.name
  node.resize(data.w,data.h)
  node.clipsContent=false
  node.fills=paint(data.bg)
  node.cornerRadius=Math.min(data.w/2,data.h/2,data.radius)
  if(data.border)node.strokes=paint(data.border)
 }
 parent.appendChild(node)
 node.x=data.x
 node.y=data.y
 if(data.children)for(const child of data.children)draw(child,node,loaded)
 return node
}
figma.ui.onmessage=async frames=>{
 try{
  const loaded=await fonts()
  const page=figma.currentPage
  let x=page.children.reduce((right,node)=>Math.max(right,node.x+node.width+100),0)
  const created=[]
  for(const frame of frames){
   const node=draw(frame,page,loaded)
   node.rescale(frame.target[0]/frame.w)
   node.resizeWithoutConstraints(frame.target[0],frame.target[1])
   node.x=x
   node.y=0
   x+=node.width+72
   created.push(node)
  }
  page.selection=created
  figma.viewport.scrollAndZoomIntoView(created)
  figma.closePlugin('Добавлено экранов — '+created.length)
 }catch(e){figma.ui.postMessage(String(e))}
}
