'use strict'
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),host=$('#screen')

const models=['Лонгслив','Свитшот','Футболка','Брюки','Рубашка','Платье','Худи','Топ']
const colors=['#617dcc','#da9575','#80c7b6','#383f56','#a879bc','#bb6f85','#879858','#edc057']
const facts=['Внутренний шов плоский','Капюшон без подкладки','Свободный крой','Пояс на резинке','Манжеты на пуговицах','Есть боковые карманы','Подкладка из хлопка','Двойной слой ткани']
const questions=['Какой шов внутри?','Есть ли подкладка?','Как сидит футболка?','Какой пояс?','Есть застёжка на рукаве?','У платья есть карманы?','Из чего подкладка?','Сколько слоёв ткани?']
const statuses=['Входящие','Принято','В работе','Выполнено'],roles=['Руководитель продаж','Ассистент','Менеджер поставок','Менеджер производства','Дизайнер']
const parentTab={tasks:'calls',sizegrid:'orders',replies:'kb'}
const tabs={tasks:'Задачи',sizegrid:'Размерный ряд',replies:'Ответы покупателям',...Object.fromEntries(all('#sidebar [data-tab]').map(b=>[b.dataset.tab,b.title||b.textContent]))}
let tab='dashboard',period=30,slot=2,reverse=true,filter=-1,old=false,taskId=0,query='',state,goods,chosen
const money=n=>n0(n)+' ₽',sum=(arr,key)=>arr.reduce((s,x)=>s+x[key],0)
const btn=(title,action,value='',active=false)=>'<button type="button" class="pls-btn '+(active?'primary':'')+'" data-do="'+action+'" data-v="'+value+'">'+title+'</button>'
const panel=(title,content)=>'<section class="table-section"><div class="table-toolbar"><h2>'+title+'</h2></div><div class="inside">'+content+'</div></section>'
const table=(heads,rows)=>'<div class="table-scroll"><table class="gridtable"><thead><tr>'+heads.map(h=>'<th>'+h+'</th>').join('')+'</tr></thead><tbody>'+rows.map(r=>'<tr>'+r.map(c=>'<td>'+c+'</td>').join('')+'</tr>').join('')+'</tbody></table></div>'
const actions=(...a)=>'<div class="btns">'+a.join('')+'</div>'
const options=(name,list,value)=>'<select aria-label="'+name+'" data-select="'+name+'">'+list.map((v,i)=>'<option value="'+i+'" '+(value===i?'selected':'')+'>'+v+'</option>').join('')+'</select>'
const bar=p=>'<span class="pls-bar"><i style="width:'+Math.max(0,Math.min(p,100))+'%"></i></span>'
const modelRow=p=>'<button class="model" data-do="model" data-v="'+p.i+'"><i style="background:'+colors[p.i]+'"></i><span>'+p.cat+'<small>'+p.ourArticle+'</small></span></button>'
const pick=()=>options('Модель',goods.map(p=>p.cat+' · '+p.ourArticle),state.index)
const fmtDateShort=d=>d.slice(8)+'.'+d.slice(5,7)
function getBuiltinMetricByKey(){return {ordersRub:{get:d=>d.ordersRub},profitActual:{get:d=>d.profitActual}}}
function create(c){
 const items=models.map((cat,i)=>{
 const price=[1890,2560,1320,3210,2450,3490,2790,990][i]+100*c,cost=Math.round(price*.39),stock=(i*87+44+c*27)%335+28
 const days=Array.from({length:60},(_,j)=>{
 const units=Math.floor(15+3*c+12*(1+Math.sin(i+j*.52))+((j*17+i*7)%13)+j*.13)
 const sold=Math.round(units*(.61+(i%3)*.06)),ordersRub=units*price,revenue=price*sold,ads=Math.round(ordersRub*(.06+.01*(i%4))),fee=Math.round(revenue*.27),prime=cost*sold
 return {date:new Date(Date.UTC(2026,10,j-29)).toISOString().slice(0,10),units,ordersRub,sold,revenue,ads,fee,prime,profitActual:revenue-fee-prime-ads}
 })
 return {cat,i,price,cost,stock,days,ourArticle:'DM-'+(c+1)+'0'+(i+1),plan:50+i*3+c*4,approved:false,live:i%3!==2,reply:false,bid:230+15*i,design:0,cover:0,step:''}
 })
 return {index:0,items,meeting:0,tasks:['Сверить остатки по размерам','Обновить обложку свитшота','Проверить акт приёмки','Передать лекала на фабрику','Согласовать план недели'].map((title,i)=>({title,stage:[0,1,2,3,0][i],role:[2,4,2,3,0][i]})),orders:[{i:1,count:320,price:690,stage:2},{i:3,count:150,price:950,stage:1}],supply:false,qty:300,sizes:[true,true,true,true,true],compare:1,road:0}
}
function resetDemo(){
 state=create(0);goods=state.items;chosen=goods[state.index];filter=-1;taskId=0;query=''
}
function daily(list=goods){
 return list[0].days.map((d,j)=>Object.fromEntries(Object.keys(d).map(k=>[k,k==='date'?d.date:sum(list.map(p=>p.days[j]),k)])))
}
const recent=(p)=>p.days.slice(-period)
function dash(){
 const full=daily(),days=full.slice(-period),prev=full.slice(-2*period,-period),stock=goods.reduce((s,p)=>s+p.stock*p.cost,0)
 const metric=(label,key,fmt=money)=>{let v=sum(days,key),delta=v/sum(prev,key)*100-100;return '<div class="kpi-card"><div class="kpi-label">'+label+'</div><div class="kpi-value">'+fmt(v)+'</div><div class="kpi-row"><span class="kpi-delta '+(delta<0?'down':'up')+'">'+(delta>0?'+':'')+n1(delta)+'%</span>'+sparkSvg(days.map(d=>d[key]),'--accent')+'</div></div>'}
 const fixed=(label,value,note)=>'<div class="kpi-card"><div class="kpi-label">'+label+'</div><div class="kpi-value">'+value+'</div><div class="kpi-sub">'+note+'</div></div>'
 const top=goods.map(p=>({...p,profit:sum(recent(p),'profitActual')})).sort((a,b)=>b.profit-a.profit)
 return '<section class="kpis dash-kpis">'+metric('Заказы','ordersRub')+metric('Продажи','revenue')+metric('Прибыль (факт)','profitActual')+metric('Реклама','ads')+fixed('ДРР',n1(100*sum(days,'ads')/sum(days,'ordersRub'))+'%','от суммы заказов')+fixed('Выкуп',n1(100*sum(days,'sold')/sum(days,'units'))+'%',n0(sum(days,'sold'))+' шт.')+fixed('Денег в остатках',money(stock),'по себестоимости')+fixed('Оборачиваемость',n1(sum(goods,'stock')*60/sum(full,'sold'))+' дн.','по темпу за 60 дней')+'</section>'+
 '<div class="dash-charts-row"><div class="dash-chart-card"><div class="dash-chart-title">Заказы и прибыль (факт) по дням</div>'+dashTrendChartSvg(days)+'</div><div class="dash-chart-card"><div class="dash-chart-title">Прибыль по категориям</div>'+top.map(p=>'<div class="dash-bar-row"><span class="dash-bar-label">'+p.cat+'</span><span class="dash-bar-track"><span class="dash-bar-fill" style="width:'+100*p.profit/top[0].profit+'%"></span></span><span class="dash-bar-value">'+money(p.profit)+'</span></div>').join('')+'</div></div>'+
 panel('Товары по прибыли',table(['Модель','Заказы','Остаток','Прибыль',''],top.map(p=>[modelRow(p),n0(sum(recent(p),'units')),p.stock,money(p.profit),btn('Рассчитать прибыль','price',p.i)])))
}
const metrics=[['Заказы, шт.','units'],['Заказы, ₽','ordersRub'],['Продажи, шт.','sold'],['Продажи, ₽','revenue'],['Себестоимость, ₽','prime'],['Реклама, ₽','ads'],['Расходы WB, ₽','fee'],['Прибыль, ₽','profitActual']]
function pivot(){
 const ds=daily(filter<0?goods:[goods[filter]]).slice(-period);if(reverse)ds.reverse()
 return actions(options('Категория',['Все категории',...models],filter+1),btn(reverse?'Новые слева ↓':'Новые справа ↑','reverse'),tab==='archive'?'':btn('История интерфейса','go','archive'))+
 (old?'<p>Реконструкция отчёта от 10 сентября по ранней версии интерфейса. Для сравнения использованы те же демоданные.</p>':'<section class="pulse-summary-card"><div class="psc-title">Общая сводка</div><div class="psc-meta">'+(filter<0?'8 товаров':models[filter])+'</div><div class="psc-date">30 ноября · '+period+' дн.</div></section>')+
 '<section class="table-section"><div class="table-toolbar"><h2>Показатели по дням</h2></div><div class="table-scroll"><table class="pulse-pivot-table"><thead><tr><th class="metric-col">Показатель</th><th>Итого</th>'+(old?'':'<th>Динамика</th>')+ds.map(d=>'<th>'+fmtDateShort(d.date)+'</th>').join('')+'</tr></thead><tbody>'+metrics.slice(0,old?5:8).map(([name,k])=>'<tr><td class="metric-col">'+name+'</td><td><b>'+n0(sum(ds,k))+'</b></td>'+(old?'':'<td>'+sparkSvg(ds.map(d=>d[k]),'--accent')+'</td>')+ds.map(d=>'<td class="'+(k==='profitActual'?'day-good':'')+'">'+n0(d[k])+'</td>').join('')+'</tr>').join('')+'</tbody></table></div></section>'
}
function choiceCell(r){return r.step?btn(r.step+' ×','decision',r.i):r.status==='green'?'В плане':actions(btn('Реклама','decision',r.i),btn('−3%','discount',r.i))}
function dayPlan(){
 const share=[.13,.32,.55,.79,1][slot]
 const rows=goods.map(p=>{
 const orders=Math.round(p.plan*share*([.71,1.1,.93,.82,1.2,.98,.69,1.07][p.i]+.04*Math.sin(slot+p.i))),forecast=orders/share,pct=forecast/p.plan*100
 return {...p,orders,forecast,pct,status:pct>=95?'green':pct>=90?'yellow':'red',steps:[],period:{opens:{fact:orders*13},carts:{fact:orders*3},orders:{fact:orders,exp:Math.round(p.plan*share)}}}
 })
 const plan=sum(rows,'plan'),forecast=sum(rows,'forecast')
 const controls=actions(...[8,11,14,17,20].map((h,i)=>btn(h+':00','time',i,slot===i)))

 return '<div class="pls">'+controls+'<p class="pls-sub">Выберите контрольную точку и отметьте решение по отстающим товарам. Все изменения остаются в демо.</p>'+today({at:'2026-11-30T'+String(5+slot*3).padStart(2,'0')+':00:00Z',share:share*100,nextSlot:slot===4?8:11+slot*3,rows,totals:{plan,orders:sum(rows,'orders'),forecast,pct:forecast/plan*100,articles:rows.length,...Object.fromEntries(['green','red','yellow'].map(k=>[k,rows.filter(r=>r.status===k).length]))}})+'</div>'
}
const sizes=['XS','S','M','L','XL']
function distribute(){
 const weights=state.sizes.map((on,i)=>on?[7,19,32,26,16][i]+(chosen.i+i)%4:0)
 const total=weights.reduce((a,b)=>a+b),blocks=Math.round(state.qty/10),raw=weights.map(n=>n*blocks/total),units=raw.map(Math.floor)
 raw.map((v,i)=>({i,r:v-units[i]})).sort((a,b)=>b.r-a.r).slice(0,blocks-units.reduce((a,b)=>a+b)).forEach(x=>units[x.i]++)
 return units.map(n=>10*n)
}
function grid(){
 const qty=distribute()
 return actions(btn('← К заказам','go','orders'),pick(),'<label>Партия, шт. <input id="qty" type="number" value="'+state.qty+'" min="10" max="50000"></label>',btn('Рассчитать','calc'))+
 '<div class="sg-box"><div class="sg-lbl">Выберите размеры для пошива. Шаг фабрики — 10 шт.</div><div class="sg-chips">'+sizes.map((s,i)=>'<label class="sg-chip '+(state.sizes[i]?'on':'')+'"><input type="checkbox" data-size="'+i+'" '+(state.sizes[i]?'checked':'')+'>'+s+'</label>').join('')+'</div></div>'+
 panel('Распределение партии',table([...sizes,'Всего'],[[...qty,qty.reduce((a,b)=>a+b)]]))+actions(btn('Создать заказ фабрике','create','',true))
}
const orderStages=['Запрос цены','Согласование','В пошиве','Отгружено','Принято']
function factory(){
 return actions(btn('Рассчитать новый заказ','go','sizegrid','primary'))+'<div class="ord">'+state.orders.map((o,j)=>'<div class="ord-card"><div class="ord-top"><span class="ord-title">№ '+(state.orders.length-j+40)+' · '+models[o.i]+' × '+o.count+'</span><span class="ord-badge">'+orderStages[o.stage]+'</span></div><p>'+(o.qty?o.qty.map((v,i)=>sizes[i]+' · '+v).join(' / '):'Партия образцов')+'</p>'+bar(25*o.stage)+
 (o.stage?'<p>Цена за штуку · '+money(o.price)+' &nbsp; Итого · <b>'+money(o.count*o.price)+'</b></p>':'<label>Предложение фабрики, ₽ <input type="number" id="cost'+j+'" value="'+o.price+'" min="1" max="100000"></label>')+
 (o.stage<4?btn(['Предложить цену','Согласовать и запустить пошив','Отметить отгрузку','Принять поставку'][o.stage],'factory',j):'<b>✓ Поступило на склад</b>')+'</div>').join('')+'</div>'
}
function customers(){
 const p=chosen,answer='Здравствуйте! '+facts[p.i]+'.'
 return actions(pick(),btn(tab==='kb'?'Ответить покупателю':'← К фактам','go',tab==='kb'?'replies':'kb'))+'<div class="kb-cols">'+panel(tab==='kb'?'Данные фабрики':'Вопрос покупателя',modelRow(p)+'<p>'+(tab==='kb'?'Спецификация · '+facts[p.i]:questions[p.i])+'</p>')+panel('Вывод агента','<div class="kb-fact"><div class="kb-fl">Повторяется в отзывах</div><div class="kb-fv">'+facts[p.i]+'</div><div class="kb-fm">'+(p.approved?'✓ Проверено':'На проверке')+'</div></div>'+btn(p.approved?'Снять подтверждение':'Подтвердить факт','approve'))+'</div>'+
 panel('Ответ по модели',questions[p.i]+'<p>'+(p.approved?answer:'Подтвердите наблюдение, чтобы добавить его в черновик.')+'</p>'+(p.approved?btn(p.reply?'✓ Отмечено в демо':'Одобрить ответ','reply'):''))
}
const subjects=['Итоги недели','Съёмка новой коллекции','Поставка на склад','План производства','Цели на декабрь']
function meetingList(){return state.tasks.map((task,i)=>({date:'2026-11-'+(30-i),id:i+1,title:subjects[i],kind:'standup',time:'10:00',kindLabel:'Планёрка',participants:[roles[0],roles[task.role]],durationMin:18+i*3,taskCount:1,parsed:{short:['Обсудили модель «'+models[i]+'» и сроки работы.'],decisions:[task.title],topics:[{time:'03:12',title:'Ответственность и сроки',text:roles[task.role]+' проверит результат до следующей встречи.'}]},tasks:[{id:i+1,assigneeName:roles[task.role],title:task.title,status:['new','accepted','work','done'][task.stage],statusLabel:statuses[task.stage]}]}))}
function searchCalls(){S.calls=meetingList().filter(c=>JSON.stringify(c).toLowerCase().includes(S.q.toLowerCase()))}
function calls(){
 S.host=$('#calls');S.q=query;searchCalls();S.openId=state.meeting;S.call=meetingList()[state.meeting-1];renderAll()
}
function board(){
 const t=state.tasks[taskId]
 return panel('Задача №'+(taskId+1)+' · '+t.title,actions(options('Статус',statuses,t.stage),btn('Открыть созвон','meeting',taskId+1)))+
 '<div class="ts-board">'+statuses.map((s,i)=>'<div class="ts-col" data-col="'+i+'"><div class="ts-colhead"><span class="ts-coltitle">'+s+'</span><span class="ts-count">'+state.tasks.filter(t=>t.stage===i).length+'</span></div><div class="ts-cards">'+state.tasks.map((t,j)=>t.stage===i?'<button draggable="true" class="ts-card '+(taskId===j?'selected':'')+'" data-do="task" data-v="'+j+'"><div class="ts-ctitle">'+t.title+'</div><div class="ts-cfoot">'+roles[t.role]+'</div></button>':'').join('')+'</div></div>').join('')+'</div>'
}
let historyPage=0,adView=0,adFilter=0
const historyTitles=['Первый отчёт','Меню слева','Фильтры и динамика','Экономика товара','Реклама по дням','Поисковые запросы']
const historyText=[
 'В августе на одном экране уместились четыре вкладки, карточки показателей и таблица с датами по вертикали.',
 'В начале сентября разделы переехали в левое меню. Даты теперь идут по горизонтали, а у каждого показателя есть небольшой график.',
 'С фильтрами стало проще сравнивать категории и периоды. Попробуйте поменять фильтр над таблицей.',
 'Менеджер мог проверить, что произойдёт с прибылью при другой цене. Измените цену или расходы в форме.',
 'Кампания получила собственную страницу. Здесь сравнивали бюджет, показы и заказы в разные дни.',
 'В той же кампании можно было перейти от дневных итогов к поисковым фразам. Введите часть запроса или переключите фильтр.'
]
function economics(){
 const p=chosen
 const fields=['Цена продажи, ₽','Логистика, ₽','Комиссия, %','Эквайринг, %','Хранение, ₽','Приёмка, ₽','Прочие расходы, ₽','Налог, %','Себестоимость, ₽','Вознаграждение, %']
 return actions(pick())+'<div class="ue-panel"><div class="ue-body"><div class="ue-inputs">'+fields.map((k,i)=>'<div class="ue-field '+(!i?'price':'')+'"><label for="ue'+i+'">'+k+'</label><input class="ue-input" required type="number" min="'+(i===0?1:0)+'" max="'+(k.includes('%')?100:1000000)+'" step="any" id="ue'+i+'" value="'+[p.price,81,25,2,8,4,0,4,p.cost,2][i]+'"></div>').join('')+'</div><div id="calc-output" class="ue-results preview"></div></div></div>'
}
function calc(){
 const nodes=all('.ue-input')
 if(!nodes.length)return
 const out=$('#calc-output')
 if(nodes.some(el=>!el.validity.valid)){out.textContent='Проверьте значения полей';return}
 const [price,delivery,commission,acquiring,storage,accept,other,tax,cost,reward]=nodes.map(el=>el.valueAsNumber)
 const fees=price*(commission+acquiring)/100+delivery+storage+accept+other,extra=price*(tax+reward)/100,profit=price-fees-extra-cost
 out.innerHTML='<div class="ue-results-title">Пробный расчёт · без сохранения</div>'+[['Цена',money(price)],['Расходы WB и прочие',money(-fees)],['Налог и вознаграждение',money(-extra)],['Себестоимость',money(-cost)],['Прибыль за единицу',money(profit)],['ROI',cost?n1(profit/cost*100)+'%':'—'],['Маржа',n1(profit/price*100)+'%']].map(([label,v])=>'<div class="subtotal"><span>'+label+'</span><b>'+v+'</b></div>').join('')
}
function campaign(mode){
 const p=chosen,queries=[' базовый',' оверсайз',' в подарок',' демисезонный',' минимализм',' хлопок',' без рисунка',' спортивный']
 p.excluded??=new Set([2,5])
 const cluster=queries.map((q,i)=>({i,name:p.cat.toLowerCase()+q,views:(i+3)*period*17,clicks:(i+1)*period,active:!p.excluded.has(i)}))
 const head=actions(pick(),btn(p.live?'Приостановить':'Запустить','toggle',p.i))+
 '<div class="ord"><div class="ord-card"><div class="ord-top">'+modelRow(p)+'<b>Кампания · CPM</b><span class="ord-badge">'+(p.live?'Активна':'На паузе')+'</span></div><div class="adtiles">'+[['Бюджет',money(p.price*7)],['Ставка за 1 000 показов',money(p.bid)],['Показ рекламы',p.live?'Включён':'На паузе'],['Остаток на WB',p.stock-20+' шт.']].map(([k,v])=>'<div><small>'+k+'</small><b>'+v+'</b></div>').join('')+'</div></div></div>'
 const controls=tab==='archive'?'':actions(btn('По дням','adview',0,!mode),btn('Кластеры · 8','adview',1,!!mode),btn('−10 ₽','rate',-10),btn('+10 ₽','rate',10),'Решение по плану · '+(p.step||'нет'))
 if(!mode)return head+controls+panel('По дням · '+period+' дн.',table(['Дата','Затраты','Показы','Клики','CTR','CPC','CPM','Корзины','Заказы'],recent(p).reverse().map((d,i)=>{
 const views=Math.round(d.ads*1000/(220+i)),clicks=Math.round(views*(.03+.002*(i%5)))
 return [fmtDateShort(d.date),money(d.ads),n0(views),n0(clicks),n1(100*clicks/views)+'%',money(d.ads/clicks),money(220+i),n0(d.units*2),d.units]
 })))
 const shown=cluster.filter(x=>!adFilter||(adFilter===1)===x.active)
 return head+controls+actions(...['Все','Активные','Исключённые'].map((s,i)=>btn(s,'adfilter',i,adFilter===i)),'<input type="search" id="find-key" placeholder="Содержит…" aria-label="Поиск фразы">')+
 '<div id="clusters">'+panel('Поисковые запросы',table(['Запрос','Показы','Клики','CTR','Затраты',''],shown.map(x=>[x.name,n0(x.views),n0(x.clicks),n1(100*x.clicks/x.views)+'%',money(x.views*p.bid/1000),btn(x.active?'Исключить':'Вернуть','exclude',x.i)]))+'<p id="empty-key" '+(shown.length?'hidden':'')+'>Нет совпадений</p>')+'</div>'
}
function archive(){
 const i=historyPage,list=daily(),ds=list.slice(-7)
 let content
 if(i===0)content='<div class="retro-nav">Обзор　 Себестоимость товаров　 Реклама　 ОПиУ</div><div class="retro-note">Сводка магазина · 7 дней</div><div class="retro-cards">'+metrics.slice(0,7).map(([name,k])=>'<div>'+name+'<b>'+n0(sum(ds,k))+'</b>'+sparkSvg(ds.map(d=>d[k]),'--accent')+'</div>').join('')+'</div>'+panel('Показатели по дням',table(['Дата','Заказы','Продажи','Реклама','Прибыль'],ds.map(d=>[fmtDateShort(d.date),money(d.ordersRub),money(d.revenue),money(d.ads),money(d.profitActual)])))
 else if(i<=2)content='<div class="past-layout"><div class="retro-nav">Обзор<br>Себестоимость<br>Реклама<br>Финансы<br>Отчёты<br>Остатки<br>Заказы<br>Покупатели'+(i===2?'<br>План продаж<br>Склад':'')+'</div><div style="min-width:0">'+pivot()+'</div></div>'
 else content=i===3?economics():campaign(i-4)
 return actions(...historyTitles.map((t,n)=>btn('0'+(n+1)+' · '+t,'past',n,i===n)))+'<p>'+historyText[i]+'</p><p class="pls-sub">Реконструкция по архивным снимкам · подставлены демоданные</p><div class="retro" data-theme="light">'+content+'</div>'
}
document.addEventListener('input',e=>{
 if(e.target.classList.contains('ue-input'))calc()
 if(e.target.id==='find-key'){
 const rows=all('#clusters tbody tr')
 rows.forEach(r=>r.hidden=!r.cells[0].textContent.includes(e.target.value.toLowerCase().trim()))
 $('#empty-key').hidden=rows.some(r=>!r.hidden)
 }
})

