  function sparkPath(values, w, h){
    if(!values.length) return '';
    var min = Math.min.apply(null, values);
    var max = Math.max.apply(null, values);
    var range = (max - min) || 1;
    var step = values.length > 1 ? w / (values.length - 1) : 0;
    var pts = values.map(function(v, i){
      var x = i * step;
      var y = h - ((v - min) / range) * (h - 4) - 2;
      return x.toFixed(1) + ',' + y.toFixed(1);
    });
    return pts.join(' ');
  }
  function sparkSvg(values, colorVar){
    var w = 100, h = 32;
    var pts = sparkPath(values, w, h);
    var last = pts.split(' ').slice(-1)[0];
    var lastXY = last ? last.split(',') : ['0','0'];
    return '<svg class="kpi-spark" width="100" height="32" viewBox="-3 -3 106 38" preserveAspectRatio="none" aria-hidden="true">' +
      '<polyline points="' + pts + '" fill="none" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" style="stroke:var(' + colorVar + ')"/>' +
      '<circle cx="' + lastXY[0] + '" cy="' + lastXY[1] + '" r="2.2" style="fill:var(' + colorVar + ')"/>' +
      '</svg>';
  }
  function dashTrendChartSvg(days){
    if(!days.length) return '<div class="dash-chart-empty">Нет данных за период</div>';
    var builtin = getBuiltinMetricByKey();
    var ordersVals = days.map(function(d){ var v = builtin.ordersRub.get(d); return v == null ? 0 : v; });
    var profitVals = days.map(function(d){ var v = builtin.profitActual.get(d); return v == null ? 0 : v; });

    var W = 640, H = 230, padL = 6, padR = 6, padT = 12, padB = 24;
    var innerW = W - padL - padR, innerH = H - padT - padB;
    var n = days.length;
    var step = innerW / n;
    var barW = Math.max(2, Math.min(30, step * 0.55));
    var maxOrders = Math.max.apply(null, ordersVals.concat([0]));
    var minProfit = Math.min.apply(null, profitVals.concat([0]));
    var maxProfit = Math.max.apply(null, profitVals.concat([0]));
    var axisMax = Math.max(maxOrders, maxProfit, 1);
    var axisMin = Math.min(0, minProfit);
    var range = (axisMax - axisMin) || 1;
    function yFor(v){ return padT + innerH - ((v - axisMin) / range) * innerH; }
    var zeroY = yFor(0);

    var bars = ordersVals.map(function(v, i){
      var x = padL + i * step + (step - barW) / 2;
      var y = yFor(v);
      var top = Math.min(y, zeroY), h = Math.max(1, Math.abs(zeroY - y));
      return '<rect x="' + x.toFixed(1) + '" y="' + top.toFixed(1) + '" width="' + barW.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="2" style="fill:var(--accent-soft);stroke:var(--accent);stroke-width:1"/>';
    }).join('');

    var linePts = profitVals.map(function(v, i){
      var x = padL + i * step + step / 2;
      return x.toFixed(1) + ',' + yFor(v).toFixed(1);
    }).join(' ');

    var labelEvery = Math.max(1, Math.ceil(n / 7));
    var labels = days.map(function(d, i){
      if(i % labelEvery !== 0 && i !== n - 1) return '';
      var x = padL + i * step + step / 2;
      return '<text x="' + x.toFixed(1) + '" y="' + (H - 7) + '" font-size="9.5" style="fill:var(--text-muted)" text-anchor="middle">' + fmtDateShort(d.date) + '</text>';
    }).join('');

    return '<svg viewBox="0 0 ' + W + ' ' + H + '" width="100%" height="230" preserveAspectRatio="xMidYMid meet" role="img" aria-label="Заказы и прибыль по дням">' +
        '<line x1="' + padL + '" y1="' + zeroY.toFixed(1) + '" x2="' + (W - padR) + '" y2="' + zeroY.toFixed(1) + '" style="stroke:var(--border);stroke-width:1"/>' +
        bars +
        '<polyline points="' + linePts + '" fill="none" style="stroke:var(--good);stroke-width:2.2" stroke-linecap="round" stroke-linejoin="round"/>' +
        labels +
      '</svg>' +
      '<div class="dash-legend">' +
        '<span><span class="dot" style="background:var(--accent)"></span>Заказы, ₽</span>' +
        '<span><span class="dot" style="background:var(--good);border-radius:50%"></span>Прибыль (факт), ₽</span>' +
      '</div>';
  }

  var S = { host: null, bound: false, calls: [], q: '', loaded: false, openId: 0, call: null, owner: false, timer: 0, seq: 0 };
  var MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
  var MON_G = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
  var WD = ['вс', 'пн', 'вт', 'ср', 'чт', 'пт', 'сб'];

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  /* markdown внутри строки: **жирный**, `код`, [текст](ссылка) → текст */
  function md(s) {
    return esc(String(s == null ? '' : s).replace(/\[([^\]]+)\]\([^)]*\)/g, '$1'))
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>').replace(/`([^`]+)`/g, '<code>$1</code>');
  }
  function parts(d) { var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(d || ''); return m ? { y: +m[1], m: +m[2], d: +m[3], wd: new Date(+m[1], +m[2] - 1, +m[3]).getDay() } : null; }
  function shortDate(d) { var p = parts(d); return p ? WD[p.wd] + ', ' + (p.d < 10 ? '0' : '') + p.d + '.' + (p.m < 10 ? '0' : '') + p.m : d; }
  function longDate(d) { var p = parts(d); return p ? WD[p.wd] + ', ' + p.d + ' ' + MON_G[p.m - 1] + ' ' + p.y : d; }
  function dur(min) { if (!min) return ''; var h = Math.floor(min / 60), m = min % 60; return (h ? h + ' ч' : '') + (h && m ? ' ' : '') + (m ? m + ' мин' : ''); }
  function renderAll() {
    S.host.innerHTML =
      '<div class="cl' + (S.openId ? ' cl-has-open' : '') + '">' +
        '<aside class="cl-side">' +
          '<input class="cl-in" id="cl-q" type="search" placeholder="Найти тему встречи" value="' + esc(S.q) + '">' +
          '<div class="cl-list" id="cl-list"></div>' +
        '</aside>' +
        '<section class="cl-main" id="cl-main"><div class="cl-empty">Выберите созвон слева</div></section>' +
      '</div>';
    renderList();
    if (S.call) renderCall();
  }
  function renderList() {
    var box = document.getElementById('cl-list');
    if (!box) return;
    if (!S.calls.length) { box.innerHTML = '<div class="cl-none">' + (S.q ? 'Ничего не нашлось' : 'Созвонов пока нет') + '</div>'; return; }
    var html = '', month = '';
    S.calls.forEach(function (c) {
      var p = parts(c.date), mk = p ? MONTHS[p.m - 1] + ' ' + p.y : '';
      if (mk !== month) { month = mk; html += '<div class="cl-month">' + esc(mk) + '</div>'; }
      var who = c.kind === 'standup' ? 'Планёрка' : (c.participants.length ? c.participants.join(', ') : 'Созвон');
      html += '<button type="button" class="cl-item' + (c.id === S.openId ? ' cl-on' : '') + '" data-id="' + c.id + '">' +
        '<span class="cl-item-h">' + esc(shortDate(c.date)) + (c.time ? ' · ' + esc(c.time) : '') + ' · ' + esc(who) + '</span>' +
        '<span class="cl-item-t">' + esc(c.title) + '</span>' +
        '<span class="cl-item-s">' + [c.workMin || c.durationMin ? dur(c.workMin || c.durationMin) : '', c.taskCount ? c.taskCount + ' задача' : ''].filter(Boolean).join(' · ') + '</span>' +
      '</button>';
    });
    box.innerHTML = html;
  }
  function list(arr, cls) { return '<ul class="cl-ul' + (cls ? ' ' + cls : '') + '">' + arr.map(function (x) { return '<li>' + md(x) + '</li>'; }).join('') + '</ul>'; }
  function block(title, inner, extra) { return '<div class="cl-card"><h3 class="cl-h3">' + esc(title) + (extra ? ' <span class="cl-hint">' + extra + '</span>' : '') + '</h3>' + inner + '</div>'; }
  function stCls(s) { return s === 'done' ? 'cl-st-done' : s === 'work' || s === 'accepted' ? 'cl-st-work' : 'cl-st-new'; }
  function renderCall() {
    var c = S.call, main = document.getElementById('cl-main');
    if (!c || !main) return;
    var p = c.parsed || {};
    var meta = [esc(longDate(c.date) + (c.time ? ', ' + c.time : '')), esc(c.kindLabel)];   // уже экранировано: ниже добавляется ссылка
    if (c.durationMin) meta.push(esc(dur(c.durationMin) + (c.workMin && c.workMin !== c.durationMin ? ' (по делу ' + dur(c.workMin) + ')' : '')));
    if (c.mainTask) meta.push('<a href="#task/' + c.mainTask.id + '" class="cl-task-link" data-task="' + c.mainTask.id + '">задача №' + c.mainTask.id + '</a>');
    var html = '<div class="cl-head">' +
      '<button type="button" class="cl-back" id="cl-back">‹ Все созвоны</button>' +
      '<div class="cl-head-row"><div class="cl-head-main">' +
        '<h2 class="cl-h">' + esc(c.title) + '</h2>' +
        '<div class="cl-meta">' + meta.join(' · ') + '</div>' +
        (c.participants.length ? '<div class="cl-people">' + c.participants.map(function (x) { return '<span class="cl-pill">' + esc(x) + '</span>'; }).join('') + '</div>' : '') +
      '</div><div class="cl-actions">' +


        '' +
      '</div></div></div>';
    if (p.short && p.short.length) html += block('Коротко', list(p.short));
    if (p.decisions && p.decisions.length) html += block('Решения', list(p.decisions, 'cl-dec'));
    if (c.tasks && c.tasks.length) {
      html += block('Задачи', '<div class="cl-tasks">' + c.tasks.map(function (t) {
        return '<a href="#task/' + t.id + '" class="cl-task" data-task="' + t.id + '">' +
          '<span class="cl-task-n">№' + t.id + '</span>' +
          '<span class="cl-task-t">' + esc(t.assigneeName ? t.assigneeName + ' · ' : '') + esc(t.title) + (t.deadline ? ' <span class="cl-hint">до ' + esc(t.deadline.slice(8, 10) + '.' + t.deadline.slice(5, 7)) + '</span>' : '') + '</span>' +
          '<span class="cl-st ' + stCls(t.status) + '">' + esc(t.statusLabel) + (t.archived ? ', архив' : '') + '</span></a>';
      }).join('') + '</div>', 'статус из «Задач», клик открывает задачу');
    } else if (p.tasks && p.tasks.length) {
      html += block('Задачи', '<div class="cl-tasks">' + p.tasks.map(function (t) {
        return '<div class="cl-task"><span class="cl-task-n">' + esc(t.who) + '</span><span class="cl-task-t">' + md(t.what) + '</span><span class="cl-hint">' + esc(t.due) + '</span></div>';
      }).join('') + '</div>');
    }
    if (p.topics && p.topics.length) {
      html += block('Темы', p.topics.map(function (t, i) {
        return '<details class="cl-topic"' + (i === 0 ? ' open' : '') + '><summary><span class="cl-time">' + esc(t.time) + '</span>' + md(t.title) + '</summary><p>' + md(t.text) + '</p></details>';
      }).join(''), 'по клику раскрываются');
    }
    if (p.questions && p.questions.length) html += block('Открытые вопросы', list(p.questions));
    (p.other || []).forEach(function (o) { if (o.items.length) html += block(o.title, list(o.items)); });
    if (p.intro && p.intro.length) html += '<div class="cl-note">' + p.intro.map(md).join('<br>') + '</div>';
    main.innerHTML = html;
  }

  var ICON = { green: '🟢', yellow: '🟡', red: '🔴', none: '⚪' };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function n0(n) { return n == null || isNaN(n) ? '—' : Math.round(n).toLocaleString('ru-RU'); }
  function n1(n) { return n == null || isNaN(n) ? '—' : (Math.round(n * 10) / 10).toLocaleString('ru-RU'); }
  function hhmm(iso) { if (!iso) return ''; return new Date(Date.parse(iso) + 3 * 3600000).toISOString().slice(11, 16); }
  function openStep(r) {
    for (var i = r.steps.length - 1; i >= 0; i--) if (r.steps[i].status === 'proposed' || r.steps[i].status === 'skipped') return r.steps[i];
    return null;
  }
  function doneSteps(r) { return r.steps.filter(function (s) { return s.status === 'sent' || s.status === 'applied' || s.status === 'done'; }); }
  function stepChip(s) {
    var t = (s.pct ? (s.pct > 0 ? '−' : '+') + n0(Math.abs(s.pct)) + '% → ' + n0(s.priceTo) + ' ₽' : '') + (s.ads ? (s.pct ? ' + ' : '') + '📣' : '');
    var st = s.status === 'sent' ? 'файл не загружен' : s.status === 'applied' ? 'с ' + hhmm(s.appliedAt) : s.status === 'done' ? hhmm(s.appliedAt) : '';
    var v = s.verdict ? ' · ' + s.verdict : '';
    return '<span class="pls-chip pls-chip-' + s.status + '" title="' + esc(st + v) + '">' + esc(t) + (st ? ' <small>' + esc(st) + '</small>' : '') + '</span>';
  }
  function periodCell(r) {
    var f = r.period || {};
    function one(x, name) {
      if (!x) return '';
      var cls = x.ratio == null ? '' : x.ratio >= 1.2 ? ' pls-up' : x.ratio < 0.8 ? ' pls-dn' : '';
      return '<div class="pls-pr' + cls + '"><span>' + name + '</span> ' + n0(x.fact) + (x.exp != null ? ' <small>/ обычно ' + n1(x.exp) + '</small>' : '') + '</div>';
    }
    return one(f.opens, 'переходы') + one(f.carts, 'корзины') + one(f.orders, 'заказы');
  }
  function today(d) {
    var T = d.totals;
    var h = '<div class="pls-kpis">'
      + kpi('План дня', n0(T.plan), T.articles + ' артикулов с планом · сценарий «возврат ' + (d.lag || 14) + ' дн»' + (T.noStock ? ' · без остатка вне плана: ' + T.noStock : ''))
      + kpi('Заказов сейчас', n0(T.orders), d.at ? 'срез ' + hhmm(d.at) + ' · прошло ~' + n0(d.share) + '% дня' : 'срезов сегодня ещё нет')
      + kpi('Прогноз на конец дня', n0(T.forecast) + (T.pct != null ? ' <small>' + n0(T.pct) + '%</small>' : ''), '<span class="pls-bar"><i style="width:' + Math.min(100, T.pct || 0) + '%"></i></span>')
      + kpi('Статусы', '🟢 ' + T.green + ' · 🟡 ' + T.yellow + ' · 🔴 ' + T.red, '≥95% · 90–95% · меньше 90% · следующая точка ' + String(d.nextSlot).padStart(2, '0') + ':00')
      + '</div>';
    var chosen = 0, chosenAds = 0, sent = 0;
    d.rows.forEach(function (r) {
      var s = openStep(r); if (s && s.status === 'proposed') { if (s.pct) chosen++; else if (s.ads) chosenAds++; }
      r.steps.forEach(function (x) { if (x.status === 'sent') sent++; });
    });
    h += '<div class="pls-bar2"><label class="pls-chk"><input type="checkbox" data-act="onlybad"' + (S.onlyBad ? ' checked' : '') + '> только отстающие (🟡 и 🔴)</label>'
      + '<span class="pls-grow"></span>'

      + '</div>';
    var rows = d.rows.filter(function (r) { return !S.onlyBad || r.status === 'red' || r.status === 'yellow' || r.steps.length; });
    if (!rows.length) return h + '<div class="pls-empty">' + (d.at ? 'Все артикулы с планом идут на 95% и выше 🎉' : 'Срезов за сегодня ещё нет — первый будет в начале часа, или нажмите «Снять срез сейчас».') + '</div>';
    h += '<div class="pls-scroll"><table class="pls-t"><thead><tr><th>Артикул</th><th>План</th><th>Сейчас</th><th>Прогноз</th><th>Решение</th><th>За ~3 часа</th><th>Цена</th><th>Шаги сегодня</th></tr></thead><tbody>';
    rows.forEach(function (r) {
      var steps = doneSteps(r).map(stepChip).join(' ');
      h += '<tr class="pls-r-' + r.status + '"><td><div class="pls-art">' + (r.photo ? '<img src="' + esc(r.photo) + '" alt="" loading="lazy">' : '<span class="pls-ph"></span>') + '<div><b>' + esc(r.ourArticle || r.wbArticle) + '</b><small>' + esc(r.cat) + ' · остаток ' + n0(r.stock) + '</small></div></div></td>'
        + '<td class="num">' + n0(r.plan) + '</td><td class="num">' + n0(r.orders) + '</td>'
        + '<td class="num"><b>' + n1(r.forecast) + '</b><div class="pls-pct">' + ICON[r.status] + ' ' + (r.pct != null ? n0(r.pct) + '%' : '') + '</div></td>'
        + '<td class="pls-dec">' + choiceCell(r) + '</td>'
        + '<td>' + periodCell(r) + '</td>'
        + '<td class="num">' + n0(r.price) + (r.priceMorning && r.priceMorning !== r.price ? '<div class="pls-muted">утром ' + n0(r.priceMorning) + (r.cutToday ? ' (−' + n0(r.cutToday) + '%)' : '') + '</div>' : '') + (r.adSpend ? '<div class="pls-muted">реклама ' + n0(r.adSpend) + ' ₽</div>' : '') + '</td>'
        + '<td>' + (steps || '<span class="pls-muted">—</span>') + '</td></tr>';
    });
    return h + '</tbody></table></div>';
  }
  function kpi(l, v, s) { return '<div class="pls-kpi"><div class="l">' + l + '</div><div class="v">' + v + '</div><div class="s">' + s + '</div></div>'; }
