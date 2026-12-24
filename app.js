const page=document.body.className, home=['index','sport','studio'], model=home.includes(page)?page:new URLSearchParams(location.search).get('v'), back=(home.includes(model)?model:'index')+'.html', tg='https://t.me/d_kiryan'
const projects=[
["Система управления продажами на WB","Внутренний сервис • Wildberries","Как я перевёл работу отдела продаж из десятков таблиц в один кабинет.","Чтобы проверить цифры, нам приходилось подключаться к удалённому компьютеру и открывать Excel. За несколько лет мы сменили три системы учёта. Когда отчёты расходились, разобраться в причинах было трудно.","Идея возникла у нас с коллегой. Он собрал первый прототип и настроил сервер. Примерно через неделю мы начали работать в системе. Я взял на себя дальнейшую разработку, от сверки отчётов до инструментов для фабрики.","Команда отказалась от Google-таблиц в ежедневной работе. Я почти перестал заходить в кабинет WB. Утром проверяю продажи по моделям, вижу отставание от плана и решаю, где проверить запасы, а где изменить рекламу.","WB"],
["СахарОК","Личный проект • Дневник и ИИ","Еда и замеры в одном чате, наблюдения по личной истории и вопросы к врачу.","Делаю этот дневник для себя. Между визитами к эндокринологу накапливаются записи и вопросы, к которым важно вернуться.","СахарОК собирает замеры, еду, записанный инсулин и события дня на одной шкале времени.","Тео помогает разбирать записи. В публичной версии нет расчёта доз и рекомендаций по изменению терапии.","ОК"],
["Сравнение карточек","Wildberries","Как сохранить платное сравнение WB и вернуться к нему через неделю.","Платное сравнение в кабинете Wildberries исчезает через три дня. Иногда за это время команда просто не успевает разобрать результаты.","В системе я сделал архив. Пока отчёт доступен, менеджер загружает его в сервис. Показатели сохраняются по артикулам и дням.","К данным можно вернуться после истечения трёх дней и сопоставить товары за нужный период. В демонстрации выше можно скачать копию на компьютер и позже загрузить её снова.","A/B"],
['Размерный ряд','Отдел продаж • Инструмент','Сколько штук каждого размера отдать в пошив?','Фабрика принимает заказ пачками. Если округлять каждую долю отдельно, сумма может разойтись с размером партии.','В системе распределение опирается на статистику заказов аналога из MPStats. В открытой версии можно ввести свои объёмы спроса по размерам.','Сначала рассчитываем целые пачки, затем отдаём оставшиеся размерам с самыми большими дробными остатками. Итог всегда соответствует округлённой партии.','XL'],
['Eart Studio','Telegram • Автоматизация','Кто напомнит вовремя забрать картину из студии?','После занятия картина остаётся в студии. Администратору приходится помнить, чья это работа, когда её забирать и кому уже написали.','Сотрудник добавляет картину в Telegram по шагам. Бот рассчитывает срок, отправляет напоминания в два этапа и позволяет отложить уведомление.','Когда картину выдают, сотрудник отмечает её как забранную. Историю можно выгрузить в CSV для отчёта.','ART'],
['GuchlexMarket','Telegram • Маркетплейс','От фотографии мотка пряжи до объявления в канале.','Участникам сообщества рукодельниц нужно продавать материалы. Администратор получает текст, фотографии и контакты в разных сообщениях.','Бот собирает их в одно объявление, показывает продавцу предпросмотр и отправляет публикацию на модерацию. Первое размещение бесплатное, следующие можно оплатить пакетом.','Модератор проверяет готовый пост. Если нужна правка, продавец получает причину отказа. Одобренное объявление бот публикует в канале.','GM'],
["skleyki.ru","Wildberries • Конструктор карточек","Сначала увидеть рейтинг будущей группы, потом объединить карточки.","В кабинете Wildberries было неудобно собирать варианты товара в одну группу. Хотелось заранее понять, каким будет общий рейтинг.","Я сделал рабочий сервис, где менеджер мог выделить несколько карточек или перетащить их в группу. Ещё до отправки изменений на WB он видел предварительный рейтинг склейки.","Если состав подходил, оставалось подтвердить объединение одной кнопкой. Если рейтинг не устраивал, можно было сразу изменить набор карточек и проверить другой вариант.","★"],
['Guchlex Market','Сайт • Справочный центр','Как объяснить правила площадки до первого объявления?','Покупателю важно понять, что он найдёт в канале. Продавцу нужно узнать, какие материалы принимают и как оформить публикацию.','На главной показаны примеры объявлений, порядок работы и тарифы. Отдельная справка содержит правила, шаблоны текстов и пошаговые инструкции по работе с ботом.','Человек может выбрать подходящий шаблон, подготовить фотографии и перейти в Telegram уже с готовым описанием товара.','GM'],
["Sifu Bot","Telegram • Архивный проект","Напоминал о тренировках, вёл занятие по упражнениям и сохранял прогресс.","Статичная программа не учитывает, что одни упражнения уже даются легко, а в других прогресс остановился.","Я сделал фитнес-бота. Он составлял программу, напоминал о занятии и вёл тренировку с рабочим весом и GIF для каждого упражнения.","В одном месте можно было сопоставить результаты упражнений, замеры тела и фотографии за разные периоды. Сейчас бот отключён.","SIFU"],
["Telegram-ассистент","Отдел продаж • Автоматизация","Как договорённости с созвона становятся задачами для команды.","После встречи кто-то должен найти запись, разобрать обсуждение и назначить ответственных. Я связал Telegram, сервис встреч и систему управления продажами, чтобы договорённости попадали в работу сразу после созвона.","Бот создаёт ссылку на встречу, отправляет её в общий чат и отмечает нужных людей. После созвона ассистент через API получает свежую запись и передаёт её в Yandex SpeechKit для расшифровки.","Ассистент сверяет расшифровку с глоссарием команды. В нём указаны роли и зоны ответственности. Ассистент публикует итоги встречи, ставит задачи и обновляет глоссарий для следующих созвонов.","TG"],
["Автоматизация опросов","Telegram • Автоматизация","Обработка опросов и визуальных заданий с управлением из общей Telegram-панели."],
["Битва регионов","Веб-игра • Личный проект","Квиз-дуэли на пять вопросов, два рейтинга и запуск с хранением данных в России."]
]
const caseRoutes=['sales','saharok','compare','sizes','eart-studio','guchlexmarket','case','case','sifu','assistant','survey-automation','bitva-regionov']
const url=i=>(caseRoutes[i]||'case')+'.html?v='+back.split('.')[0]+'&id='+i
const sequence=(...labels)=>'<div class="sequence">'+labels.map((s,n)=>'<span style="--n:'+n+'">'+s+'</span>').join('')+'</div>'
const wave='<div class="wave">'+Array.from({length:28},(_,n)=>'<i style="--n:'+n+';height:'+(15+Math.abs(Math.sin(n*.72))*82)+'%"></i>').join('')+'</div>'
const covers=[
 '<div class="slip"><small>Отдел продаж · WB</small><b>91 690 ₽</b>прежние расходы в месяц</div>'+sequence('01 · Заказ отправлен','02 · Цена согласована','03 · В работе у фабрики'),
 '<img src="teo-night.png" alt=""><i class="glow"></i><div class="stars">✦　✧　　 ✦</div>'+sequence('Дневник','Тео в тестировании','Подготовка к приёму'),
 '<strong>A/B</strong>'+sequence('Отчёт WB','Сохранить копию','Открыть через неделю'),
 '<div class="sizeset">'+['S','M','L'].map((s,n)=>'<b style="--n:'+n+'">'+s+'</b>').join('')+'</div>'+sequence('Спрос по размерам','Расчёт партии','Заказ в пошив'),
 '<strong>ART</strong>'+sequence('Картина в студии','Пора забрать','Забрано ✓'),
 '<strong>GM</strong>'+sequence('Фото и описание','Модерация','В канале ✓'),
 '<div class="deck"><b>✳</b><b>✳</b><b>✳</b></div>'+sequence('Выбор карточек','★ Рейтинг группы','Объединить'),
 '<img src="craft.jpg" alt="">'+sequence('Материалы','Правила','Перейти в Telegram ↗'),
 '<strong>SIFU</strong>'+sequence('Цель','Тренировка','Новый план'),
 '<div class="voice"><b>▶</b>'+wave+'</div>'+sequence('Запись созвона','Расшифровка','✓ Задачи назначены'),
 '<strong>✓</strong>'+sequence('Входящие задания','Журнал событий','Панель аккаунтов'),
 '<img src="region-cover.png" width="1200" height="630" alt="">'
]
const art=i=>'<div aria-hidden="true" class="art">'+covers[i]+'</div>'
const caseOrder=[0,11,9,1,6,8,4,5,10,7]
const order=[...caseOrder,2,3]
const link=i=>'<a class="tile c'+i+'" href="'+url(i)+'">'+art(i)+'<small>'+String(order.indexOf(i)+1).padStart(2,'0')+' / '+projects[i][1]+'</small><h3>'+projects[i][0]+' ↗</h3><p>'+projects[i][2]+'</p>'+(i===0?'<b class="fact">5 сотрудников · 1 фабрика · 4 кабинета WB</b>':'')+'</a>'

