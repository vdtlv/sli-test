import {readFileSync,writeFileSync} from 'node:fs'
const read=path=>readFileSync(new URL(path,import.meta.url),'utf8')
const css=['local-fonts.css','style.css','examples.css','screens/screen.css'].map(f=>read('../'+f)).join('\n').replace(/url\(fonts\/SBSansDisplay-(\w+)\.woff2\) format\("woff2"\)/g,(_,weight)=>weight==='Regular'?'local("SB Sans Display")':'local("SB Sans Display Semibold")')
const titles=[1,2,3,4,5].map(n=>read('../screens/'+n+'.html').match(/<title>(.+)<\/title>/)[1])
titles.push('Ошибки заполнения','Зависимые поля','Проверка данных','Правила оформления')
writeFileSync(new URL('ui.html',import.meta.url),`<!doctype html><meta charset="utf-8">
<style>${css}
body{padding:20px;background:white;color:#13181b;overflow:hidden}
label{margin:10px 0}input{accent-color:#087966}body>select,body>button{width:100%;padding:10px;font:inherit;border-radius:9px}
body>button{background:#087966;color:white;margin-top:15px}
#source{position:absolute;left:-5000px;top:0}
#report{font-size:12px;color:#56646d;margin:8px 0}
</style>
<div id="choices"></div>
<select aria-label="Размер"><option value="original">Как в тестовом</option><option value="large">Ширина 1440 px</option></select>
<button>Добавить фреймы</button><p id="report"></p><div id="source"></div>
<script>
const titles=${JSON.stringify(titles)}
${read('../screens/shared.js').replace("new URL('../logo.svg',document.currentScript.src).href",JSON.stringify('data:image/svg+xml;base64,'+Buffer.from(read('../logo.svg')).toString('base64')))}
${read('../screens/screen.js')}
${read('capture.js')}
</script>`)
