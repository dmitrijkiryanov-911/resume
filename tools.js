const tool=document.querySelector('#tool'), $=id=>document.getElementById(id)
const example='<button id="reset">Вернуть пример</button>', note='<p>Пример на вымышленных данных. Обработка идёт в браузере. При перезагрузке введённые значения сбрасываются.</p>'
const input=(v,k,t='number')=>'<input type="'+t+'" aria-label="'+k+'" min="0" max="1000000000" maxlength="32" value="'+v+'">'
const table=(labels,body)=>'<div class="scroll"><table><thead><tr>'+labels.map(x=>'<th>'+x+'</th>').join('')+'</tr></thead><tbody id="rows">'+body+'</tbody></table></div>'
const num=x=>x.toLocaleString('ru-RU',{maximumFractionDigits:2})
function distribute(weights,total){
 const sum=weights.reduce((a,b)=>a+b), parts=weights.map((w,i)=>({i,w,r:w*total%sum})),out=weights.map(w=>Math.floor(w*total/sum))
 parts.sort((a,b)=>b.r-a.r||b.w-a.w||a.i-b.i).slice(0,total-out.reduce((a,b)=>a+b)).forEach(({i})=>out[i]++)
 return out
}
function start(){
if(page==='sizes'){
tool.innerHTML=note+'<div class="row"><label>Партия, шт<input type="number" min="1" max="1000000" id="qty" value="300"></label><label>Шаг, шт<select id="step"><option>1</option><option>5</option><option selected>10</option><option>20</option><option>50</option></select></label></div>'+table(['Размер','Заказы','Доля','Пошив',''],'')+'<div class="row"><button id="add">+ Размер</button>'+example+'</div><output id="result"></output>'
function update(){
 const rows=[...$('rows').rows],weights=rows.map(r=>+r.querySelectorAll('input')[1].value),s=+$('step').value,q=+$('qty').value,blocks=Math.round(q/s), names=rows.map(r=>r.querySelector('input').value.trim().toLowerCase())
 rows.forEach(r=>r.cells[2].textContent=r.cells[3].textContent='—')
 if(q<s||[...tool.querySelectorAll('input')].some(e=>!e.value.trim()||!e.validity.valid)||new Set(names).size!==names.length||!weights.some(Boolean))return $('result').textContent='Проверьте уникальность размеров, целые значения заказов и партию. Нужен хотя бы один заказ и партия от одного шага.'
 const units=distribute(weights,blocks),pct=distribute(weights,1000)
 rows.forEach((r,i)=>{r.cells[2].textContent=num(pct[i]/10)+'%';r.cells[3].textContent=units[i]*s})
 $('result').textContent=(q!==blocks*s?'После округления с '+q+' шт. ':'')+'Итого в пошив — '+num(blocks*s)+' шт. / '+blocks+' пач.'
}
function add(name='',w=0){
 let r=$('rows').insertRow()
 r.innerHTML='<td>'+input(name,'Размер','text')+'</td><td>'+input(w,'Заказы')+'</td><td></td><td></td><td><button aria-label="Удалить размер">×</button></td>'
 r.querySelector('button').onclick=()=>{r.remove();update()}
}
;[12,31,40,22,9].forEach((x,i)=>add(['XS','S','M','L','XL'][i],x))
$('add').onclick=()=>{add();update();$('rows').lastChild.querySelector('input').focus()}
tool.oninput=update;update()
}else{
tool.innerHTML=note+'<p>Введите показатели за одинаковый период или загрузите JSON из «Сравнения карточек» WB с дневными рядами salesFunnel.byDay. Для импортированных данных учитываются только общие даты.</p><label>Файл WB<input id="file" type="file" accept=".json,application/json"></label><p role="status" id="msg"></p>'+table(['Этап','Карточка A','Карточка B'],['Артикул','Показы','Переходы','В корзину','Заказы'].map((k,i)=>'<tr><th>'+k+'</th>'+['A','B'].map((a,j)=>'<td>'+input([['A','B'],[21000,18000],[1200,1500],[240,225],[80,90]][i][j],k+' '+a,i?'number':'text')+'</td>').join('')+'</tr>').join(''))+'<div id="metrics"></div><output id="result"></output><div class="row"><button id="save" disabled>Скачать сравнение</button>'+example+'</div><p>После загрузки файла можно сохранить все артикулы и дни по четырём показателям в JSON. Для повторного анализа откройте его через поле «Файл WB». Ручные правки таблицы в файл не входят.</p>'
const fields=[...$('rows').querySelectorAll('input')]
function update(){
 const [a,b,v,w,c,d,k,l,o,p]=fields.map(x=>+x.value)
 $('metrics').innerHTML=''
 if(fields.some(x=>!x.value.trim()||!x.validity.valid)||!v||!w)return $('result').textContent='Заполните поля целыми неотрицательными числами. Показы должны быть больше нуля.'
 const ratio=(a,b)=>b?100*a/b:null
 $('metrics').innerHTML='<table>'+[['CTR',ratio(c,v),ratio(d,w)],['Из перехода в корзину',ratio(k,c),ratio(l,d)],['Из корзины в заказ',ratio(o,k),ratio(p,l)],['Заказов на 1 000 показов',1000*o/v,1000*p/w]].map(([name,x,y],i)=>'<tr><th>'+name+'</th>'+[x,y].map(t=>'<td style="width:27%">'+(t===null?'—':num(t)+(i===3?'':'%')+'<div class="bar"><i style="width:'+100*t/Math.max(x,y,0.001)+'%"></i></div>')+'</td>').join('')+'</tr>').join('')+'</table>'
 $('result').textContent=o*w===p*v?'Заказов на тысячу показов поровну.':'Больше заказов на тысячу показов у '+fields[o*w>p*v?0:1].value+'.'
}
$('rows').oninput=()=>{$('msg').textContent='Ручной ввод';update()}
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return; save.disabled=true
 try{
 if(f.size>20000000)throw Error()
 const rows=JSON.parse(await f.text()).data.salesFunnel.byDay,groups=new Map()
 for(const r of rows){
 const id=String(r.nmID),date=String(r.dt).slice(0,10)
 if(!/^\d+$/.test(id)||!/^\d{4}-\d\d-\d\d$/.test(date))throw Error()
 if(!groups.has(id))groups.set(id,new Map())
 const values=['viewCount','openCard','addToCart','orders'].map(k=>r[k])
 if(values.some(x=>!Number.isSafeInteger(x)||x<0))throw Error()
 groups.get(id).set(date,values)
 }
 if(groups.size<2||groups.size>20)throw Error()
 const ids=[...groups.keys()]
 const byDay=[]
 for(const [nmID,days] of groups)for(const [dt,[viewCount,openCard,addToCart,orders]] of days)byDay.push({nmID,dt,viewCount,openCard,addToCart,orders})
 $('save').disabled=false
 $('save').onclick=()=>{
 const obj=URL.createObjectURL(new Blob([JSON.stringify({data:{salesFunnel:{byDay}}})],{type:'application/json'}))
 const a=document.createElement('a')
 a.href=obj;a.download='wb-comparison-'+new Date().toISOString().slice(0,10)+'.json';a.click()
 setTimeout(()=>URL.revokeObjectURL(obj),30000)
 }
 $('msg').innerHTML='Выберите пару <div class="row"><select aria-label="A"></select><select aria-label="B"></select></div><span></span>'
 const selects=[...$('msg').querySelectorAll('select')]
 function show(){
 const [a,b]=selects.map(s=>groups.get(s.value)),days=[...a.keys()].filter(k=>b.has(k)).sort()
 const valid=a!==b&&days.length
 $('msg').querySelector('span').textContent=valid?days[0]+' — '+days.at(-1)+' / общих дней '+days.length:'Нужны разные артикулы с общими датами'
 fields.forEach((x,i)=>x.value=!valid?'':i<2?selects[i].value:days.reduce((s,k)=>s+(i%2?b:a).get(k)[Math.floor(i/2)-1],0))
 update()
 }
 selects.forEach((s,i)=>{ids.forEach(id=>s.add(new Option(id,id)));s.selectedIndex=i;s.onchange=show});show()
 }catch{$('msg').textContent='Не удалось прочитать файл. Нужен JSON до 20 МБ с 2–20 артикулами и всеми четырьмя показателями. Таблица осталась без изменений.'}
}
update()
}
$('reset').onclick=start
}
start()

