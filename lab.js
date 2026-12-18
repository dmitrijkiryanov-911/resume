(()=>{
const id=currentCase, $=s=>document.querySelector(s)
if(id===undefined){
 const hero=$('.visual'), track=$('.tape')
 hero.addEventListener('pointermove',e=>{
 const r=hero.getBoundingClientRect()
 hero.style.setProperty('--x',((e.clientX-r.left)/r.width-.5)*22+'px')
 hero.style.setProperty('--y',((e.clientY-r.top)/r.height-.5)*22+'px')
 })
 hero.onpointerleave=()=>hero.removeAttribute('style')
 const frames=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add('arrived');frames.unobserve(e.target)}}))
 document.querySelectorAll('.tile,#approach').forEach(e=>{e.classList.add('enter');frames.observe(e)})
 return
}
const notes=[
['Заказ с двух сторон','В одном окне менеджер рассчитывает партию, в другом фабрика видит состав заказа и предлагает цену. В демо можно пройти обе роли. После согласования меняется статус одного и того же заказа.','JavaScript · Node.js · SQLite · WB API','Около недели до первой рабочей версии. Команда пользуется сервисом около четырёх месяцев.'],
['Почему важен порядок событий','Одна запись мало говорит о том, как прошёл день. Поэтому я связал еду, прогулки и заметки со временем. В демо можно собрать ленту, отфильтровать события и подготовить вопросы к приёму. Это иллюстрация сценария без медицинских расчётов.','React · TypeScript · Vite','Дневник работает. Тео проходит тестирование.'],
['Что именно сравниваем','Сначала выбираем два артикула и общие даты. Затем смотрим, где расходятся результаты. Высокая доля переходов ещё не означает больше заказов. Сравните количество заказов на тысячу показов и долю покупок после добавления в корзину.','JavaScript · Node.js · SQLite · JSON','Модуль системы управления продажами. В демо сохраняются четыре показателя по дням.'],
['Как распределяются пачки','Допустим, нужно заказать 310 вещей, а фабрика шьёт по 10. Сервис делит 31 пачку пропорционально спросу. Размеры с наибольшим остатком получают дополнительные пачки. Если убрать один размер, его доля распределится между остальными.','JavaScript · Node.js · SQLite · MPStats API','В рабочей версии статистика приходит по артикулу. Здесь можно ввести свои данные.'],
['Уведомления для двух ролей','Педагог указывает дату сдачи. По умолчанию работа хранится три месяца. За семь и за два дня до конца срока группа видит напоминание, а администратор получает личное сообщение с кнопками. После выдачи бот прекращает напоминания.','Python · aiogram 3 · SQLAlchemy · SQLite · Docker','Срок хранения и интервалы меняются в панели администратора.'],
['Как сохранить объявление целиком','Telegram присылает каждое фото альбома отдельным событием. Бот собирает снимки в одну публикацию и помнит этап заполнения. Если модератор просит поправить контакты, продавцу не приходится заново загружать фотографии или платить ещё раз. Через неделю бот спрашивает, удалось ли продать товар.','Python · aiogram 3 · SQLAlchemy · SQLite · aiohttp','Первое объявление бесплатно. Далее доступны разовые публикации и пакеты.'],
['Сначала примерить группу','Менеджер выбирает варианты одного товара и заранее видит, как изменится рейтинг. До подтверждения можно убрать карточку и проверить другой состав. В демо используется наглядное среднее с учётом количества оценок. Это условный расчёт, точная формула WB здесь не воспроизводится.','Веб-интерфейс · интеграция с Wildberries','Исторический проект. Сценарий восстановлен по описанию, связь с кабинетом отключена.'],
['Два маршрута на одном сайте','Покупатель знакомится с примерами объявлений и переходит в канал. Продавец проверяет, подходит ли материал, выбирает шаблон для одного товара или набора и переходит в бот. Правила и примеры вынесены в справочный центр, чтобы не искать их в истории канала.','React · TypeScript · Tailwind CSS · Vite','В проект входят главная страница и справочный центр.'],
['Что остаётся после тренировки','Бот сохранял результаты по упражнениям и сопоставлял их с предыдущими занятиями. Вторая часть истории — фотографии и замеры за разные даты. Так можно было отдельно посмотреть изменения в тренировках и в теле. Демо показывает только журнал повторений на примере одного упражнения.','Python · aiogram · HTTPX · pypdf','Архивный проект. Бот отключён.'],
['Почему одной расшифровки мало','Фраза «проверить новую партию» сама по себе не назначает исполнителя. Ассистент сопоставляет тему с ролями в глоссарии команды. В демо поменяйте ответственного и посмотрите, кому достанется задача после разбора встречи.','Telegram Bot API · API сервиса встреч · Yandex SpeechKit','Часть системы управления продажами. В примере используются готовые фрагменты встречи.']
]
const [heading,detail,tech,status]=notes[id]
const gallery={1:[['night.jpg','Сайт «СахарОК»'],['visit.jpg','Подготовка к приёму на промостранице']],5:[['text.PNG','Шаг 1 · Текст объявления'],['photo.PNG','Шаг 2 · Альбом фотографий']],7:[['market.jpg','Главная страница'],['help.jpg','Справочный центр']]}[id]
$('#details').innerHTML=(id===0?'':'<div class="brief"><h3>'+heading+'</h3><p>'+detail+'</p></div>')+(gallery?'<div class="gallery"><small>Экраны проекта · нажмите для увеличения</small><div>'+gallery.map(([src,label])=>'<button><img loading="lazy" src="'+src+'" alt="'+label+'">'+label+' ↗</button>').join('')+'</div></div>':'')+'<aside class="spec"><div><small>Технологии и интеграции</small><p>'+tech+'</p></div><div><small>О проекте</small><p>'+status+'</p></div></aside>'
for(const btn of document.querySelectorAll('.gallery button'))btn.onclick=()=>{
 const d=document.createElement('dialog')
 d.innerHTML='<button autofocus>Закрыть ×</button>'
 d.append(btn.querySelector('img').cloneNode())
 d.onclick=()=>d.close(); d.onclose=()=>{d.remove();btn.focus()}
 document.body.append(d);d.showModal()
}
if(id===0)return
if(id===2||id===3){
 const extra=document.createElement('div');extra.className='mini'
 $('#tool').prepend(extra)
 function plot(){
 const cells=id===3?[...document.querySelectorAll('#rows tr')].map(r=>[r.querySelector('input').value,Number(r.cells[3].textContent)]):[...document.querySelectorAll('#rows tr')].slice(1).map(r=>[r.cells[0].textContent,...[...r.querySelectorAll('input')].map(x=>Number(x.value))])
 extra.replaceChildren()
 if(!cells.length||cells.flat().some(n=>typeof n==='number'&&!Number.isFinite(n)))return
 const max=Math.max(1,...cells.map(c=>c[1]))
 for(const [label,...vs] of cells){
 const box=document.createElement('div')
 const title=document.createElement('b');title.textContent=label;box.append(title)
 vs.forEach((x,i)=>{let bar=document.createElement('i');bar.style.setProperty('--w',Math.max(0,100*x/(id===3?max:Math.max(1,...vs)))+'%');bar.textContent=(id===2?['A · ','B · '][i]:'')+x.toLocaleString('ru-RU');box.append(bar)})
 extra.append(box)
 }
 }
 const watch=new MutationObserver(()=>{if(!extra.isConnected)$('#tool').prepend(extra);plot()})
 const connect=()=>{watch.disconnect();watch.observe($('#result'),{childList:true});plot()}
 new MutationObserver(()=>{if(!extra.isConnected){$('#tool').prepend(extra);connect()}}).observe($('#tool'),{childList:true})
 connect();return
}
const titles=['Согласуйте заказ с фабрикой','Соберите день в дневнике','','','Примите картину на хранение','Опубликуйте объявление','Соберите склейку','Подготовьте объявление','Сравните две тренировки','Превратите встречу в задачу']
const root=$('#lab')
root.innerHTML='<div class="labtop"><small>Интерактивный макет · пример</small><button id="again">↻ Сначала</button></div><h3>'+titles[id]+'</h3><div class="workspace"><div id="controls"></div><div id="preview" aria-live="polite"></div></div><p class="local">Демонстрация в браузере. Данные вымышлены, ничего не отправляется.</p>'
const panel=$('#controls'), view=$('#preview')
const field=(title,el)=>'<label>'+title+el+'</label>'
const choice=(name,list)=>'<select id="'+name+'">'+list.map(x=>'<option>'+x+'</option>').join('')+'</select>'
const number=(name,v,min=1,max=9999)=>'<input type="number" id="'+name+'" min="'+min+'" max="'+max+'" value="'+v+'" required>'
const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
function show(tag,title,body){
 const signs=['↗','✦','','','✿','✳','★','✂','↟','◉']
 view.innerHTML='<div class="print"><i class="seal" aria-hidden="true">'+signs[id]+'</i><small>'+tag+'</small><h4>'+title+'</h4>'+body+'</div>'
}
function actions(labels,fn){
 const box=document.createElement('div');box.className='actions'
 labels.forEach((label,i)=>{const b=document.createElement('button');b.textContent=label;b.onclick=()=>{if([...panel.querySelectorAll('input')].every(x=>x.reportValidity()))fn(i)};box.append(b)})
 panel.append(box)
}
function init(){
 panel.replaceChildren();panel.oninput=null;view.ondrop=null;view.ondragover=null
 if(id===0){
 let step=0,qty=300,price=450
 function draw(){
 panel.innerHTML=[field('Количество, шт',number('units',qty)),field('Цена фабрики за штуку, ₽',number('price',price)), '<p>Проверьте итог и подтвердите заказ от лица менеджера.</p>','<p>Фабрика может сообщить команде о начале работы.</p>','<p>Менеджер видит новый этап в своём кабинете.</p>'][step]
 const render=()=>{
 qty=$('#units')?Number($('#units').value):qty;price=$('#price')?Number($('#price').value):price
 show(['Менеджер','Фабрика','Менеджер','Фабрика','Статус заказа'][step]+' · № 014','Лонгслив × '+qty,'<p>'+(step?price+' ₽ за штуку · '+(price*qty).toLocaleString('ru-RU')+' ₽':'Ожидает отправки')+'</p><b>'+['Черновик','Запрос цены','Цена на согласовании','Цена согласована','✓ В пошиве'][step]+'</b><progress max="4" value="'+step+'"></progress>')
 }
 panel.oninput=render;render()
 if(step<4)actions(step===2?['Согласовать','Изменить цену']:[['Передать фабрике','Предложить цену','','Начать пошив'][step]],i=>{step+=i?-1:1;draw()})
 }draw()
 }else if(id===9){
 let step=0
 panel.innerHTML=field('Фрагмент встречи',choice('topic',['Проверить образцы к пятнице','Обновить фотографии завтра']))+field('Ответственный в глоссарии',choice('who',['Менеджер товара','Руководитель отдела','Менеджер контента']))
 function draw(){
 const task=$('#topic').value,who=$('#who').value
 show(['Запись · 00:12','Текст встречи','Глоссарий','Отдел продаж · новая задача'][step],['Планёрка','«'+task+'»',who,'✓ '+task][step],step===0?'<div class="sound">'+wave+'</div>':step===1?'<p>Выделены действие и срок.</p>':step===2?'<p>'+task+'</p>':'<p>Исполнитель · '+who+'</p><b>В очереди команды</b>')
 panel.querySelector('.actions')?.remove()
 if(step<3)actions([['Расшифровать','Сверить с глоссарием','Поставить задачу'][step]],()=>{step++;draw()})
 }
 panel.oninput=()=>{step=0;draw()};draw()
 }else if(id===6){
 const data=[['Синий',4.9,80],['Розовый',4.2,40],['Лайм',4.7,20],['Графит',4.5,60]]
 const chosen=new Set([0,2])
 function draw(done=false){
 panel.innerHTML='<p>Нажмите на варианты или перетащите их в группу.</p><div class="swatches"></div>'
 let count=0,sum=0
 data.forEach(([name,r,n],i)=>{
 const b=document.createElement('button');b.draggable=true;b.disabled=done;b.setAttribute('aria-pressed',chosen.has(i))
 b.innerHTML='<i></i>'+name+'<br>★ '+r+' · '+n+' оценок'
 b.onclick=()=>{chosen.has(i)?chosen.delete(i):chosen.add(i);draw()}
 b.ondragstart=e=>e.dataTransfer.setData('text/plain',String(i))
 $('.swatches').append(b);if(chosen.has(i)){count+=n;sum+=n*r}
 })
 view.ondragover=e=>e.preventDefault()
 view.ondrop=e=>{e.preventDefault();const n=e.dataTransfer.getData('text/plain');if(!done&&/^[0-3]$/.test(n)){chosen.add(+n);draw()}}
 show(done?'✓ Группа собрана':'Предварительный рейтинг',count?'★ '+(sum/count).toFixed(2).replace('.',','):'Нет карточек','<p>'+[...chosen].map(i=>data[i][0]).join(' · ')+'</p>'+count+' оценок')
 if(!done){actions(['Объединить · '+chosen.size],()=>draw(true));$('.actions button').disabled=chosen.size<2}
 }draw()
 }else if(id===1){
 const events=[['08:30','Завтрак'],['13:00','Обед']]
 panel.innerHTML=field('Событие',choice('event',['Прогулка','Завтрак','Обед','Ужин']))+field('Время','<input id="time" type="time" required value="09:15">')+field('Показать',choice('filter',['Весь день','Питание','Активность']))
 function draw(review=false){
 const list=events.filter(e=>!$('#filter').selectedIndex||($('#filter').selectedIndex===2)===(e[1]==='Прогулка')).sort((a,b)=>a[0].localeCompare(b[0]))
 show(review?'К приёму · памятка':'Лента дня',review?'Что обсудить?':'Сегодня',list.map(([t,n])=>'<div class="line">'+t+' · '+n+'</div>').join('')||'<p>Добавьте событие этого типа.</p>')
 if(review)view.querySelector('.print').insertAdjacentHTML('beforeend','<p>Какие детали о еде и активности стоит отмечать в следующий раз?</p>')
 }
 $('#filter').onchange=()=>draw()
 actions(['Добавить','К приёму'],i=>{if(!i){events.push([$('#time').value,$('#event').value]);$('#filter').selectedIndex=0}draw(!!i)});draw()
 }else if(id===4){
 panel.innerHTML=field('Работа',choice('painting',['Вечернее море','Ирисы','Первый снег']))+field('Дата сдачи','<input type="date" id="date" min="2000-01-01" max="2099-12-31" required value="2026-01-31">')
 let delay=0
 function draw(done=false){
 if(!$('#date').value)return
 const d=new Date($('#date').value+'T12:00:00'),end=new Date(d.getFullYear(),d.getMonth()+4,0)
 end.setDate(Math.min(end.getDate(),d.getDate()))
 const date=n=>new Date(end.getFullYear(),end.getMonth(),end.getDate()+n).toLocaleDateString('ru-RU')
 show('Хранение · 3 месяца',$('#painting').value,done?'<b>✓ Работа выдана. Напоминания сняты.</b>':'<p>Хранить до '+date(0)+'</p><div class="line">Первое напоминание · '+date(-7)+'</div><div class="line">Финальное · '+date(-2)+'</div>'+(delay?'<p>Повторить '+date(-2+delay)+'</p>':''))
 }
 panel.oninput=()=>{delay=0;draw()}
 actions(['Отложить финальное на день','Забрано'],i=>{if(!i)delay++;draw(!!i);if(i)panel.querySelectorAll('input,select,button').forEach(b=>b.disabled=true)});draw()
 }else if(id===8){
 panel.innerHTML=field('Упражнение',choice('move',['Приседания','Подтягивания','Отжимания']))+field('Прошлый результат',number('before',10,1,500))+field('Сегодня',number('after',12,1,500))
 function draw(){
 const a=+$('#before').value,b=+$('#after').value,d=b-a
 if(!$('#before').validity.valid||!$('#after').validity.valid)return show('Журнал','Проверьте ввод','От 1 до 500 целых повторений.')
 show($('#move').value,(d>0?'+':'')+d+' повт.',[a,b].map((x,i)=>'<p>'+(i?'Сегодня':'Раньше')+' · '+x+'</p><progress value="'+x+'" max="'+Math.max(a,b)+'"></progress>').join('')+'<p>'+(d>0?'Результат вырос':d<0?'Результат снизился':'Без изменений')+'</p>')
 }panel.oninput=draw;draw()
 }else if(id===5||id===7){
 const site=id===7
 panel.innerHTML=field(site?'Формат':'Материал',choice('kind',site?['Один товар','Набор']:['Бисер','Пряжа','Ленты']))+field('Описание','<input id="item" maxlength="70" required value="'+(site?'Хлопковая пряжа, 3 мотка':'Медовый оттенок, 50 г')+'">')+field('Цена, ₽',number('rub',350,1,999999))
 let step=0
 function draw(){
 const text=escape($('#kind').value)+' · '+escape($('#item').value)+' · '+escape($('#rub').value)+' ₽'
 show(site?'Шаблон объявления':['Предпросмотр','На модерации','Опубликовано в демо-канале'][step],site?$('#kind').value:['Черновик','Проверка','✓ Готово'][step],'<p>'+text+'</p>'+(site?'<p>'+($('#kind').selectedIndex?'Перечислите состав набора и укажите общую цену.':'Уточните цвет, количество и состояние материала.')+'</p>':'<p>Фото · 1 из 1</p>'))
 panel.querySelector('.actions')?.remove()
 if(site)actions(['Получить текст'],()=>{const area=document.createElement('textarea');area.value=text;area.readOnly=true;view.append(area);area.select()})
 else if(step<2)actions(step?['Одобрить','На правку']:['Отправить модератору'],i=>{step=i?0:step+1;draw();if(i)view.querySelector('.print').insertAdjacentHTML('beforeend','<b>Уточните состояние материала.</b>')})
 }
 panel.oninput=()=>{step=0;draw()};draw()
 }
}
$('#again').onclick=init;init()
})()


