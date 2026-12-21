/* LEIDU Winter Season Off Popup (Standalone ScriptTag, 2026-12-22 00:00 ~ 2027-02-01 00:00 KST) */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (/^tw\./i.test(location.hostname || '')) return; // Strict shop_no=7 TW isolation
  if (window.__LEIDU_SEASONOFF_POPUP_202612__) return;
  window.__LEIDU_SEASONOFF_POPUP_202612__ = true;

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
    '#leidu-so26-overlay{position:fixed;inset:0;z-index:2147483000;background:rgba(10,9,8,.68);backdrop-filter:blur(3px);display:flex;align-items:center;justify-content:center;padding:16px;opacity:0;pointer-events:none;transition:opacity .22s ease;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif;box-sizing:border-box}',
    '#leidu-so26-overlay.is-open{opacity:1;pointer-events:auto}',
    '#leidu-so26-overlay *{box-sizing:border-box}',
    '#leidu-so26-modal{position:relative;width:440px;max-width:calc(100vw - 24px);max-height:calc(100dvh - 28px);overflow-y:auto;background:radial-gradient(ellipse at 100% 0,#3b3122 0,transparent 55%),#12110f;color:#f5efdf;border:1px solid #8c7758;box-shadow:0 24px 64px rgba(0,0,0,.55);padding:30px 28px 22px;text-align:left;word-break:keep-all}',
    '#leidu-so26-close{position:absolute;top:12px;right:14px;width:34px;height:34px;border:0;background:transparent;color:#d9ccb6;font-size:24px;line-height:1;cursor:pointer;display:flex;align-items:center;justify-content:center}',
    '#leidu-so26-close:hover{color:#fff}',
    '.so26-brand{font-family:Georgia,serif;font-size:20px;letter-spacing:8px;color:#f7f2e8}',
    '.so26-kicker{margin-top:8px;font-size:10px;letter-spacing:2.8px;color:#c7b18a}',
    '.so26-rule{height:1px;background:rgba(199,177,138,.38);margin:18px 0}',
    '.so26-badge{display:inline-block;padding:4px 10px;background:#e5d4b5;color:#161310;font-size:11px;font-weight:700;letter-spacing:.08em;margin-bottom:12px}',
    '.so26-title{margin:0;font-size:24px;line-height:1.36;font-weight:700;color:#faf5eb;letter-spacing:-.02em}',
    '.so26-title em{font-style:normal;color:#e8cfa2}',
    '.so26-sub{margin:10px 0 0;font-size:13px;line-height:1.58;color:#d9d0c1}',
    '.so26-list{list-style:none;padding:0;margin:20px 0;display:grid;gap:12px;font-size:13px;line-height:1.62;color:#ece4d6}',
    '.so26-list li{padding-left:28px;position:relative}',
    '.so26-list b{position:absolute;left:0;top:0;font-family:Georgia,serif;font-size:13px;color:#d6bb8d}',
    '.so26-list strong{color:#f5e1ba;font-weight:600}',
    '.so26-easypay{padding:11px 14px;border:1px solid rgba(229,212,181,.45);background:rgba(229,212,181,.09);font-size:12.5px;line-height:1.55;color:#f6ebd6;margin-bottom:18px}',
    '.so26-easypay strong{color:#ffe4b5;font-weight:700}',
    '.so26-cta{display:block;width:100%;padding:14px 16px;text-align:center;text-decoration:none!important;background:#e5d4b5;border:1px solid #d5be96;color:#161310!important;font-size:14px;font-weight:700;letter-spacing:-.01em;cursor:pointer}',
    '.so26-cta:hover{background:#efe1c7}',
    '.so26-foot{margin:14px 0 0;font-size:11px;line-height:1.58;color:#a99f8e}',
    '.so26-actions{margin-top:14px;padding-top:12px;border-top:1px solid rgba(199,177,138,.22);display:flex;justify-content:space-between;align-items:center;font-size:11.5px;color:#bdb2a1}',
    '.so26-actions button{border:0;background:transparent;color:inherit;font-size:11.5px;cursor:pointer;padding:4px 2px}',
    '.so26-actions button:hover{color:#fff}',
    '@media(max-width:480px){#leidu-so26-modal{padding:24px 20px 18px}.so26-title{font-size:21px}.so26-list{font-size:12.5px}}'
  ].join('');

  function mount() {
    if (!PREVIEW) {
      try {
        if (localStorage.getItem(HIDE_KEY) === getTodayKst()) return;
      } catch (_) {}
    }
    if (document.getElementById('leidu-so26-overlay')) return;

    var legacy = document.getElementById('leidu-benefit-popup');
    if (legacy) legacy.classList.remove('is-open');

    var st = document.createElement('style');
    st.id = 'leidu-so26-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);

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
      var lg = document.getElementById('leidu-benefit-popup');
      if (lg) lg.classList.remove('is-open');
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

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount, { once: true });
  } else {
    mount();
  }
  window.addEventListener('load', function () {
    var lg = document.getElementById('leidu-benefit-popup');
    if (lg && document.getElementById('leidu-so26-overlay')) lg.classList.remove('is-open');
  });
})();
