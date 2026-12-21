/* LEIDU Winter Season Off 15% Popup + Main Banner + Ticker Sync v7 (2026-12-22 00:00 ~ 2027-02-01 00:00 KST) */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (/^tw\./i.test(location.hostname || '')) return;
  if (window.__LEIDU_SEASONOFF_202612_V7__) return;
  window.__LEIDU_SEASONOFF_202612_V7__ = true;

  var START_MS = Date.parse('2026-12-22T00:00:00+09:00');
  var END_MS = Date.parse('2027-02-01T00:00:00+09:00');
  var HIDE_KEY = 'leidu_hide_seasonoff_popup_202612';
  var PREVIEW = /[?&]preview_seasonoff_popup=1\b/.test(location.search);

  function getTodayKst() {
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    return d.toISOString().slice(0, 10);
  }
  function isActiveWindow() {
    if (PREVIEW) return true;
    var now = Date.now();
    return now >= START_MS && now < END_MS;
  }
  function isMainPage() {
    var p = (location.pathname || '/').replace(/\/+$/, '') || '/';
    return p === '/' || p === '/index.html' || p === '/main.html';
  }
  if (!isActiveWindow() || (!PREVIEW && !isMainPage())) return;

  function isLoggedIn() {
    if (document.documentElement.classList.contains('leidu-is-member')) return true;
    if (document.querySelector('.xans-layout-statelogon')) return true;
    try {
      var c = window.CAPP_ASYNC_METHODS || {};
      if (c.IS_LOGIN === true) return true;
    } catch (_) {}
    return false;
  }

  var K_SVG = '<svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor" style="display:inline-block;vertical-align:-1.5px"><path d="M12 3C6.48 3 2 6.58 2 11c0 2.83 1.84 5.31 4.62 6.73l-1.17 4.3c-.1.36.31.65.62.44l5.02-3.34c.3.03.6.05.91.05 5.52 0 10-3.58 10-8.18C22 6.58 17.52 3 12 3z"/></svg>';
  var N_SVG = '<svg viewBox="0 0 24 24" width="10" height="10" fill="currentColor" style="display:inline-block;vertical-align:-1px"><path d="M15.4 12.6L8.3 2.5H2.8v19h5.8V11.4l7.1 10.1h5.5v-19h-5.8v10.1z"/></svg>';
  var MK_KAKAO = '<span class="so26-mk so26-mk-k">' + K_SVG + '<span>카카오</span></span>';
  var MK_NAVER = '<span class="so26-mk so26-mk-n">' + N_SVG + '<span>네이버</span></span>';
  var MK_KPAY  = '<span class="so26-mk so26-mk-k">' + K_SVG + '<span class="so26-pay">pay</span></span>';
  var MK_NPAY  = '<span class="so26-mk so26-mk-n">' + N_SVG + '<span class="so26-pay">pay</span></span>';

  var CSS = [
    'html body #leidu-benefit-popup,html body #leidu-benefit-popup.is-open{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}',
    '.so26-mk{display:inline-flex!important;align-items:center!important;gap:4px!important;padding:3px 8px!important;border-radius:999px!important;font-size:11px!important;font-weight:800!important;line-height:1!important;vertical-align:middle!important;white-space:nowrap!important}',
    '.so26-mk-k{background:#FEE500!important;color:#191919!important}',
    '.so26-mk-n{background:#03C75A!important;color:#FFFFFF!important}',
    '.so26-mk .so26-pay{font-family:"Helvetica Neue",Arial,sans-serif!important;font-weight:900!important;letter-spacing:-.02em!important}',
    '.so26-mk-row{display:inline-flex!important;align-items:center!important;gap:5px!important;flex-wrap:wrap!important;vertical-align:middle!important}',
    /* Main Full-Width Banner with Hero 15% Spotlight */
    'html body #leidu-so26-banner{display:block!important;width:100%!important;background:radial-gradient(ellipse at 92% 0%,#3a3021 0%,transparent 52%),#12110f!important;border-top:1px solid rgba(199,177,138,.44)!important;border-bottom:1px solid rgba(199,177,138,.44)!important;color:#f5efdf!important;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif!important;box-sizing:border-box!important;position:relative!important;z-index:2!important;margin:0!important;padding:0!important}',
    'html body #leidu-so26-banner *{box-sizing:border-box!important;word-break:keep-all!important}',
    'html body #leidu-so26-banner .so26b-inner{max-width:1360px!important;margin:0 auto!important;padding:32px 36px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:28px!important}',
    'html body #leidu-so26-banner .so26b-hero{display:flex!important;align-items:center!important;gap:26px!important;flex:1 1 auto!important;min-width:0!important}',
    'html body #leidu-so26-banner .so26b-pct-box{flex:0 0 auto!important;padding:12px 22px!important;border:1px solid rgba(240,214,166,.55)!important;background:rgba(240,214,166,.08)!important;text-align:center!important}',
    'html body #leidu-so26-banner .so26b-pct-eyebrow{font-size:10px!important;letter-spacing:2.2px!important;color:#e8cfa2!important;font-weight:700!important;line-height:1.2!important}',
    'html body #leidu-so26-banner .so26b-pct-num{font-family:Futura,"Helvetica Neue",Arial,sans-serif!important;font-size:52px!important;line-height:1!important;font-weight:800!important;color:#f2d7a4!important;letter-spacing:-1.5px!important;margin-top:4px!important}',
    'html body #leidu-so26-banner .so26b-pct-off{font-size:13px!important;letter-spacing:3px!important;color:#faf5eb!important;margin-top:2px!important;font-weight:600!important}',
    'html body #leidu-so26-banner .so26b-left{flex:1 1 auto!important;min-width:0!important;text-align:left!important}',
    'html body #leidu-so26-banner .so26b-top{display:flex!important;align-items:center!important;gap:10px!important;flex-wrap:wrap!important;margin-bottom:8px!important}',
    'html body #leidu-so26-banner .so26b-badge{display:inline-block!important;padding:4px 10px!important;background:#e5d4b5!important;color:#161310!important;font-size:11px!important;font-weight:700!important;letter-spacing:.08em!important;line-height:1.3!important}',
    'html body #leidu-so26-banner .so26b-kicker{font-family:Georgia,serif!important;font-size:11px!important;letter-spacing:2px!important;color:#d2bb94!important;line-height:1.3!important}',
    'html body #leidu-so26-banner .so26b-title{margin:0!important;font-size:25px!important;line-height:1.3!important;font-weight:700!important;color:#faf5eb!important;letter-spacing:-.025em!important}',
    'html body #leidu-so26-banner .so26b-title em{font-style:normal!important;color:#f2d7a4!important}',
    'html body #leidu-so26-banner .so26b-meta{margin:8px 0 0!important;font-size:13px!important;line-height:1.55!important;color:#dfd6c7!important}',
    'html body #leidu-so26-banner .so26b-meta strong{color:#f8e4bc!important;font-weight:600!important}',
    'html body #leidu-so26-banner .so26b-right{flex:0 0 auto!important;display:flex!important;flex-direction:column!important;align-items:flex-end!important;gap:12px!important}',
    'html body #leidu-so26-banner .so26b-easypay{padding:10px 14px!important;border:1px solid rgba(229,212,181,.48)!important;background:rgba(229,212,181,.09)!important;font-size:12px!important;line-height:1.6!important;color:#f6ebd6!important;display:flex!important;align-items:center!important;gap:10px!important;flex-wrap:wrap!important}',
    'html body #leidu-so26-banner .so26b-easypay strong{color:#ffe4b5!important;font-weight:700!important}',
    'html body #leidu-so26-banner .so26b-cta{display:inline-flex!important;align-items:center!important;justify-content:center!important;padding:13px 26px!important;background:#e5d4b5!important;border:1px solid #d5be96!important;color:#161310!important;font-size:13.5px!important;font-weight:700!important;text-decoration:none!important;white-space:nowrap!important;letter-spacing:-.01em!important}',
    'html body #leidu-so26-banner .so26b-cta:hover{background:#efe1c7!important}',
    '@media(max-width:960px){html body #leidu-so26-banner .so26b-inner{flex-direction:column!important;align-items:stretch!important;padding:22px 18px!important;gap:14px!important}html body #leidu-so26-banner .so26b-hero{gap:16px!important}html body #leidu-so26-banner .so26b-pct-box{padding:10px 14px!important}html body #leidu-so26-banner .so26b-pct-num{font-size:38px!important}html body #leidu-so26-banner .so26b-title{font-size:19px!important}html body #leidu-so26-banner .so26b-meta{font-size:12px!important}html body #leidu-so26-banner .so26b-right{align-items:stretch!important}html body #leidu-so26-banner .so26b-cta{width:100%!important}}',
    /* Center Modal Popup with Hero 15% Spotlight */
    'html body #leidu-so26-overlay{position:fixed!important;inset:0!important;z-index:2147483000!important;background:rgba(10,9,8,.72)!important;backdrop-filter:blur(3px)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important;opacity:0;pointer-events:none;transition:opacity .22s ease;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif!important;box-sizing:border-box!important}',
    'html body #leidu-so26-overlay.is-open{opacity:1!important;pointer-events:auto!important}',
    'html body #leidu-so26-overlay *{box-sizing:border-box!important;word-break:keep-all!important}',
    'html body #leidu-so26-modal{position:relative!important;width:448px!important;max-width:calc(100vw - 24px)!important;max-height:calc(100dvh - 28px)!important;overflow-y:auto!important;background:radial-gradient(ellipse at 100% 0,#3e3322 0,transparent 56%),#12110f!important;color:#f5efdf!important;border:1px solid #8c7758!important;box-shadow:0 24px 64px rgba(0,0,0,.58)!important;padding:26px 26px 18px!important;text-align:left!important}',
    'html body #leidu-so26-close{position:absolute!important;top:12px!important;right:14px!important;width:34px!important;height:34px!important;border:0!important;background:transparent!important;color:#d9ccb6!important;font-size:24px!important;line-height:1!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important}',
    'html body #leidu-so26-close:hover{color:#ffffff!important}',
    'html body #leidu-so26-modal .so26-brand{font-family:Georgia,serif!important;font-size:19px!important;letter-spacing:8px!important;color:#f7f2e8!important;line-height:1.2!important}',
    'html body #leidu-so26-modal .so26-kicker{margin-top:6px!important;font-size:10px!important;letter-spacing:2.4px!important;color:#c7b18a!important;line-height:1.45!important}',
    'html body #leidu-so26-modal .so26-rule{height:1px!important;background:rgba(199,177,138,.38)!important;margin:14px 0!important}',
    'html body #leidu-so26-modal .so26-hero-row{display:flex!important;align-items:baseline!important;gap:10px!important;margin:4px 0 8px!important}',
    'html body #leidu-so26-modal .so26-hero-15{font-family:Futura,"Helvetica Neue",Arial,sans-serif!important;font-size:62px!important;line-height:.95!important;font-weight:800!important;color:#f2d7a4!important;letter-spacing:-2px!important}',
    'html body #leidu-so26-modal .so26-hero-off{font-family:Futura,"Helvetica Neue",Arial,sans-serif!important;font-size:24px!important;line-height:1!important;letter-spacing:3px!important;color:#faf5eb!important;font-weight:500!important}',
    'html body #leidu-so26-modal .so26-badge{display:inline-block!important;padding:4px 10px!important;background:#e5d4b5!important;color:#161310!important;font-size:11px!important;font-weight:800!important;letter-spacing:.1em!important;margin-bottom:6px!important}',
    'html body #leidu-so26-modal .so26-title{margin:0!important;font-size:20px!important;line-height:1.38!important;font-weight:700!important;color:#faf5eb!important;letter-spacing:-.02em!important}',
    'html body #leidu-so26-modal .so26-title em{font-style:normal!important;color:#f2d7a4!important}',
    'html body #leidu-so26-modal .so26-sub{margin:6px 0 0!important;font-size:12.5px!important;line-height:1.55!important;color:#dfd6c7!important}',
    'html body #leidu-so26-modal .so26-list{list-style:none!important;padding:0!important;margin:16px 0!important;display:grid!important;gap:10px!important}',
    'html body #leidu-so26-modal .so26-list li{padding-left:26px!important;position:relative!important;font-size:12.8px!important;line-height:1.58!important;color:#efe7d9!important;background:transparent!important;border:0!important;margin:0!important}',
    'html body #leidu-so26-modal .so26-list li b{position:absolute!important;left:0!important;top:0!important;font-family:Georgia,serif!important;font-size:12.8px!important;color:#d6bb8d!important;font-weight:700!important}',
    'html body #leidu-so26-modal .so26-list li strong{color:#f8e4bc!important;font-weight:700!important}',
    'html body #leidu-so26-modal .so26-easypay{padding:11px 13px!important;border:1px solid rgba(229,212,181,.48)!important;background:rgba(229,212,181,.09)!important;font-size:12px!important;line-height:1.6!important;color:#f6ebd6!important;margin-bottom:14px!important;display:grid!important;gap:7px!important}',
    'html body #leidu-so26-modal .so26-ep-row{display:flex!important;align-items:center!important;gap:8px!important;flex-wrap:wrap!important}',
    'html body #leidu-so26-modal .so26-ep-row strong{color:#ffe4b5!important;font-weight:700!important;min-width:86px!important}',
    'html body #leidu-so26-modal .so26-ep-note{font-size:11.5px!important;color:#dfd4c2!important;margin-top:1px!important}',
    'html body #leidu-so26-modal .so26-cta{display:block!important;width:100%!important;padding:13px 16px!important;text-align:center!important;text-decoration:none!important;background:#e5d4b5!important;border:1px solid #d5be96!important;color:#161310!important;font-size:14px!important;font-weight:700!important;letter-spacing:-.01em!important;cursor:pointer!important}',
    'html body #leidu-so26-modal .so26-cta:hover{background:#efe1c7!important}',
    'html body #leidu-so26-modal .so26-foot{margin:11px 0 0!important;font-size:11px!important;line-height:1.55!important;color:#b2a796!important}',
    'html body #leidu-so26-modal .so26-actions{margin-top:11px!important;padding-top:10px!important;border-top:1px solid rgba(199,177,138,.22)!important;display:flex!important;justify-content:space-between!important;align-items:center!important}',
    'html body #leidu-so26-modal .so26-actions button{border:0!important;background:transparent!important;color:#c7bca9!important;font-size:11.5px!important;cursor:pointer!important;padding:4px 2px!important}',
    'html body #leidu-so26-modal .so26-actions button:hover{color:#ffffff!important}',
    '@media(max-width:480px){html body #leidu-so26-modal{padding:20px 18px 15px!important}html body #leidu-so26-modal .so26-hero-15{font-size:50px!important}html body #leidu-so26-modal .so26-title{font-size:18.5px!important}html body #leidu-so26-modal .so26-list li{font-size:12.3px!important}}'
  ].join('');

  function ensureStyle() {
    if (document.getElementById('leidu-so26-v7-style')) return;
    var st = document.createElement('style');
    st.id = 'leidu-so26-v7-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function syncPromoTicker() {
    var bar = document.querySelector('.leidu-promo-bar');
    if (!bar) return;
    var tag = bar.querySelector('.leidu-promo-tag');
    var title = bar.querySelector('.leidu-promo-title');
    var cta = bar.querySelector('.leidu-promo-cta');
    var link = bar.querySelector('.leidu-promo-link');
    if (!tag || !title) return;
    var t = (tag.textContent || '').trim();
    var m = (title.textContent || '').trim();
    if (t === 'MEMBERSHIP & LIVE FIT' || m.indexOf('카카오 1초 가입 12%') >= 0) {
      tag.textContent = 'WINTER SEASON OFF 15%';
      title.textContent = '단일 5만 원+ 전 상품 회원 누구나 15% 할인 · 카카오·네이버 간편회원가입! 카카오페이·네이버페이 간편결제!';
      if (cta) cta.textContent = '15% 할인가 보기 →';
      if (link) link.setAttribute('href', isLoggedIn() ? '/product/list.html?cate_no=147' : '/member/login.html');
    }
  }

  function mountBanner() {
    if (document.getElementById('leidu-so26-banner')) return;
    var hero = document.querySelector('.leidu-hero');
    var shop = document.getElementById('leidu-shop');
    var anchor = hero || shop;
    if (!anchor || !anchor.parentNode) return;

    var logged = isLoggedIn();
    var ctaHref = logged ? '/product/list.html?cate_no=147' : '/member/login.html';
    var ctaText = logged ? '15% 할인가로 쇼핑하기 →' : '1초 간편회원가입 · 15% 받기 →';

    var sec = document.createElement('section');
    sec.id = 'leidu-so26-banner';
    sec.setAttribute('aria-label', '레이두 윈터 시즌오프 15% 세일 배너');
    sec.innerHTML =
      '<div class="so26b-inner">' +
        '<div class="so26b-hero">' +
          '<div class="so26b-pct-box">' +
            '<div class="so26b-pct-eyebrow">SEASON OFF</div>' +
            '<div class="so26b-pct-num">15%</div>' +
            '<div class="so26b-pct-off">OFF</div>' +
          '</div>' +
          '<div class="so26b-left">' +
            '<div class="so26b-top">' +
              '<span class="so26b-badge">WINTER SEASON OFF 15%</span>' +
              '<span class="so26b-kicker">OFFICIAL STORE ONLY · 12.22 ~ SS SEASON</span>' +
            '</div>' +
            '<h2 class="so26b-title">회원가입 고객 누구나 전 상품 <em>15% 즉시 할인</em></h2>' +
            '<p class="so26b-meta">단일 상품가 <strong>5만 원 이상 전 상품</strong> · 등급 무관 · 횟수 제한 없음 · <strong>3만 원 이상 무료배송</strong></p>' +
          '</div>' +
        '</div>' +
        '<div class="so26b-right">' +
          '<div class="so26b-easypay">' +
            '<span><strong>간편회원가입!</strong> <span class="so26-mk-row">' + MK_KAKAO + MK_NAVER + '</span></span>' +
            '<span><strong>간편결제!</strong> <span class="so26-mk-row">' + MK_KPAY + MK_NPAY + '</span></span>' +
          '</div>' +
          '<a class="so26b-cta" href="' + ctaHref + '">' + ctaText + '</a>' +
        '</div>' +
      '</div>';

    if (hero && hero.nextSibling) {
      hero.parentNode.insertBefore(sec, hero.nextSibling);
    } else if (shop) {
      shop.parentNode.insertBefore(sec, shop);
    } else {
      anchor.parentNode.appendChild(sec);
    }
  }

  function mountPopup() {
    if (!PREVIEW) {
      try {
        if (localStorage.getItem(HIDE_KEY) === getTodayKst()) return;
      } catch (_) {}
    }
    if (document.getElementById('leidu-so26-overlay')) return;

    var logged = isLoggedIn();
    var ctaHref = logged ? '/product/list.html?cate_no=147' : '/member/login.html';
    var ctaText = logged ? '15% 할인가로 지금 쇼핑하기 →' : '1초 간편회원가입 · 15% 할인가 쇼핑하기 →';

    var overlay = document.createElement('div');
    overlay.id = 'leidu-so26-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '레이두 윈터 시즌오프 15% 세일 안내');
    overlay.innerHTML =
      '<div id="leidu-so26-modal">' +
        '<button type="button" id="leidu-so26-close" aria-label="팝업 닫기">×</button>' +
        '<div class="so26-brand">LEIDU</div>' +
        '<div class="so26-kicker">OFFICIAL ONLINE STORE ONLY · 12.22 OPEN</div>' +
        '<div class="so26-rule"></div>' +
        '<div class="so26-badge">WINTER SEASON OFF</div>' +
        '<div class="so26-hero-row"><span class="so26-hero-15">15%</span><span class="so26-hero-off">OFF</span></div>' +
        '<h2 class="so26-title">회원가입 고객 누구나 · 전 상품 <em>15% 즉시 할인</em></h2>' +
        '<p class="so26-sub">단일 상품가 5만 원 이상 전 상품 · 등급 상관없이 가입 즉시 동일 적용</p>' +
        '<ul class="so26-list">' +
          '<li><b>01</b>등급 무관 · <strong>회원가입 고객 누구나 15%</strong> 자동 할인 (횟수 제한 없음)</li>' +
          '<li><b>02</b>단일 5만 원 이상 전 상품 적용 · <strong>3만 원 이상 무료배송</strong></li>' +
          '<li><b>03</b>12.22(화) 00:00 ~ 내년 SS 시즌 시작 전까지 기간 한정 진행</li>' +
        '</ul>' +
        '<div class="so26-easypay">' +
          '<div class="so26-ep-row"><strong>간편회원가입!</strong><span class="so26-mk-row">' + MK_KAKAO + MK_NAVER + '</span></div>' +
          '<div class="so26-ep-row"><strong>간편결제 가능!</strong><span class="so26-mk-row">' + MK_KPAY + MK_NPAY + '</span></div>' +
          '<div class="so26-ep-note">로그인 후 [바로 구매] 주문서에서 15% 할인가 그대로 1초 결제</div>' +
        '</div>' +
        '<a class="so26-cta" href="' + ctaHref + '">' + ctaText + '</a>' +
        '<p class="so26-foot">※ 공식 온라인 스토어(leidu.co.kr) 단독 · 기존 회원등급 할인과 중복 적용되지 않습니다.<br>※ 기간 한정 행사로 상황에 따라 조기 종료될 수 있습니다.</p>' +
        '<div class="so26-actions">' +
          '<button type="button" data-so26-hide-today>오늘 하루 보지 않기</button>' +
          '<button type="button" data-so26-close>닫기</button>' +
        '</div>' +
      '</div>';

    document.body.appendChild(overlay);
    requestAnimationFrame(function () {
      overlay.classList.add('is-open');
    });

    function close() {
      overlay.classList.remove('is-open');
      setTimeout(function () { if (overlay.parentNode) overlay.parentNode.removeChild(overlay); }, 240);
    }
    overlay.querySelector('#leidu-so26-close').addEventListener('click', close);
    overlay.querySelector('[data-so26-close]').addEventListener('click', close);
    overlay.querySelector('[data-so26-hide-today]').addEventListener('click', function () {
      try { localStorage.setItem(HIDE_KEY, getTodayKst()); } catch (_) {}
      close();
    });
    overlay.addEventListener('click', function (e) { if (e.target === overlay) close(); });
    document.addEventListener('keydown', function onKey(e) {
      if (e.key === 'Escape') { close(); document.removeEventListener('keydown', onKey); }
    });
  }

  function boot() {
    ensureStyle();
    mountBanner();
    mountPopup();
    syncPromoTicker();
    var bar = document.querySelector('.leidu-promo-bar');
    if (bar && typeof MutationObserver !== 'undefined') {
      new MutationObserver(syncPromoTicker).observe(bar, { childList: true, subtree: true, characterData: true });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
  window.addEventListener('load', function () {
    mountBanner();
    syncPromoTicker();
  });
})();
