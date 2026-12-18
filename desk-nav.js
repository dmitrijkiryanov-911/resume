
(function(){
  'use strict';

  var ICONS = {
    dashboard: '<rect x="3" y="3" width="7" height="9" rx="1"/><rect x="14" y="3" width="7" height="5" rx="1"/><rect x="14" y="12" width="7" height="9" rx="1"/><rect x="3" y="16" width="7" height="5" rx="1"/>',
    pulse: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
    tasks: '<path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>',
    sellout: '<path d="M22 7l-8.5 8.5-5-5L2 17"/><path d="M16 7h6v6"/>',
    sellout_pulse: '<path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z"/>',
    sellout_settings: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
    wbactions: '<path d="M19 5L5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
    pricechange: '<path d="M20.6 13.4l-7.2 7.2a2 2 0 0 1-2.8 0L2 12V2h10l8.6 8.6a2 2 0 0 1 0 2.8z"/><circle cx="7" cy="7" r="1.2"/>',
    cardscmp: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
    products: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M8 6h8M8 10h.01M12 10h.01M16 10h.01M8 14h.01M12 14h.01M16 14h.01M8 18h.01M12 18h.01M16 18h.01"/>',
    warehouse: '<path d="M3 9l9-6 9 6v12H3z"/><path d="M9 21v-8h6v8"/>',
    catalog: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    warehouse_moves: '<path d="M3 8h16M15 4l4 4-4 4M21 16H5M9 12l-4 4 4 4"/>',
    warehouse_supplies: '<path d="M1 3h13v13H1zM14 8h4l3 3v5h-7"/><circle cx="5.5" cy="18.5" r="2"/><circle cx="17.5" cy="18.5" r="2"/>',
    orders: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h5"/>',
    warehouse_import: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12"/>',
    warehouse_ff: '<rect x="8" y="2" width="8" height="4" rx="1"/><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2M9 14l2 2 4-4"/>',
    warehouse_alerts: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
    sizegrid: '<path d="M3 17L17 3l4 4L7 21z"/><path d="M7.5 12.5l2 2M10.5 9.5l2 2M13.5 6.5l2 2"/>',
    money: '<circle cx="12" cy="12" r="9"/><path d="M15 9.5c-.6-1-1.7-1.5-3-1.5-1.7 0-3 .9-3 2.2 0 3 6 1.6 6 4.6 0 1.3-1.3 2.2-3 2.2-1.3 0-2.4-.5-3-1.5M12 6v2M12 16v2"/>',
    promo: '<path d="M3 11v2a1 1 0 0 0 1 1h3l8 5V5L7 10H4a1 1 0 0 0-1 1zM19 8a5 5 0 0 1 0 8"/>',
    brain: '<path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.5 1 1.3 1 2.3h6c0-1 .4-1.8 1-2.3A7 7 0 0 0 12 2z"/>',
    ads: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
    autopilot: '<rect x="5" y="8" width="14" height="11" rx="2"/><path d="M12 8V4M9 13h.01M15 13h.01M9 17h6M3 13v2M21 13v2"/>',
    design: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="1.6"/><path d="M21 15l-5-5L5 21"/>',
    rich: '<rect x="3" y="3" width="18" height="8" rx="1.5"/><path d="M3 15h18M3 19h12"/>',
    abtest: '<path d="M9 3h6M10 3v6L4 19a2 2 0 0 0 1.8 3h12.4A2 2 0 0 0 20 19l-6-10V3M7.5 15h9"/>',
    replies: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.5 8.5 0 0 1-3.8-.9L3 21l1.9-5.2A8.4 8.4 0 1 1 21 11.5z"/>',
    kb: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20V3H6.5A2.5 2.5 0 0 0 4 5.5z"/><path d="M4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5"/>',
    reports: '<path d="M3 3v18h18"/><path d="M7 16v-5M12 16V7M17 16v-8"/>',
    pnl: '<path d="M21 12A9 9 0 1 1 12 3v9z"/><path d="M15 3.5A9 9 0 0 1 20.5 9H15z"/>',
    payout: '<rect x="3" y="4" width="18" height="18" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
    team: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
    calls: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    users: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
    roadmap: '<path d="M9 6h12M9 12h12M9 18h12M3 6l1 1 2-2M3 12l1 1 2-2M3 18l1 1 2-2"/>',
    seo_keys: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>',
    seo_audit: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3M8 11l2 2 4-4"/>'
  };
  ICONS.archive='<path d="M3 11a9 9 0 1 1 2 7M3 4v7h7M12 7v5l4 2"/>';
  var FALLBACK = '<circle cx="12" cy="12" r="4"/>';

  function icon(tab){
    var span = document.createElement('span');
    span.className = 'nav-ico';
    span.setAttribute('aria-hidden', 'true');
    span.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">' + (ICONS[tab] || FALLBACK) + '</svg>';
    return span;
  }

  var nav = document.getElementById('sidebar');
  if(!nav) return;

  function decorate(){
    nav.querySelectorAll('.tab-btn[data-tab]').forEach(function(btn){
      if(btn.querySelector('.nav-ico')) return;
      var title = (btn.textContent || '').replace(/\s+/g, ' ').trim().replace(/\s*\d+$/, '');
      var lbl = document.createElement('span');
      lbl.className = 'nav-lbl';
      while(btn.firstChild) lbl.appendChild(btn.firstChild);
      btn.appendChild(icon(btn.getAttribute('data-tab')));
      btn.appendChild(lbl);
      if(title) btn.setAttribute('title', title);
    });
  }

  function markFirst(){
    var first = null;
    nav.querySelectorAll('.sidebar-section').forEach(function(sec){
      var show = !sec.hidden && sec.querySelector('.tab-btn:not([hidden])');
      if(show && !first) first = sec;
      sec.classList.remove('nav-first');
    });
    if(first) first.classList.add('nav-first');
  }
  function refresh(){ decorate(); markFirst(); }
  refresh();

  if(window.MutationObserver) new MutationObserver(refresh).observe(nav, {childList: true, subtree: true, attributes: true, attributeFilter: ['hidden']});

  var hdr = document.getElementById('app-header');
  function measureHeader(){
    if(!hdr) return;
    document.documentElement.style.setProperty('--hdr-h', Math.round(hdr.getBoundingClientRect().height) + 'px');
  }
  measureHeader();
  if(window.ResizeObserver && hdr) new ResizeObserver(measureHeader).observe(hdr);
  else window.addEventListener('resize', measureHeader);

  var mq = window.matchMedia('(max-width:900px)');
  var scrim = document.getElementById('nav-scrim');
  var toggleBtn = document.getElementById('nav-toggle');
  function openDrawer(){
    if(scrim) scrim.hidden = false;
    document.body.classList.add('nav-open');
    if(toggleBtn) toggleBtn.setAttribute('aria-expanded', 'true');
  }
  function closeDrawer(now){
    document.body.classList.remove('nav-open');
    if(toggleBtn) toggleBtn.setAttribute('aria-expanded', 'false');
    setTimeout(function(){ if(scrim && !document.body.classList.contains('nav-open')) scrim.hidden = true; }, now === true ? 0 : 260);
  }
  if(scrim) scrim.addEventListener('click', function(){ closeDrawer(); });
  var dClose = document.getElementById('drawer-close');
  if(dClose) dClose.addEventListener('click', function(){ closeDrawer(); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape' && document.body.classList.contains('nav-open')) closeDrawer(); });

  var tx = null, ty = null;
  nav.addEventListener('touchstart', function(e){ tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, {passive: true});
  nav.addEventListener('touchend', function(e){
    if(tx === null) return;
    var dx = e.changedTouches[0].clientX - tx, dy = Math.abs(e.changedTouches[0].clientY - ty);
    tx = ty = null;
    if(mq.matches && dx < -60 && dy < 50) closeDrawer();
  }, {passive: true});

  var homes = null;
  function place(){
    var um = document.getElementById('user-menu'), up = document.getElementById('updated-label');
    var ct = document.querySelector('.controls-bar-top'), main = document.querySelector('.main-col');
    var du = document.getElementById('drawer-user'), dp = document.getElementById('drawer-upd');
    if(!um || !up || !ct || !main || !du || !dp) return;
    if(mq.matches){
      if(!homes){
        homes = [um, up, ct].map(function(node){ var ph = document.createComment('шапка'); node.parentNode.insertBefore(ph, node); return {node: node, ph: ph}; });
      }
      if(um.parentNode !== du) du.appendChild(um);
      if(up.parentNode !== dp) dp.appendChild(up);
      if(ct.parentNode !== main) main.insertBefore(ct, main.firstChild);
    } else {
      if(homes) homes.forEach(function(h){ if(h.node.parentNode !== h.ph.parentNode) h.ph.parentNode.insertBefore(h.node, h.ph); });
      closeDrawer(true);
    }
  }
  place();
  if(mq.addEventListener) mq.addEventListener('change', place); else mq.addListener(place);

  var rt = document.getElementById('range-toggle');
  if(rt) rt.addEventListener('click', function(){
    var bar = rt.closest('.controls-bar-top'); if(!bar) return;
    var open = bar.classList.toggle('range-open');
    rt.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  var pinned = true; // по умолчанию меню закреплено развёрнутым; свернуть до иконок можно кнопкой ☰ — выбор запоминается

  var hover = false, lock = false, tIn = null, tOut = null;
  var toggle = document.getElementById('nav-toggle');

  function apply(){
    var open = pinned || hover;
    nav.classList.toggle('expanded', open);
    nav.classList.toggle('pinned', pinned);
    document.body.classList.toggle('nav-pinned', pinned);
    if(toggle){
      toggle.setAttribute('aria-pressed', pinned ? 'true' : 'false');
      var t = pinned ? 'Свернуть меню до иконок' : 'Закрепить меню развёрнутым';
      toggle.setAttribute('title', t); toggle.setAttribute('aria-label', t);
    }
  }
  apply();

  if(toggle) toggle.addEventListener('click', function(){
    if(mq.matches){ if(document.body.classList.contains('nav-open')) closeDrawer(); else openDrawer(); return; }
    pinned = !pinned;

    if(!pinned) hover = false; // после «свернуть» меню не должно остаться раскрытым под курсором
    apply();
  });

  nav.addEventListener('mouseenter', function(){
    clearTimeout(tOut);
    if(pinned || lock) return;
    tIn = setTimeout(function(){ hover = true; apply(); }, 120);
  });
  nav.addEventListener('mouseleave', function(){
    clearTimeout(tIn); lock = false;
    tOut = setTimeout(function(){ hover = false; apply(); }, 180);
  });

  nav.addEventListener('click', function(ev){
    if(mq.matches){

      if(ev.target.closest && ev.target.closest('.tab-btn[data-tab], #user-name-label')) closeDrawer();
      return;
    }
    if(ev.target.closest && ev.target.closest('.tab-btn[data-tab]') && !pinned){ clearTimeout(tIn); hover = false; lock = true; apply(); }
  });

  nav.addEventListener('focusin', function(ev){ if(!lock && ev.target.matches && ev.target.matches(':focus-visible')){ hover = true; apply(); } });
  nav.addEventListener('focusout', function(ev){ if(!nav.contains(ev.relatedTarget)){ hover = false; apply(); } });

  var dense = false;

  var dBtn = document.getElementById('density-toggle');
  function applyDense(){
    document.body.classList.toggle('dense', dense);
    if(dBtn){
      dBtn.setAttribute('aria-pressed', dense ? 'true' : 'false');
      var t = dense ? 'Вернуть обычную плотность таблиц' : 'Уплотнить таблицы: больше данных на экране';
      dBtn.setAttribute('title', t); dBtn.setAttribute('aria-label', t);
    }
  }
  applyDense();
  if(dBtn) dBtn.addEventListener('click', function(){
    dense = !dense;

    applyDense();
  });
})();