const costs="<aside class=\"cost\"><div class=\"cost-summary\"><h3>Прежние регулярные расходы</h3><p class=\"cost-total\"><span class=\"cost-accessible\">91 690 ₽</span><strong aria-hidden=\"true\"><span style=\"--cost-delay:1160ms\">9</span><span style=\"--cost-delay:1245ms\">1</span><span style=\"--cost-delay:1330ms\"> </span><span style=\"--cost-delay:1415ms\">6</span><span style=\"--cost-delay:1500ms\">9</span><span style=\"--cost-delay:1585ms\">0</span><span style=\"--cost-delay:1670ms\"> </span><span style=\"--cost-delay:1755ms\">₽</span></strong><span>в месяц</span></p></div><dl class=\"cost-list\"><div style=\"--cost-delay:0ms\"><dt>Оцифровка</dt><dd>60 000 ₽</dd></div><div style=\"--cost-delay:160ms\"><dt>Управление ставками</dt><dd>5 000 ₽</dd></div><div style=\"--cost-delay:320ms\"><dt>Рекламный инструмент</dt><dd>1 690 ₽</dd></div><div style=\"--cost-delay:480ms\"><dt>Таск-трекер</dt><dd>5 000 ₽</dd></div><div style=\"--cost-delay:640ms\"><dt>A/B-тесты фотографий</dt><dd>5 000 ₽</dd></div><div style=\"--cost-delay:800ms\"><dt>Менеджер по отзывам и вопросам</dt><dd>15 000 ₽</dd></div></dl>"+'<p>Разовое внедрение прежней системы стоило 80 000 ₽ и заняло неделю.</p><p>Сейчас хостинг стоит 600 ₽, API — ~1 600 ₽ в месяц. На разработку и поддержку я трачу 20–40 часов в неделю.</p></aside>'
function iLabels(i,labels){
 if(i===0)return ['С чего всё началось','Первая неделя','Четыре месяца спустя']
 if(i===9)return ['Зачем я это сделал','Встреча и запись','Кто за что отвечает']
 return labels
}
const wbIntro=`<div class="wb-book">
<div class="wb-motion-preview"><div><small>План дня · пример</small><strong>44 из 55 заказов к 14:00</strong></div><div class="wb-preview-chart" aria-hidden="true"><div class="wb-preview-track"><span></span></div><i></i></div></div><div class="wb-scale"><div><b>5</b>сотрудников</div><div><b>1</b>фабрика</div><div><b>200+</b>карточек в 4 кабинетах</div><div><b>150+ млн ₽</b>оборот за год</div></div>
<div class="wb-before"><div><small>Раньше</small><strong>Удалённый компьютер → Excel → сверка вручную</strong>Мы сменили три системы учёта. Когда цифры расходились, приходилось искать причину в разных отчётах.</div>
<div><small>Сейчас</small><strong>Открываю план дня и сразу вижу отстающие товары</strong>Мы сверили отчёты с WB до копейки. Команда перестала вести ежедневный учёт в Google Таблицах.</div></div>
<p class="wb-role">Я руковожу отделом продаж. В сезон оборот достигает десятков миллионов рублей в месяц. Мы с коллегой придумали систему для своей команды. Он собрал прототип и настроил сервер. Я продолжил разработку и связал продажи, производство и работу с покупателями.</p></div>`
const shirt=`<svg class="wb-shirt" viewBox="0 0 240 250" aria-hidden="true"><defs><pattern id="ribwb" width="4" height="6" patternUnits="userSpaceOnUse"><path d="M0 0V6" stroke="#fff" stroke-opacity=".16" stroke-width="2"/></pattern><path id="cutwb" d="M92 12Q120 32 148 12L189 32 235 204 202 214 173 108 178 238Q121 246 62 238L67 108 38 214 5 204 51 32Z"/></defs><use href="#cutwb" fill="#2449ed"/><use href="#cutwb" fill="url(#ribwb)"/><path d="M92 12Q118 63 148 12M51 32Q74 58 67 108M189 32Q166 58 173 108M63 228Q120 236 177 228M8 194L41 204M199 204L232 194" fill="none" stroke="#132a9a" stroke-width="3"/><path d="M91 13Q120 55 149 13" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2"/></svg>`
const pulse=`<div class="wb-book">
<div class="wb-title"><small>Один товар глазами команды · вымышленные данные</small><h2>Что происходит<br>с одним лонгсливом</h2></div>
<div class="wb-scene"><div><small>01 / Продажи и реклама</small><h3>Успеем выполнить план?</h3><p>В течение дня система сравнивает заказы с планом и прогнозирует итог. В 14:00 уже видно, что лонгслив отстаёт.</p><p>Менеджер проверяет остатки, смотрит, какие запросы приводят покупателей, и исключает лишние. Перед скидкой пересчитывает прибыль с продажи.</p></div>
<div class="wb-stage wb-blue"><div class="wb-paper"><div class="wb-row"><b>План дня</b><time>14:00</time></div>
<div class="wb-row">Лонгслив · DM-101 <em>−20%</em></div>
<div class="wb-meter"><i></i></div><div class="wb-row"><b>44 заказа</b>цель к 14:00 · 55</div>
<div class="wb-row">Прогноз на вечер<b>80 из 100</b></div></div>
<div class="wb-sticker">На складе 72 шт. → Проверить рекламу</div></div></div>

<div class="wb-scene"><div><small>02 / Заказы фабрикам</small><h3>Сколько шить каждого размера?</h3><p>Менеджер задаёт объём партии. Система делит её по спросу и округляет количество до пачек по 10 штук.</p><p>У фабрики есть доступ только к заказам. Она предлагает цену и отмечает этапы пошива. Обе стороны видят одну и ту же карточку.</p></div>
<div class="wb-stage wb-mint"><div class="wb-paper wb-ticket"><small>Заказ № 014 · Менеджер</small><strong>Лонгслив × 300</strong>
<div class="wb-sizes">${['XS','S','M','L','XL'].map((x,i)=>'<div>'+x+'<b>'+[30,70,100,60,40][i]+'</b></div>').join('')}</div>
<div class="wb-row">Фабрика<b>690 ₽ / шт.</b></div><div class="wb-row">Согласовано<b>207 000 ₽</b></div></div>${shirt}
<div class="wb-progress">✓ Цена согласована　 <b>● В пошиве</b>　 Отгрузка</div></div></div>

<div class="wb-scene"><div><small>03 / База знаний и автоответы</small><h3>«А у него есть шов внутри?»</h3><p>ИИ ищет повторы в отзывах, вопросах и чатах, учитывает сведения от фабрики и команды. Менеджер проверяет каждый новый факт о модели.</p><p>Для обучения я собрал сотни ответов менеджеров. Когда команда одобрит достаточно примеров, бот сможет сам отвечать на вопросы и отзывы по этой модели.</p></div>
<div class="wb-stage wb-lilac"><div class="wb-chat"><small>Из отзыва</small>«Шов почти не чувствуется»</div><div class="wb-chat"><small>От фабрики</small>«На этой модели плоский шов»</div><div class="wb-check">✓ Менеджер подтвердил факт</div><div class="wb-chat wb-answer"><small>Ответ покупателю</small>Да, внутри есть шов. У этой модели он плоский.</div></div></div>

<div class="wb-scene"><div><small>04 / Возвраты</small><h3>Что случилось с вещью?</h3><p>В чате ассистент сопоставляет описание, фото и видео с датами покупки и обращения. Менеджер видит рекомендацию и её обоснование.</p><p>Решение по возврату принимает сотрудник.</p></div>
<div class="wb-stage wb-peach"><div class="wb-paper"><small>Заявка на возврат · № 028</small><strong>«Разошёлся шов на рукаве»</strong><div class="wb-row">12 мая · Покупка<b>14 мая · Заявка</b></div><div class="wb-row">Вложения<b>2 фото　1 видео</b></div><div class="wb-note"><b>ИИ рекомендует одобрить</b>На фото ткань целая, а строчка распустилась вдоль шва. Возможен дефект пошива.</div></div></div></div>

<div class="wb-scene"><div><small>05 / Команда</small><h3>Кто проверит партию?</h3><p>Бот приглашает коллег на созвон в Telegram. После встречи он получает запись, расшифровывает её через Yandex SpeechKit и сверяет поручения с ролями команды.</p><p>Задача сохраняет связь с обсуждением. По понедельникам бот присылает итоги недели из 11 пунктов.</p><a class="related" href="${url(9)}">Как устроен Telegram-ассистент ↗</a></div>
<div class="wb-stage wb-blue"><div class="wb-wave">${Array.from({length:48},(_,i)=>'<i style="height:'+Math.round(12+75*Math.abs(Math.sin(i*3.7)*Math.cos(i*.27)))+'%"></i>').join('')}</div>
<div class="wb-quote">03:12　«Давайте до пятницы проверим швы у всей партии»</div><div class="wb-paper"><small>Задача из созвона</small><strong>Проверить партию № 014</strong><div class="wb-row">Менеджер по закупкам<b>До пятницы</b></div></div></div></div>
<div class="wb-title"><small>Результат для бизнеса</small><h2>Что изменилось в расходах</h2></div></div>`

