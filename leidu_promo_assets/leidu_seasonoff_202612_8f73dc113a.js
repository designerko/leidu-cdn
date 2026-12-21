/* LEIDU Winter Season Off Popup + Main Banner + Ticker Sync v3 (Standalone ScriptTag, 2026-12-22 00:00 ~ 2027-02-01 00:00 KST) */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (/^tw\./i.test(location.hostname || '')) return; // Strict shop_no=7 TW isolation
  if (window.__LEIDU_SEASONOFF_202612_V3__) return;
  window.__LEIDU_SEASONOFF_202612_V3__ = true;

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

  var CSS = [
    /* Suppress legacy 12~15% popup cleanly during active season-off window */
    'html body #leidu-benefit-popup,html body #leidu-benefit-popup.is-open{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}',
    /* Main Season-Off Full-Width Editorial Banner */
    'html body #leidu-so26-banner{display:block!important;width:100%!important;background:radial-gradient(ellipse at 92% 0%,#3a3021 0%,transparent 52%),#12110f!important;border-top:1px solid rgba(199,177,138,.42)!important;border-bottom:1px solid rgba(199,177,138,.42)!important;color:#f5efdf!important;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif!important;box-sizing:border-box!important;position:relative!important;z-index:2!important;margin:0!important;padding:0!important}',
    'html body #leidu-so26-banner *{box-sizing:border-box!important;word-break:keep-all!important}',
    'html body #leidu-so26-banner .so26b-inner{max-width:1360px!important;margin:0 auto!important;padding:34px 36px!important;display:flex!important;align-items:center!important;justify-content:space-between!important;gap:28px!important}',
    'html body #leidu-so26-banner .so26b-left{flex:1 1 auto!important;min-width:0!important;text-align:left!important}',
    'html body #leidu-so26-banner .so26b-top{display:flex!important;align-items:center!important;gap:12px!important;flex-wrap:wrap!important;margin-bottom:12px!important}',
    'html body #leidu-so26-banner .so26b-badge{display:inline-block!important;padding:4px 10px!important;background:#e5d4b5!important;color:#161310!important;font-size:11px!important;font-weight:700!important;letter-spacing:.1em!important;line-height:1.3!important}',
    'html body #leidu-so26-banner .so26b-kicker{font-family:Georgia,serif!important;font-size:11.5px!important;letter-spacing:2.4px!important;color:#d2bb94!important;line-height:1.3!important}',
    'html body #leidu-so26-banner .so26b-title{margin:0!important;font-size:28px!important;line-height:1.3!important;font-weight:700!important;color:#faf5eb!important;letter-spacing:-.025em!important}',
    'html body #leidu-so26-banner .so26b-title em{font-style:normal!important;color:#e8cfa2!important}',
    'html body #leidu-so26-banner .so26b-meta{margin:10px 0 0!important;font-size:13.5px!important;line-height:1.55!important;color:#dfd6c7!important}',
    'html body #leidu-so26-banner .so26b-meta strong{color:#f8e4bc!important;font-weight:600!important}',
    'html body #leidu-so26-banner .so26b-right{flex:0 0 auto!important;display:flex!important;flex-direction:column!important;align-items:flex-end!important;gap:12px!important}',
    'html body #leidu-so26-banner .so26b-easypay{padding:9px 14px!important;border:1px solid rgba(229,212,181,.48)!important;background:rgba(229,212,181,.10)!important;font-size:12.5px!important;line-height:1.45!important;color:#f6ebd6!important;white-space:nowrap!important}',
    'html body #leidu-so26-banner .so26b-easypay strong{color:#ffe4b5!important;font-weight:700!important}',
    'html body #leidu-so26-banner .so26b-cta{display:inline-flex!important;align-items:center!important;justify-content:center!important;padding:13px 26px!important;background:#e5d4b5!important;border:1px solid #d5be96!important;color:#161310!important;font-size:13.5px!important;font-weight:700!important;text-decoration:none!important;white-space:nowrap!important;letter-spacing:-.01em!important}',
    'html body #leidu-so26-banner .so26b-cta:hover{background:#efe1c7!important}',
    '@media(max-width:900px){html body #leidu-so26-banner .so26b-inner{flex-direction:column!important;align-items:stretch!important;padding:24px 20px!important;gap:14px!important}html body #leidu-so26-banner .so26b-title{font-size:21px!important}html body #leidu-so26-banner .so26b-meta{font-size:12.5px!important}html body #leidu-so26-banner .so26b-right{align-items:stretch!important}html body #leidu-so26-banner .so26b-easypay{white-space:normal!important;font-size:12px!important}html body #leidu-so26-banner .so26b-cta{width:100%!important}}',
    /* Season-Off Center Modal Popup */
    'html body #leidu-so26-overlay{position:fixed!important;inset:0!important;z-index:2147483000!important;background:rgba(10,9,8,.70)!important;backdrop-filter:blur(3px)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important;opacity:0;pointer-events:none;transition:opacity .22s ease;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif!important;box-sizing:border-box!important}',
    'html body #leidu-so26-overlay.is-open{opacity:1!important;pointer-events:auto!important}',
    'html body #leidu-so26-overlay *{box-sizing:border-box!important;word-break:keep-all!important}',
    'html body #leidu-so26-modal{position:relative!important;width:440px!important;max-width:calc(100vw - 24px)!important;max-height:calc(100dvh - 28px)!important;overflow-y:auto!important;background:radial-gradient(ellipse at 100% 0,#3b3122 0,transparent 55%),#12110f!important;color:#f5efdf!important;border:1px solid #8c7758!important;box-shadow:0 24px 64px rgba(0,0,0,.55)!important;padding:30px 28px 22px!important;text-align:left!important}',
    'html body #leidu-so26-close{position:absolute!important;top:12px!important;right:14px!important;width:34px!important;height:34px!important;border:0!important;background:transparent!important;color:#d9ccb6!important;font-size:24px!important;line-height:1!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important}',
    'html body #leidu-so26-close:hover{color:#ffffff!important}',
    'html body #leidu-so26-modal .so26-brand{font-family:Georgia,serif!important;font-size:20px!important;letter-spacing:8px!important;color:#f7f2e8!important;line-height:1.2!important}',
    'html body #leidu-so26-modal .so26-kicker{margin-top:8px!important;font-size:10px!important;letter-spacing:2.4px!important;color:#c7b18a!important;line-height:1.45!important}',
    'html body #leidu-so26-modal .so26-rule{height:1px!important;background:rgba(199,177,138,.38)!important;margin:18px 0!important}',
    'html body #leidu-so26-modal .so26-badge{display:inline-block!important;padding:4px 10px!important;background:#e5d4b5!important;color:#161310!important;font-size:11px!important;font-weight:700!important;letter-spacing:.08em!important;margin-bottom:12px!important}',
    'html body #leidu-so26-modal .so26-title{margin:0!important;font-size:24px!important;line-height:1.36!important;font-weight:700!important;color:#faf5eb!important;letter-spacing:-.02em!important}',
    'html body #leidu-so26-modal .so26-title em{font-style:normal!important;color:#e8cfa2!important}',
    'html body #leidu-so26-modal .so26-sub{margin:10px 0 0!important;font-size:13px!important;line-height:1.58!important;color:#dfd6c7!important}',
    'html body #leidu-so26-modal .so26-list{list-style:none!important;padding:0!important;margin:20px 0!important;display:grid!important;gap:12px!important}',
    'html body #leidu-so26-modal .so26-list li{padding-left:28px!important;position:relative!important;font-size:13px!important;line-height:1.62!important;color:#efe7d9!important;background:transparent!important;border:0!important;margin:0!important}',
    'html body #leidu-so26-modal .so26-list li b{position:absolute!important;left:0!important;top:0!important;font-family:Georgia,serif!important;font-size:13px!important;color:#d6bb8d!important;font-weight:700!important}',
    'html body #leidu-so26-modal .so26-list li strong{color:#f8e4bc!important;font-weight:700!important}',
    'html body #leidu-so26-modal .so26-easypay{padding:12px 14px!important;border:1px solid rgba(229,212,181,.48)!important;background:rgba(229,212,181,.10)!important;font-size:12.5px!important;line-height:1.58!important;color:#f6ebd6!important;margin-bottom:18px!important}',
    'html body #leidu-so26-modal .so26-easypay strong{color:#ffe4b5!important;font-weight:700!important}',
    'html body #leidu-so26-modal .so26-cta{display:block!important;width:100%!important;padding:14px 16px!important;text-align:center!important;text-decoration:none!important;background:#e5d4b5!important;border:1px solid #d5be96!important;color:#161310!important;font-size:14px!important;font-weight:700!important;letter-spacing:-.01em!important;cursor:pointer!important}',
    'html body #leidu-so26-modal .so26-cta:hover{background:#efe1c7!important}',
    'html body #leidu-so26-modal .so26-foot{margin:14px 0 0!important;font-size:11px!important;line-height:1.6!important;color:#b2a796!important}',
    'html body #leidu-so26-modal .so26-actions{margin-top:14px!important;padding-top:12px!important;border-top:1px solid rgba(199,177,138,.22)!important;display:flex!important;justify-content:space-between!important;align-items:center!important}',
    'html body #leidu-so26-modal .so26-actions button{border:0!important;background:transparent!important;color:#c7bca9!important;font-size:11.5px!important;cursor:pointer!important;padding:4px 2px!important}',
    'html body #leidu-so26-modal .so26-actions button:hover{color:#ffffff!important}',
    '@media(max-width:480px){html body #leidu-so26-modal{padding:24px 20px 18px!important}html body #leidu-so26-modal .so26-title{font-size:21px!important}html body #leidu-so26-modal .so26-list li{font-size:12.5px!important}}'
  ].join('');

  function ensureStyle() {
    if (document.getElementById('leidu-so26-v3-style')) return;
    var st = document.createElement('style');
    st.id = 'leidu-so26-v3-style';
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
      tag.textContent = 'SEASON OFF 15%';
      title.textContent = '겨울 시즌오프 · 단일 5만 원+ 전 상품 회원 누구나 15% 할인 · 네이버페이·카카오페이 간편결제 가능!';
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
    var ctaText = logged ? '15% 할인가로 쇼핑하기 →' : '카카오 1초 가입 · 15% 받기 →';

    var sec = document.createElement('section');
    sec.id = 'leidu-so26-banner';
    sec.setAttribute('aria-label', '레이두 겨울 시즌오프 세일 배너');
    sec.innerHTML =
      '<div class="so26b-inner">' +
        '<div class="so26b-left">' +
          '<div class="so26b-top">' +
            '<span class="so26b-badge">WINTER SEASON OFF</span>' +
            '<span class="so26b-kicker">OFFICIAL ONLINE STORE ONLY · 12.22 ~ SS SEASON</span>' +
          '</div>' +
          '<h2 class="so26b-title">회원가입 고객 누구나 전 상품 <em>15% 즉시 할인</em></h2>' +
          '<p class="so26b-meta">단일 상품가 <strong>5만 원 이상 전 상품</strong> · 등급 무관 · 횟수 제한 없음 · <strong>3만 원 이상 무료배송</strong></p>' +
        '</div>' +
        '<div class="so26b-right">' +
          '<div class="so26b-easypay"><strong>⚡ 간편결제 가능!</strong> 네이버페이 · 카카오페이 · 신용카드 1초 결제</div>' +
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
    var ctaText = logged ? '15% 할인가로 지금 쇼핑하기 →' : '카카오 1초 가입 · 15% 할인가 쇼핑하기 →';

    var overlay = document.createElement('div');
    overlay.id = 'leidu-so26-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '레이두 겨울 시즌오프 세일 안내');
    overlay.innerHTML =
      '<div id="leidu-so26-modal">' +
        '<button type="button" id="leidu-so26-close" aria-label="팝업 닫기">×</button>' +
        '<div class="so26-brand">LEIDU</div>' +
        '<div class="so26-kicker">OFFICIAL ONLINE STORE ONLY · WINTER SEASON OFF</div>' +
        '<div class="so26-rule"></div>' +
        '<div class="so26-badge">SEASON OFF SALE</div>' +
        '<h2 class="so26-title">회원가입 고객 누구나<br>전 상품 <em>15% 즉시 할인</em></h2>' +
        '<p class="so26-sub">단일 상품가 5만 원 이상 전 상품 · 등급 상관없이 가입 즉시 동일 적용</p>' +
        '<ul class="so26-list">' +
          '<li><b>01</b>등급 무관 · <strong>회원 누구나 15%</strong> 자동 할인 (횟수 제한 없이 매 주문 적용)</li>' +
          '<li><b>02</b>단일 5만 원 이상 전 상품 적용 · <strong>3만 원 이상 무료배송</strong></li>' +
          '<li><b>03</b>12.22(화) 00:00 ~ 내년 SS 시즌 시작 전까지 기간 한정 진행</li>' +
        '</ul>' +
        '<div class="so26-easypay"><strong>⚡ 간편결제 가능!</strong> 로그인 후 [바로 구매] 주문서에서 15% 할인가 그대로 <strong>네이버페이 · 카카오페이 · 신용카드</strong> 1초 결제</div>' +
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
