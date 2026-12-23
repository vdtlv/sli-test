const fs=require('fs'), read=f=>fs.readFileSync(f,'utf8')
const {screenMarkup:markup,screenSizes:sizes}=require('./screens/shared.js')
const embed=file=>fs.readFileSync(file).toString('base64')
const css=['local-fonts.css','style.css','examples.css','screens/screen.css'].map(read).join('\n')
 .replace(/^.*layers\.svg.*$/gm,'')
 .replace(/([\d.]+)cqw/g,(_,v)=>Number((v*14.4).toFixed(2))+'px')
 .replace(/url\((fonts\/[^)]+)\)/g,(_,p)=>'url(data:font/woff2;base64,'+embed(p)+')')
fs.mkdirSync('../HTML',{recursive:true})
const names=['catalog','selection','creation','rules','product']
names.push('errors','dependent','review','checks')
names.forEach((slug,n)=>{
const i=[0,1,2,3,4,2,3,3,3][n]
const [w,h]=sizes[i],height=Math.round(1440*h/w)
const title=['Ошибки заполнения','Зависимые поля','Проверка данных','Правила оформления'][n-5]||read('screens/'+(i+1)+'.html').match(/<title>(.*?)<\/title>/)[1]
const content=markup(i,title,n>4?slug:'')
 .replace('src="logo.svg"','src="data:image/svg+xml;base64,'+embed('logo.svg')+'"')

const html='<!doctype html><html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=1440"><title>'+title+'</title><style>'+css+'\nbody{width:1440px;height:'+height+'px}.canvas .mock{height:'+height+'px}</style></head><body><div class="canvas">'+content+'</div></body></html>'
if(/<script|<link|url\((?!data:)/.test(html)||!content.includes('workspace'))throw Error(slug)
fs.writeFileSync('../HTML/0'+(n+1)+'-'+slug+'.html',html)
})