const bot=`<section class="story"><small>Между встречами</small><h2>Всё начинается в чате</h2>
<h3>Задача из сообщения</h3><p>Коллега может поставить задачу через бота прямо в Telegram. Если в общем чате кто-то сообщает о проблеме с сервисом, бот сам подключается к обсуждению и уточняет детали.</p>
<div class="dialog"><small>Пример диалога</small><p>Не могу согласовать заказ.</p><p>На каком этапе? Что происходит после нажатия?</p><p>После согласования цены статус остаётся прежним.</p><b>✓ Заявка добавлена в список доработок</b></div>
<p>Бот описывает проблему в системе и назначает приоритет с учётом её важности. Мне как руководителю видно, что мешает работе команды.</p>
<h3>По понедельникам</h3><p>Бот присылает сводку из 11 пунктов за завершившуюся неделю. Для подготовки к встрече не нужно перечитывать всю переписку.</p></section>`

const wbScope="<section class=\"wb-scope\" aria-labelledby=\"wb-scope-title\">\n  <h2 id=\"wb-scope-title\">Что уже работает и куда развиваемся</h2>\n  <div class=\"wb-scope-layout\">\n    <div class=\"wb-scope-built\">\n      <h3>Уже работает</h3>\n      <ul class=\"wb-scope-list\">\n        <li><strong>Продажи и финансы</strong><span>План дня, прибыль по товарам, сверка отчётов и график выплат WB.</span></li>\n        <li><strong>Склад и производство</strong><span>Остатки и поставки, расчёт партии по размерам, заказы и согласование цен с фабрикой.</span></li>\n        <li><strong>Реклама и контент</strong><span>Управление ставками и запросами, сохранение сравнений карточек WB, A/B-тесты обложек.</span></li>\n        <li><strong>Работа с покупателями</strong><span>База знаний по товарам, автоответы на отзывы и вопросы, рекомендации по возвратам.</span></li>\n        <li><strong>Команда</strong><span>Раздельные доступы, расшифровки созвонов, задачи, очередь доработок и отчёты в Telegram.</span></li>\n      </ul>\n    </div>\n    <div class=\"wb-scope-next\">\n      <div class=\"wb-scope-progress\">\n        <h3>В процессе</h3>\n        <p>Дорабатываю рекламный блок, чтобы команда быстрее замечала, где кампания отклоняется от плана.</p>\n      </div>\n      <div class=\"wb-scope-plans\">\n        <h3>В планах</h3>\n        <strong>Автопилот рекламы</strong>\n        <p>Связать кампании с планом продаж. Автопилот будет отсекать нерелевантные запросы, запускать A/B-тесты обложек и ставить вариант, который лучше сработал на целевых запросах.</p>\n      </div>\n    </div>\n  </div>\n</section>"
const tour=`<div class="tour"><h3>Попробуйте систему в деле</h3><div class="tourbar"><small>Демо · Вымышленные данные</small><a href="sales-demo.html" class="btn" target="_blank" rel="noopener">На весь экран ↗</a></div><iframe loading="lazy" title="Демо системы управления продажами" src="sales-demo.html"></iframe><p>В «Заказах фабрикам» рассчитайте новую партию и согласуйте цену. В «Истории интерфейса» можно посмотреть шесть этапов развития сервиса.</p></div>`
const nav='<header><a class="logo" href="'+back+'">✳ d_kiryan</a><a href="'+back+'#works">Кейсы</a><a href="'+back+'#try">Инструменты</a><a class="btn" href="'+tg+'">Telegram ↗</a></header>'
const foot='<footer id="contact"><small>Дмитрий Кирьянов / Екатеринбург</small><h2>Обсудим проект?</h2><p>Расскажите, что приходится делать вручную и какой результат хотите получить.</p><a class="btn" href="'+tg+'">Написать в Telegram ↗</a></footer>'
let currentCase
let html=''
if(home.includes(page)){
html=(page==='index'?'':'<nav>'+home.map((k,i)=>'<a class="'+(page===k?'active':'')+'" href="'+k+'.html">'+['01 Коллаж','02 Спорт','03 Студия'][i]+'</a>').join('')+ '</nav>')+nav+
`<main><section class="hero"><div class="intro"><small>Разработка на заказ &nbsp; / &nbsp; Екатеринбург</small><h1>${page==='sport'?'Сервисы<br>для дела':page==='studio'?'Проекты<br><i>Дмитрия</i><br>Кирьянова':'Дмитрий<br>Кирьянов'}</h1><p>${page==='sport'?'Я Дмитрий Кирьянов. ':''}Руковожу отделом продаж на Wildberries и разрабатываю веб-сервисы и Telegram-ботов для бизнеса. Один из таких сервисов я сделал для своей команды.</p><a class="btn" href="${tg}">Обсудить задачу в Telegram ↗</a> <a class="more" href="#works">Кейсы ↓</a></div><div class="visual"><div class="orbit"></div><img src="pc.png" alt="Синий ретрокомпьютер с пиксельной улыбкой"><b>AI<br>inside</b><span>✳</span><em>✦</em></div></section>
<div class="strip" aria-label="Web, Telegram, Wildberries, Claude, Codex, Gemini, ChatGPT"><div class="tape" aria-hidden="true">${'<span>WEB ✳ TELEGRAM ✳ WILDBERRIES ✳ CLAUDE ✳ CODEX ✳ GEMINI ✳ CHATGPT ✳ </span>'.repeat(4)}</div></div>
<section id="works"><small>01 / Разработка для бизнеса и личные проекты</small><h2>Кейсы</h2><div class="grid">${caseOrder.map(link).join('')}</div></section>
<section id="approach"><div><small>Мой подход</small><h2>Сначала сам<br>прохожу путь<br><i>команды.</i></h2></div><div><p>В отделе продаж я раз за разом сверял таблицы с отчётами. Хотелось открыть одно окно и сразу понять, что делать с товаром. Так появилась наша система управления продажами.</p><p>С клиентами начинаю так же. Прошу показать обычный рабочий день. Где приходится копировать цифры? Как долго заказ ждёт согласования? Кто ищет задачи в переписке?</p><p>Выбираем один процесс. Собираю первую версию, даю её людям, которые будут с ней работать, и дорабатываю по их обратной связи.</p><a class="btn" href="${tg}">Рассказать о своей задаче ↗</a></div></section><section id="try"><small>02 / Попробовать в браузере</small><h2>Инструменты WB</h2><div class="grid">${link(2)+link(3)}</div></section></main>`
}else{
let i=location.pathname.endsWith('assistant.html')?9:/\/(sales|pulse)\.html$/.test(location.pathname)?0:page==='compare'?2:page==='sizes'?3:Number(new URLSearchParams(location.search).get('id')),p=projects[i]||projects[0]
currentCase=projects[i]?i:0;i=currentCase
document.title=p[0]+' • Дмитрий Кирьянов'
html=nav+`<main class="detail"><a href="${back}#${[2,3].includes(i)?'try':'works'}">← Все проекты</a><section><small>${p[1]}</small><h1>${p[0]}</h1><h3>${p[2]}</h3>${i===0?wbIntro:""}${i===0?'':page==='case'?'<div id="lab"></div>':'<div id="tool"></div>'}${i===0?pulse+costs+tour+wbScope:`<article>${iLabels(i, ['Задача','Как устроено',i===1?'Тео в разработке':i===8?'Результат и статус':'Результат']).map((x,k)=>'<div><small>0'+(k+1)+' / '+x+'</small><p>'+p[k+3]+'</p></div>').join('')}</article>`}${i===9?bot:""}<div id="details"></div><h3>${i===0?"Попробуйте инструменты":"Ещё проекты"}</h3><div class="grid">${(i===0?[2,3]:i===9?[0,2]:i===7?[5,4]:i===5?[7,4]:[i===2?3:0,i===1?4:1]).map(link).join('')}</div></section></main>`
}
document.body.insertAdjacentHTML('afterbegin',html+foot)