const screens={archive,dashboard:dash,tasks:board,sellout_pulse:dayPlan,products:economics,orders:factory,sizegrid:grid,promo:()=>campaign(adView),replies:customers,kb:customers,calls:()=>'<div id="calls"></div>'}
const usesPeriod=()=>tab==='archive'?[1,2,4,5].includes(historyPage):['dashboard','promo'].includes(tab)
function render(){
 chosen=goods[state.index]
 all('[data-tab]').forEach(b=>b.classList.toggle('active',b.dataset.tab===(parentTab[tab]||tab)))
 all('[data-period]').forEach(b=>b.classList.toggle('active',+b.dataset.period===period))
 $('.controls-bar-top').hidden=!usesPeriod()
 const compact=matchMedia('(max-width:900px)').matches
 host.innerHTML='<div class="panel-intro"><h2>'+tabs[tab]+'</h2></div>'+(compact&&usesPeriod()?$('.controls-bar-top').innerHTML:'')+screens[tab]()
 if(tab==='calls')calls();if(tab==='products'||tab==='archive')calc()
}
function go(name){
 tab=name
 if(tab==='calls'&&!state.meeting&&innerWidth>900)state.meeting=1
 render();window.scrollTo(0,0)
}
function valid(selector){
 const el=$(selector)
 if(!el.reportValidity()||!Number.isInteger(el.valueAsNumber)){el.focus();return 0}
 return el.valueAsNumber
}
function act(name,v){
 const p=chosen
 switch(name){
 case 'past':historyPage=+v;break
 case 'adview':adView=+v;break
 case 'adfilter':adFilter=+v;break
 case 'exclude':if(p.excluded.has(+v))p.excluded.delete(+v);else p.excluded.add(+v);break
 case 'go':return go(v)
 case 'model':state.index=+v;return go('kb')
 case 'price':state.index=+v;return go('products')
 case 'time':slot=+v;break
 case 'decision':case 'discount':goods[v].step=goods[v].step?'':name==='decision'?'Реклама':'−3%';break
 case 'reverse':reverse=!reverse;break
 case 'old':old=!old;break

 case 'approve':p.approved=!p.approved;p.reply=false;break
 case 'reply':p.reply=true;break
 case 'task':taskId=+v;break
 case 'meeting':state.meeting=+v;query='';return go('calls')
 case 'calc':case 'create':{
 const qty=valid('#qty');if(!qty)return
 state.qty=qty
 if(name==='create'){
 const parts=distribute()
 state.orders.unshift({i:p.i,qty:parts,count:parts.reduce((a,b)=>a+b),price:p.cost,stage:0})
 return go('orders')
 }break}
 case 'factory':{
 const o=state.orders[v]
 if(!o.stage){const price=valid('#cost'+v);if(!price)return;o.price=price}
 if(o.stage<4&&++o.stage===4)goods[o.i].stock+=o.count
 break}
 case 'toggle':goods[v].live=!goods[v].live;break
 case 'rate':p.bid=Math.max(10,p.bid+Number(v));break




 }
 render()
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a');if(!b)return
 const d=b.dataset
 if(d.tab)return go(d.tab)

 if(d.period){period=+d.period;return render()}
 if(d.do)return act(d.do,d.v)
 if(b.id==='reset'){historyPage=adView=adFilter=0;period=30;slot=2;old=false;reverse=true;S.onlyBad=false;resetDemo();return go('dashboard')}

 if(b.matches('.cl-item')){state.meeting=+d.id;calls()}
 if(b.id==='cl-back'){state.meeting=0;calls()}
 if(d.task){e.preventDefault();taskId=+d.task-1;go('tasks')}
})
document.addEventListener('change',e=>{
 const b=e.target,d=b.dataset

 if(d.act==='onlybad'){S.onlyBad=b.checked;render()}
 if(d.size!==undefined){
 if(!b.checked&&state.sizes.filter(Boolean).length===1){b.checked=true;return}
 state.qty=valid('#qty')||state.qty;state.sizes[d.size]=b.checked;render()
 }
 if(d.select){
 if(d.select==='Модель')state.index=+b.value
 if(d.select==='Сравнить с')state.compare=+b.value
 if(d.select==='Категория')filter=+b.value-1
 if(d.select==='Статус')state.tasks[taskId].stage=+b.value
 render()
 }
})
document.addEventListener('input',e=>{
 if(e.target.id==='cl-q'){query=S.q=e.target.value;searchCalls();renderList()}
 if(e.target.id==='qty'&&e.target.validity.valid&&e.target.value)state.qty=e.target.valueAsNumber
})
host.ondragstart=e=>{const b=e.target.closest('[data-do="task"]');if(b)e.dataTransfer.setData('text/plain',b.dataset.v)}
host.ondragover=e=>{if(e.target.closest('[data-col]'))e.preventDefault()}
host.ondrop=e=>{const col=e.target.closest('[data-col]'),key=e.dataTransfer.getData('text/plain');if(col&&/^[0-4]$/.test(key)){e.preventDefault();taskId=+key;state.tasks[taskId].stage=+col.dataset.col;render()}}

if(window===window.top)$('#expand').remove();else $('#return').remove()
matchMedia('(max-width:900px)').addEventListener('change',render)
resetDemo();render()

