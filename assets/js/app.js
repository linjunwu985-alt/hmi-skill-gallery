/* ============================================================
   LINJUN · HMI 技能图鉴 — 十门手艺，一屏一门
   纯静态交互：渲染 10 屏、导航/进度、主题、项目弹层、大图灯箱
   ============================================================ */
(function () {
  'use strict';

  var DATA = window.HMI_ATLAS;
  if (!DATA) return;

  var SKILLS = DATA.skills;
  var SITE = DATA.site;
  var SOURCE = DATA.source;
  var TOTAL = SKILLS.length;
  var TOTAL_LABEL = String(TOTAL).padStart(2, '0');

  var $ = function (sel, root) { return (root || document).querySelector(sel); };
  var $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  var esc = function (value) { return String(value == null ? '' : value).replace(/[&<>"']/g, function (ch) { return ESC[ch]; }); };

  var reduceMotion = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : { matches: false };

  var REL_LABEL = {
    inhouse: '车企经历',
    partner: '合作项目',
    project: '项目署名',
    supplier: '供应商专题',
    concept: '个人概念',
  };

  /* ---------- Inline icons ---------- */
  function icon(name, cls) {
    var c = 'icon' + (cls ? ' ' + cls : '');
    if (name === 'arrow') return '<svg class="' + c + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
    if (name === 'ext') return '<svg class="' + c + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>';
    if (name === 'down') return '<svg class="' + c + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14M6 13l6 6 6-6"/></svg>';
    if (name === 'zoom') return '<svg class="' + c + '" viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5M11 8.5v5M8.5 11h5"/></svg>';
    if (name === 'list') return '<svg class="' + c + '" viewBox="0 0 24 24" aria-hidden="true"><path d="M8 7h12M8 12h12M8 17h12M4 7h.01M4 12h.01M4 17h.01"/></svg>';
    return '';
  }

  /* ---------- Render panels ---------- */
  function panelHtml(skill, i) {
    var flip = i % 2 === 1;
    var points = skill.points.map(function (p, j) {
      return '<li><b>' + String(j + 1).padStart(2, '0') + '</b><div class="skill__point-body"><strong>' + esc(p.k) + '</strong><span>' + esc(p.t) + '</span></div></li>';
    }).join('');
    var picks = skill.curated.map(function (c) {
      return '<a class="pick" href="' + esc(c.url) + '" target="_blank" rel="noopener">' +
        '<span class="pick__title"><span>' + esc(c.title) + '</span>' + icon('ext') + '</span>' +
        '<span class="pick__meta">' + esc(c.name) + ' · ' + esc(c.brand) + '</span></a>';
    }).join('');

    return '' +
      '<section class="skill' + (flip ? ' skill--alt skill--flip' : '') + '" id="' + esc(skill.slug) + '" data-index="' + i + '" aria-labelledby="skill-' + esc(skill.slug) + '-title">' +
        '<div class="wrap skill__inner">' +
          '<div class="skill__copy">' +
            '<div class="skill__top"><span class="skill__num">' + esc(skill.num) + '</span><i class="skill__line" aria-hidden="true"></i><span class="skill__field">' + esc(skill.field) + '</span></div>' +
            '<h2 class="skill__title" id="skill-' + esc(skill.slug) + '-title">' + esc(skill.title) + '</h2>' +
            '<p class="skill__en">' + esc(skill.en) + '</p>' +
            '<p class="skill__tagline">' + esc(skill.tagline) + '</p>' +
            '<p class="skill__desc">' + esc(skill.desc) + '</p>' +
            '<ol class="skill__points">' + points + '</ol>' +
            '<div class="skill__stats">' +
              '<div><b>' + skill.stats.projects + '</b><span>相关项目</span></div>' +
              '<div><b>' + skill.stats.designers + '</b><span>位设计师</span></div>' +
              '<div><b>' + skill.stats.brands + '</b><span>个品牌</span></div>' +
            '</div>' +
            '<div class="skill__actions">' +
              '<button class="btn btn--primary" type="button" data-open-skill="' + esc(skill.slug) + '"><span>全部 ' + skill.stats.projects + ' 个相关项目</span>' + icon('arrow') + '</button>' +
              '<a class="btn btn--ghost" href="' + esc(SITE.sourceUrl) + '" target="_blank" rel="noopener"><span>在 HMI Folio 查看</span>' + icon('ext') + '</a>' +
            '</div>' +
          '</div>' +
          '<div class="skill__media">' +
            '<figure class="plate">' +
              '<div class="plate__bar"><span class="plate__dots" aria-hidden="true"><i></i><i></i><i></i></span><span class="plate__url">assets/art/' + esc(skill.art.file) + '</span><span class="plate__live"><i></i>Original Plate</span></div>' +
              '<button class="plate__art" type="button" data-open-art="' + i + '" aria-label="放大查看：' + esc(skill.title) + ' 原创主视觉">' +
                '<img src="assets/art/' + esc(skill.art.file) + '" alt="' + esc(skill.art.alt) + '" width="1200" height="800" loading="lazy" decoding="async">' +
                '<span class="plate__overlay"><span class="plate__pill">点击放大 ' + icon('zoom') + '</span></span>' +
              '</button>' +
            '</figure>' +
            '<figcaption class="skill__caption"><span>PLATE ' + esc(skill.num) + ' · ' + esc(skill.art.caption) + '</span><span>原创绘制 · 1200 × 800</span></figcaption>' +
            '<div class="picks">' +
              '<div class="picks__head"><span>本门精选 · Curated</span><span>点开直达原作者页面</span></div>' +
              '<div class="picks__grid">' + picks + '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</section>';
  }

  function renderPanels() {
    var host = $('#panels');
    if (!host) return;
    host.innerHTML = SKILLS.map(panelHtml).join('');
  }

  /* ---------- Render skill map ---------- */
  function renderIndex() {
    var list = $('#indexList');
    if (!list) return;
    list.innerHTML = SKILLS.map(function (s) {
      return '<li class="index__row">' +
        '<button class="index__main" type="button" data-jump="' + esc(s.slug) + '">' +
          '<span class="index__num">' + esc(s.num) + '</span>' +
          '<span class="index__names"><strong>' + esc(s.title) + '</strong><em>' + esc(s.en) + '</em></span>' +
          '<span class="index__field">' + esc(s.field) + '</span>' +
          '<span class="index__count"><b>' + s.stats.projects + '</b> 个项目</span>' +
          '<span class="index__go" aria-hidden="true">' + icon('down') + '</span>' +
        '</button>' +
        '<button class="index__ext" type="button" data-open-skill="' + esc(s.slug) + '" aria-label="查看 ' + esc(s.title) + ' 的全部相关项目" title="查看全部相关项目">' + icon('list') + '</button>' +
      '</li>';
    }).join('');
  }

  /* ---------- Render ruler ---------- */
  function renderRuler() {
    var ruler = $('#ruler');
    if (!ruler) return;
    var items = [{ target: 'top', label: '封面' }];
    SKILLS.forEach(function (s) { items.push({ target: s.slug, label: s.num + ' ' + s.title }); });
    items.push({ target: 'index', label: '技能地图' });
    ruler.innerHTML = items.map(function (item) {
      return '<button class="ruler__tick" type="button" data-target="' + esc(item.target) + '" aria-label="跳到' + esc(item.label) + '"><i></i></button>';
    }).join('');
  }

  /* ---------- Images fade in ---------- */
  function initImages() {
    $$('.plate__art img').forEach(function (img) {
      var done = function () { img.classList.add('is-loaded'); };
      if (img.complete && img.naturalWidth > 0) { done(); return; }
      img.addEventListener('load', done, { once: true });
      img.addEventListener('error', done, { once: true });
    });
  }

  /* ---------- Theme ---------- */
  function initTheme() {
    var btn = $('#themeToggle');
    var root = document.documentElement;
    var meta = document.querySelector('meta[name="theme-color"]');
    if (!btn) return;
    var sync = function () {
      var dark = root.dataset.theme !== 'light';
      btn.setAttribute('aria-label', dark ? '切换浅色主题' : '切换深色主题');
      btn.setAttribute('title', dark ? '切换浅色主题' : '切换深色主题');
      if (meta) meta.setAttribute('content', dark ? '#090a0e' : '#fafaf9');
    };
    sync();
    btn.addEventListener('click', function () {
      root.dataset.theme = root.dataset.theme === 'light' ? 'dark' : 'light';
      try { localStorage.setItem('hmi-skill-gallery-theme', root.dataset.theme); } catch (e) {}
      sync();
    });
  }

  /* ---------- Scroll lock ---------- */
  var lockCount = 0;
  function lockScroll() {
    lockCount += 1;
    document.documentElement.classList.add('is-locked');
    document.body.classList.add('is-locked');
  }
  function unlockScroll() {
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) {
      document.documentElement.classList.remove('is-locked');
      document.body.classList.remove('is-locked');
    }
  }

  /* ---------- Scroll & active state ---------- */
  var panels = [];
  var rulerTicks = [];
  var activeKey = null;
  var scrollTicking = false;

  function docTop(el) {
    return el.getBoundingClientRect().top + window.scrollY;
  }

  function isOverlayOpen() {
    var dialog = $('#projectDialog');
    var lightbox = $('#lightbox');
    return !!((dialog && dialog.open) || (lightbox && !lightbox.hidden));
  }

  function currentNavKey(key) {
    if (key === 'index') return 'index';
    if (key === 'tour' || typeof key === 'number') return 'tour';
    return 'top';
  }

  function activeNavItem() {
    return $('.nav__item.is-active') || $('.nav__item');
  }

  function movePill(item) {
    var pill = $('#navPill');
    if (!pill) return;
    if (!item || item.offsetParent === null) { pill.classList.remove('is-ready'); return; }
    pill.style.width = item.offsetWidth + 'px';
    pill.style.transform = 'translate3d(' + item.offsetLeft + 'px, 0, 0)';
    pill.classList.add('is-ready');
  }

  function preloadAround(index) {
    if (typeof index !== 'number') return;
    var next = SKILLS[index + 1];
    if (!next) return;
    var img = new Image();
    img.decoding = 'async';
    img.src = 'assets/art/' + next.art.file;
  }

  function updateUrl(key) {
    if (isOverlayOpen() || !window.history || !history.replaceState) return;
    var hash = '';
    if (typeof key === 'number') hash = '#' + SKILLS[key].slug;
    else if (key === 'tour') hash = '#tour';
    else if (key === 'index') hash = '#index';
    if (hash) {
      if (location.hash !== hash) history.replaceState(null, '', hash);
    } else if (location.hash && location.hash !== '#top') {
      history.replaceState(null, '', location.pathname + location.search);
    }
  }

  function setActive(key, force, syncUrl) {
    var changed = activeKey !== key;
    if (!changed && !force) return;
    activeKey = key;

    var panelIndex = typeof key === 'number' ? key : -1;
    var navKey = currentNavKey(key);

    $$('.nav__item[data-nav]').forEach(function (item) {
      var on = item.dataset.nav === navKey;
      item.classList.toggle('is-active', on);
      if (on) item.setAttribute('aria-current', 'location');
      else item.removeAttribute('aria-current');
    });
    movePill(activeNavItem());

    var progress = $('#navProgress b');
    if (progress) {
      progress.textContent = panelIndex >= 0 ? SKILLS[panelIndex].num : (key === 'index' ? TOTAL_LABEL : '00');
    }

    var rulerIndex = key === 'top' ? 0 : panelIndex >= 0 ? panelIndex + 1 : key === 'index' ? TOTAL + 1 : -1;
    rulerTicks.forEach(function (tick, i) {
      var on = i === rulerIndex;
      tick.classList.toggle('is-active', on);
      if (on) tick.setAttribute('aria-current', 'true');
      else tick.removeAttribute('aria-current');
    });

    if (syncUrl !== false) updateUrl(key);
    if (panelIndex >= 0) preloadAround(panelIndex);
  }

  function updateActive(force, syncUrl) {
    if (!panels.length) return;
    var probe = window.scrollY + window.innerHeight * 0.45;
    var hero = $('#top');
    var index = $('#index');
    if (!hero || !index) return;
    var heroBottom = docTop(hero) + hero.offsetHeight;
    var firstTop = docTop(panels[0]);
    var indexTop = docTop(index);
    var scrollY = window.scrollY || window.pageYOffset || 0;
    var key = 'top';

    if (probe >= indexTop) {
      key = 'index';
    } else if (scrollY >= firstTop - window.innerHeight * 0.18) {
      key = 0;
      for (var i = 0; i < panels.length; i++) {
        if (probe >= docTop(panels[i])) key = i;
        else break;
      }
    } else if (probe >= heroBottom - 24) {
      key = 'tour';
    }
    setActive(key, force, syncUrl);
  }

  function onScroll() {
    var nav = $('#nav');
    var top = $('#toTop');
    var y = window.scrollY || window.pageYOffset || 0;
    if (nav) nav.classList.toggle('is-scrolled', y > 14);
    if (top) top.classList.toggle('is-visible', y > window.innerHeight * 0.85 && !isOverlayOpen());
    if (!scrollTicking) {
      scrollTicking = true;
      window.requestAnimationFrame(function () {
        scrollTicking = false;
        updateActive(false);
      });
    }
  }

  function scrollToTarget(target) {
    if (!target) return;
    var behavior = reduceMotion.matches ? 'auto' : 'smooth';
    if (target === '#top') {
      window.scrollTo({ top: 0, left: 0, behavior: behavior });
      if (history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      return;
    }
    var el = document.getElementById(target.slice(1));
    if (!el) return;
    el.scrollIntoView({ behavior: behavior, block: 'start' });
    if (history.replaceState) history.replaceState(null, '', target);
  }

  function jumpInstant(el) {
    var offset = 0;
    if (el) {
      var margin = parseFloat(window.getComputedStyle(el).scrollMarginTop);
      if (!isNaN(margin)) offset = margin;
    }
    var top = el ? docTop(el) - offset : 0;
    var root = document.documentElement;
    var prev = root.style.scrollBehavior;
    root.style.scrollBehavior = 'auto';
    window.scrollTo(0, Math.max(0, top));
    root.style.scrollBehavior = prev;
  }

  function initFromHash() {
    if (!location.hash || location.hash.length < 2) return false;
    var id = location.hash.slice(1);
    try { id = decodeURIComponent(id); } catch (e) {}
    if (id === 'top') { jumpInstant(null); return true; }
    var el = document.getElementById(id);
    if (!el) return false;
    jumpInstant(el);
    return true;
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = $$('.reveal');
    if (!els.length) return;
    if (reduceMotion.matches || !('IntersectionObserver' in window)) {
      els.forEach(function (el) { el.classList.add('is-in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach(function (el) { io.observe(el); });
  }

  /* ---------- Related projects dialog ---------- */
  var dialog = null;
  var dialogEls = {};
  var currentSkill = null;
  var orderedCache = {};

  function orderedProjects(skill) {
    if (orderedCache[skill.slug]) return orderedCache[skill.slug];
    var curatedUrls = {};
    var picks = skill.curated.map(function (p) { curatedUrls[p.url] = true; return { p: p, curated: true }; });
    var rest = [];
    skill.projects.forEach(function (p) {
      if (!curatedUrls[p.url]) rest.push({ p: p, curated: false });
    });
    orderedCache[skill.slug] = { picks: picks, rest: rest };
    return orderedCache[skill.slug];
  }

  function projectMatches(p, q) {
    if (!q) return true;
    var hay = (p.title + ' ' + p.name + ' ' + p.brand + ' ' + p.note + ' ' + (p.tags || []).join(' ')).toLowerCase();
    return hay.indexOf(q) !== -1;
  }

  function projHtml(item) {
    var p = item.p;
    return '<li class="proj">' +
      '<div class="proj__top">' +
        '<a class="proj__title" href="' + esc(p.url) + '" target="_blank" rel="noopener">' + esc(p.title) + icon('ext') + '</a>' +
        (item.curated ? '<span class="proj__badge">编辑精选</span>' : '') +
      '</div>' +
      (p.note ? '<p class="proj__note">' + esc(p.note) + '</p>' : '') +
      '<div class="proj__meta">' +
        '<span class="proj__name">' + esc(p.name) + '</span><i></i>' +
        '<span>' + esc(p.brand) + '</span><i></i>' +
        '<span class="proj__rel">' + esc(REL_LABEL[p.relation] || '项目') + '</span>' +
      '</div>' +
    '</li>';
  }

  function renderProjectList(query) {
    if (!currentSkill) return;
    var q = String(query || '').trim().toLowerCase();
    var groups = orderedProjects(currentSkill);
    var html = '';
    var visible = 0;
    var total = currentSkill.projects.length;

    if (!q) {
      html += '<div class="sheet__group">编辑精选 · Editors’ Picks</div><ol class="sheet__list">' +
        groups.picks.map(function (it) { visible++; return projHtml(it); }).join('') + '</ol>';
      html += '<div class="sheet__group">全部相关项目 · 按公开关系排序</div><ol class="sheet__list">' +
        groups.rest.map(function (it) { visible++; return projHtml(it); }).join('') + '</ol>';
    } else {
      var all = groups.picks.concat(groups.rest).filter(function (it) { return projectMatches(it.p, q); });
      visible = all.length;
      if (all.length) {
        html = '<div class="sheet__group">筛选结果 · Results</div><ol class="sheet__list">' + all.map(projHtml).join('') + '</ol>';
      } else {
        html = '<p class="sheet__empty">没有匹配「' + esc(query.trim()) + '」的项目。<br>换个设计师、品牌或项目名试试。</p>';
      }
    }
    dialogEls.body.innerHTML = html;
    dialogEls.count.textContent = visible + ' / ' + total + ' 条';
    dialogEls.body.scrollTop = 0;
  }

  function openSkillDialog(slug) {
    var skill = null;
    for (var i = 0; i < SKILLS.length; i++) {
      if (SKILLS[i].slug === slug) { skill = SKILLS[i]; break; }
    }
    if (!skill || !dialog) return;
    currentSkill = skill;
    dialogEls.kicker.textContent = 'Plate ' + skill.num + ' · ' + skill.en;
    dialogEls.title.textContent = skill.title + ' · 相关项目';
    dialogEls.meta.textContent = '共 ' + skill.stats.projects + ' 个公开项目链接 · ' + skill.stats.designers + ' 位设计师 · ' + skill.stats.brands + ' 个品牌。数据来自 HMI Folio ' + SOURCE.snapshot + ' 快照。';
    dialogEls.search.value = '';
    renderProjectList('');
    dialogEls.foot.innerHTML = '<span>作品与说明版权归原作者所有 · 点击标题直达原站</span>' +
      '<a href="' + esc(SITE.sourceUrl) + '" target="_blank" rel="noopener">在 HMI Folio 查看全部 ' + icon('ext') + '</a>';
    lockScroll();
    if (typeof dialog.showModal === 'function') dialog.showModal();
    else dialog.setAttribute('open', '');
    window.setTimeout(function () { dialogEls.search.focus(); }, 80);
  }

  function closeSkillDialog() {
    if (!dialog) return;
    if (typeof dialog.close === 'function') {
      if (dialog.open) dialog.close();
    } else {
      dialog.removeAttribute('open');
      dialog.dispatchEvent(new Event('close'));
    }
  }

  function initDialog() {
    dialog = $('#projectDialog');
    if (!dialog) return;
    dialogEls = {
      kicker: $('#sheetKicker'),
      title: $('#sheetTitle'),
      meta: $('#sheetMeta'),
      body: $('#sheetBody'),
      foot: $('#sheetFoot'),
      search: $('#sheetSearch'),
      count: $('#sheetCount'),
    };

    $('#sheetClose').addEventListener('click', closeSkillDialog);
    dialog.addEventListener('close', function () {
      unlockScroll();
      currentSkill = null;
    });
    dialog.addEventListener('click', function (e) {
      if (e.target === dialog) closeSkillDialog();
    });
    dialogEls.search.addEventListener('input', function () {
      renderProjectList(dialogEls.search.value);
    });
    dialog.addEventListener('cancel', function (e) {
      // 让 Esc 由 close 事件统一处理
      e.preventDefault();
      closeSkillDialog();
    });
  }

  /* ---------- Artwork lightbox ---------- */
  var lb = { el: null, img: null, title: null, desc: null, count: null, index: 0, open: false, hideTimer: 0 };

  function setLightboxContent(index) {
    lb.index = (index + TOTAL) % TOTAL;
    var s = SKILLS[lb.index];
    lb.img.src = 'assets/art/' + s.art.file;
    lb.img.alt = s.art.alt;
    lb.title.textContent = 'Plate ' + s.num + ' · ' + s.title + ' ' + s.en;
    lb.desc.textContent = s.art.caption + ' · 原创绘制，非任何品牌实车界面';
    lb.count.textContent = s.num + ' / ' + TOTAL_LABEL;
  }

  function openLightbox(index) {
    if (!lb.el) return;
    window.clearTimeout(lb.hideTimer);
    setLightboxContent(index);
    lb.open = true;
    lb.el.hidden = false;
    lockScroll();
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () { lb.el.classList.add('is-open'); });
    });
    window.setTimeout(function () { $('#lightboxPrev').focus(); }, 120);
  }

  function closeLightbox() {
    if (!lb.el || !lb.open) return;
    lb.open = false;
    lb.el.classList.remove('is-open');
    unlockScroll();
    lb.hideTimer = window.setTimeout(function () {
      if (!lb.open) lb.el.hidden = true;
    }, 280);
  }

  function stepLightbox(delta) {
    setLightboxContent(lb.index + delta);
  }

  function initLightbox() {
    lb.el = $('#lightbox');
    if (!lb.el) return;
    lb.img = $('#lightboxImg');
    lb.title = $('#lightboxTitle');
    lb.desc = $('#lightboxDesc');
    lb.count = $('#lightboxCount');

    lb.el.addEventListener('click', function (e) {
      if (e.target.closest('[data-lightbox-close]')) closeLightbox();
    });
    $('#lightboxPrev').addEventListener('click', function () { stepLightbox(-1); });
    $('#lightboxNext').addEventListener('click', function () { stepLightbox(1); });

    // 触摸左右滑动切换
    var startX = null;
    lb.el.addEventListener('touchstart', function (e) { startX = e.touches[0].clientX; }, { passive: true });
    lb.el.addEventListener('touchend', function (e) {
      if (startX === null) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 48) stepLightbox(dx < 0 ? 1 : -1);
    }, { passive: true });
  }

  /* ---------- Keyboard shortcuts ---------- */
  function initKeys() {
    var lastScrollTime = 0;

    document.addEventListener('keydown', function (e) {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      var target = e.target;
      var typing = target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.isContentEditable);

      if (lb.open) {
        if (e.key === 'Escape') { e.preventDefault(); closeLightbox(); return; }
        if (e.key === 'ArrowLeft') { e.preventDefault(); stepLightbox(-1); return; }
        if (e.key === 'ArrowRight') { e.preventDefault(); stepLightbox(1); return; }
        return;
      }

      if (dialog && dialog.open) {
        // 搜索框会先吃掉 Esc（清空内容），这里统一接管关闭
        if (e.key === 'Escape') { e.preventDefault(); closeSkillDialog(); }
        return;
      }
      if (typing) return;

      var key = e.key.toLowerCase();
      if (key !== 'j' && key !== 'k') return;
      var now = Date.now();
      if (now - lastScrollTime < 420) return;
      lastScrollTime = now;

      var cur = typeof activeKey === 'number' ? activeKey : activeKey === 'index' ? TOTAL : -1;
      var next;
      if (key === 'j') next = cur < 0 ? 0 : Math.min(TOTAL - 1, cur + 1);
      else next = cur < 0 ? -1 : Math.max(0, cur - 1);
      if (next < 0) return;
      var el = document.getElementById(SKILLS[next].slug);
      if (!el) return;
      e.preventDefault();
      el.scrollIntoView({ behavior: reduceMotion.matches ? 'auto' : 'smooth', block: 'start' });
      if (history.replaceState) history.replaceState(null, '', '#' + SKILLS[next].slug);
    });
  }

  /* ---------- Events ---------- */
  function initEvents() {
    document.addEventListener('click', function (e) {
      var jump = e.target.closest('[data-jump]');
      if (jump) {
        scrollToTarget('#' + jump.dataset.jump);
        return;
      }
      var openSkill = e.target.closest('[data-open-skill]');
      if (openSkill) {
        openSkillDialog(openSkill.dataset.openSkill);
        return;
      }
      var openArt = e.target.closest('[data-open-art]');
      if (openArt) {
        openLightbox(Number(openArt.dataset.openArt) || 0);
        return;
      }
      var tick = e.target.closest('.ruler__tick');
      if (tick) {
        scrollToTarget('#' + tick.dataset.target);
        return;
      }
      var navLink = e.target.closest('a[href^="#"]');
      if (navLink) {
        var href = navLink.getAttribute('href');
        if (!href || href === '#') return;
        e.preventDefault();
        scrollToTarget(href);
        return;
      }
      var brand = e.target.closest('.brand');
      if (brand && brand.getAttribute('href') === '#top') {
        e.preventDefault();
        scrollToTarget('#top');
      }
    });

    var toTop = $('#toTop');
    if (toTop) {
      toTop.addEventListener('click', function () { scrollToTarget('#top'); });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', function () {
      movePill(activeNavItem());
      updateActive(false, false);
    }, { passive: true });

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(function () { movePill(activeNavItem()); }).catch(function () {});
    }
  }

  /* ---------- Init ---------- */
  function init() {
    renderPanels();
    renderIndex();
    renderRuler();
    panels = $$('.skill');
    rulerTicks = $$('.ruler__tick');
    dialog = $('#projectDialog');
    initTheme();
    initImages();
    initDialog();
    initLightbox();
    initReveal();
    initKeys();
    initEvents();

    var jumped = false;
    try { jumped = initFromHash(); } catch (e) {}
    onScroll();
    updateActive(true, false);
    if (!jumped) {
      window.setTimeout(function () { updateActive(true, false); }, 60);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