const pause=document.createElement('button')
pause.className='motion'
pause.type='button'
const motionPreference=matchMedia('(prefers-reduced-motion: reduce)')
let stopped=motionPreference.matches
try{
 const saved=sessionStorage.getItem('portfolioMotion')
 if(saved!==null)stopped=saved==='off'
}catch{}
function renderMotion(){
 document.body.classList.toggle('paused',stopped)
 pause.textContent=stopped?'▶ Включить анимацию':'Ⅱ Пауза анимации'
}
pause.onclick=()=>{
 stopped=!stopped
 try{sessionStorage.setItem('portfolioMotion',stopped?'off':'on')}catch{}
 renderMotion()
}
renderMotion()
if(home.includes(page))document.querySelector('.intro small').after(pause);else document.querySelector('.detail section>h3').after(pause)
const animationTimers = new Map()
const animationObserver = new IntersectionObserver(entries => {
 for (const {target, isIntersecting} of entries) {
  clearTimeout(animationTimers.get(target))
  animationTimers.delete(target)
  if (!isIntersecting) {
   target.classList.remove('playing')
   continue
  }
  const timer = setTimeout(() => {
   animationTimers.delete(target)
   const cost = target.closest('.cost')
   if (cost) {
    cost.classList.add('cost-visible')
    animationObserver.unobserve(target)
   } else {
    target.classList.add('playing')
   }
  }, 350)
  animationTimers.set(target, timer)
 }
}, {rootMargin: '-80px 0px -140px 0px'})
document.querySelectorAll('.art,.wb-stage,.wb-motion-preview,.cost-summary')
 .forEach(element => animationObserver.observe(element))
