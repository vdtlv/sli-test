const fs=require('fs'), read=f=>fs.readFileSync(f,'utf8')
const {screenMarkup:markup,screenSizes:sizes,glyph}=require('./screens/shared.js')
const embed=file=>fs.readFileSync(file).toString('base64')
const css=['style.css','examples.css','screens/screen.css'].map(read).join('\n')
 .replace(/^.*layers\.svg.*$/gm,'')
 .replace(/([\d.]+)cqw/g,(_,v)=>Number((v*14.4).toFixed(2))+'px')
 .replace(/url\((fonts\/[^)]+)\)/g,(_,p)=>'url(data:font/woff2;base64,'+embed(p)+')')
fs.mkdirSync('../HTML',{recursive:true})
const names=['catalog','selection','creation','rules','product']
names.forEach((slug,i)=>{
const [w,h]=sizes[i],height=Math.round(1440*h/w)
const title=read('screens/'+(i+1)+'.html').match(/<title>(.*?)<\/title>/)[1]
const content=markup(i,title)
 .replace('src="logo.svg"','src="data:image/svg+xml;base64,'+embed('logo.svg')+'"')
 .replace(/(<span class="badge [^"]+">)/g,'$1<i class="dot"></i>')
 .replace(/(<div class="toggle[^"]*">)/g,'$1<i class="knob"></i>')
 .replace('<div class="progress">','<div class="progress"><i></i>')
 .replace('</summary>',glyph('down')+'</summary>')
const html='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=1440"><title>'+title+'</title><style>'+css+'\nbody{width:1440px;height:'+height+'px}.canvas .mock{height:'+height+'px}</style></head><body><div class="canvas">'+content+'</div></body></html>'
if(/<script|<link|url\((?!data:)/.test(html)||!content.includes('workspace'))throw Error(slug)
fs.writeFileSync('../HTML/0'+(i+1)+'-'+slug+'.html',html)
})
