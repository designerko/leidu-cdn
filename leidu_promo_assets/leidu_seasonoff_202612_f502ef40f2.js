/* LEIDU Winter Season Off 15% Promo-Bar Slide #1 + Popup + ALL-Page 15% Price Display Sync v12 (2026-12-22 00:00 ~ 2027-02-01 00:00 KST) */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (/^tw\./i.test(location.hostname || '')) return;
  if (window.__LEIDU_SEASONOFF_202612_V12__) return;
  window.__LEIDU_SEASONOFF_202612_V12__ = true;

  var START_MS = Date.parse('2026-12-22T00:00:00+09:00');
  var END_MS = Date.parse('2027-02-01T00:00:00+09:00');
  var HIDE_KEY = 'leidu_hide_seasonoff_popup_202612';
  var PREVIEW = /[?&]preview_seasonoff_popup=1\b/.test(location.search);
  var MANIFEST_URL = 'https://designerko.github.io/leidu-cdn/leidu_hero_runway/leidu_hero_manifest.json';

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
  if (!isActiveWindow()) return;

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
    /* v11c: Never strike through 무료배송 / 오늘출발 / 리뷰 badges even when Cafe24 adds .deco_strikethrough */
    'html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough .leidu-price-badges,html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough .leidu-price-badges *,html body #contents .prdList li .description .spec li.leidu-so26-orig-muted .leidu-price-badges,html body #contents .prdList li .description .spec li.leidu-so26-orig-muted .leidu-price-badges *,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough .leidu-price-badges,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough .leidu-price-badges *,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-free-shipping-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-fs-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-today-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-best-badge,html body .prdList li.leidu-orig-price-muted .leidu-price-badges,html body .prdList li.leidu-orig-price-muted .leidu-price-badges *,html body .prdList li.leidu-so26-orig-muted .leidu-price-badges,html body .prdList li.leidu-so26-orig-muted .leidu-price-badges *,html body .prdList li.leidu-so26-orig-muted em.leidu-gm-rev-chip,html body .prdList li.leidu-so26-orig-muted em.leidu-gm-rev-chip *,html body .xans-product-detail .infoArea .leidu-detail-badges,html body .xans-product-detail .infoArea .leidu-detail-badges *,html body .xans-product-detail .infoArea .leidu-gm-meta-badges,html body .xans-product-detail .infoArea .leidu-gm-meta-badges *{text-decoration:none!important;text-decoration-line:none!important}',
    'html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-free-shipping-badge,html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-fs-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-free-shipping-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-fs-badge{color:#444444!important;font-size:10px!important;font-weight:400!important;line-height:15px!important}',
    'html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-today-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-today-badge{color:#ffffff!important;font-size:10px!important;font-weight:500!important;line-height:15px!important}',
    /* v11c: Independent Season-Off 15% card & hero display (outside ul.spec li hiding, works everywhere for BOTH guest and member) */
    'html body #contents .prdList li .description .spec li.leidu-so26-orig-muted > span:not(.leidu-price-badges):not(.leidu-free-shipping-badge):not(.leidu-card-fs-badge):not(.leidu-card-today-badge):not(#span_product_tax_type_text),html body .prdList li .description .spec li.leidu-so26-orig-muted > span:not(.leidu-price-badges):not(.leidu-free-shipping-badge):not(.leidu-card-fs-badge):not(.leidu-card-today-badge):not(#span_product_tax_type_text){color:#6b7280!important;font-size:13px!important;font-weight:500!important;line-height:19px!important;text-decoration:line-through!important;text-decoration-color:#6b7280!important;text-decoration-thickness:1.2px!important}',
    'html body .prdList li .description .leidu-so26-card-row{display:flex!important;flex-wrap:wrap!important;align-items:center!important;column-gap:6px!important;row-gap:3px!important;margin:4px 0 0!important;padding:0!important;text-align:left!important}',
    'html body .prdList li .description .leidu-so26-card-row strong.so26-rate{color:#d9381e!important;font-size:14.5px!important;font-weight:700!important;line-height:20px!important;letter-spacing:-0.01em!important}',
    'html body .prdList li .description .leidu-so26-card-row strong.so26-val{color:#111111!important;font-size:15px!important;font-weight:700!important;line-height:20px!important;letter-spacing:-0.01em!important}',
    'html body .prdList li .description .leidu-so26-card-row span.so26-save{display:inline-flex!important;align-items:center!important;padding:1px 6px!important;border:1px solid #ffd5cc!important;background:#fff1ee!important;color:#c83219!important;font-size:10.5px!important;font-weight:600!important;line-height:16px!important;border-radius:3px!important;white-space:nowrap!important}',
    'html body #contents .prdList li .description .spec li.leidu-so26-orig-muted ~ li.leidu-member-price-row,html body #contents .prdList li .description .spec li.leidu-so26-hide-native-sale,html body .prdList li .description ul.spec li.leidu-so26-orig-muted ~ li.leidu-member-price-row,html body .prdList li .description ul.spec li.leidu-so26-hide-native-sale{display:none!important}',
    '@media(max-width:767px){html body .prdList li .description .spec li.leidu-so26-orig-muted > span:not(.leidu-price-badges):not(.leidu-free-shipping-badge):not(.leidu-card-fs-badge):not(.leidu-card-today-badge):not(#span_product_tax_type_text){font-size:12px!important;line-height:17px!important}html body .prdList li .description .leidu-so26-card-row strong.so26-rate,html body .prdList li .description .leidu-so26-card-row strong.so26-val{font-size:13.5px!important;line-height:18px!important}html body .prdList li .description .leidu-so26-card-row span.so26-save{font-size:10px!important;padding:1px 5px!important}}',
    /* Runway Hero 15% sibling display (zero conflict with skin_no=25 12% MutationObserver) */
    'html body .leidu-runway-col .leidu-col-price.leidu-so26-hero-replaced{display:none!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price{display:block!important;margin-top:1px!important;font-size:13px!important;color:#ffffff!important;letter-spacing:.01em!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hw{display:inline-flex!important;flex-direction:column!important;gap:2px!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-ho{display:inline-block!important;color:rgba(255,255,255,.78)!important;font-size:11.5px!important;font-weight:400!important;line-height:1.25!important;text-decoration:line-through!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hr{display:inline-flex!important;align-items:center!important;gap:5px!important;flex-wrap:wrap!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hr-rate{color:#f2d7a4!important;font-size:13px!important;font-weight:700!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hr-val{color:#ffffff!important;font-size:13.5px!important;font-weight:700!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hr-tag{font-size:10px!important;padding:1px 5px!important;border:1px solid rgba(242,215,164,.48)!important;background:rgba(242,215,164,.14)!important;color:#f5e5c4!important;border-radius:2px!important;line-height:1.35!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price em{font-style:normal!important;opacity:.75!important}',
    /* Suppress legacy popups & original promo-bar; disable Safari backdrop-filter ghosting on promo-bar */
    'html body #leidu-benefit-popup,html body #leidu-benefit-popup.is-open,html body #leidu-vip-welcome-sheet{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}',
    'html body .leidu-hero .leidu-promo-bar:not(#leidu-so26-promobar){display:none!important;visibility:hidden!important;pointer-events:none!important}',
    'html body #leidu-so26-promobar{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:linear-gradient(180deg,rgba(12,13,16,.64) 0%,rgba(12,13,16,.88) 100%)!important;isolation:isolate!important;transform:translateZ(0)!important;contain:layout paint!important}',
    'html body #leidu-so26-promobar .leidu-promo-link,html body #leidu-so26-promobar .leidu-promo-tag{transition:none!important;opacity:1!important}',
    /* Native-layout Promo-Bar Slide #1 subtle champagne accent (quiet luxury) */
    '#leidu-so26-promobar.is-seasonoff .leidu-promo-tag{border-color:rgba(235,213,172,.52)!important;background:rgba(235,213,172,.13)!important;color:#f3e1bd!important;cursor:pointer}',
    '#leidu-so26-promobar .so26-bar-pct{color:#f2d7a4!important;font-weight:700!important;letter-spacing:.01em}',
    '#leidu-so26-promobar.is-seasonoff .leidu-promo-cta{border-color:rgba(235,213,172,.48)!important;background:rgba(235,213,172,.12)!important;color:#f7ebd4!important}',
    '#leidu-so26-promobar.is-seasonoff .leidu-promo-link:hover .leidu-promo-cta{background:rgba(235,213,172,.24)!important;border-color:rgba(235,213,172,.72)!important}',
    '#leidu-so26-promobar .so26-tag-w{display:inline!important;color:inherit!important}',
    '#leidu-so26-promobar .so26-pc-only{display:inline!important;color:inherit!important}',
    '#leidu-so26-promobar .so26-mo-only{display:none!important;color:inherit!important}',
    '@media(max-width:767px){#leidu-so26-promobar .so26-tag-w{display:none!important}#leidu-so26-promobar .so26-pc-only{display:none!important}#leidu-so26-promobar .so26-mo-only{display:inline!important}}',
    /* Brand marks inside popup */
    '.so26-mk{display:inline-flex!important;align-items:center!important;gap:4px!important;padding:3px 8px!important;border-radius:999px!important;font-size:11px!important;font-weight:800!important;line-height:1!important;vertical-align:middle!important;white-space:nowrap!important}',
    '.so26-mk-k{background:#FEE500!important;color:#191919!important}',
    '.so26-mk-n{background:#03C75A!important;color:#FFFFFF!important}',
    '.so26-mk .so26-pay{font-family:"Helvetica Neue",Arial,sans-serif!important;font-weight:900!important;letter-spacing:-.02em!important}',
    '.so26-mk-row{display:inline-flex!important;align-items:center!important;gap:5px!important;flex-wrap:wrap!important;vertical-align:middle!important}',
    /* Center Modal Popup */
    'html body #leidu-so26-overlay{position:fixed!important;inset:0!important;z-index:2147483000!important;background:rgba(10,9,8,.72)!important;backdrop-filter:blur(3px)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important;opacity:0;pointer-events:none;transition:opacity .22s ease;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif!important;box-sizing:border-box!important}',
    'html body #leidu-so26-overlay.is-open{opacity:1!important;pointer-events:auto!important}',
    'html body #leidu-so26-overlay *{box-sizing:border-box!important;word-break:keep-all!important}',
    'html body #leidu-so26-modal{position:relative!important;width:448px!important;max-width:calc(100vw - 24px)!important;max-height:calc(100dvh - 28px)!important;overflow-y:auto!important;background:radial-gradient(ellipse at 100% 0,#3e3322 0,transparent 56%),#12110f!important;color:#f5efdf!important;border:1px solid #8c7758!important;box-shadow:0 24px 64px rgba(0,0,0,.58)!important;padding:26px 26px 18px!important;text-align:left!important}',
    'html body #leidu-so26-close{position:absolute!important;top:8px!important;right:10px!important;width:44px!important;height:44px!important;border:0!important;background:transparent!important;color:#e5d9c3!important;font-size:28px!important;line-height:1!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important}',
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
    'html body #leidu-so26-modal .so26-actions button{border:0!important;background:transparent!important;color:#d8cebd!important;font-size:13px!important;cursor:pointer!important;min-height:40px!important;padding:8px 10px!important}',
    'html body #leidu-so26-modal .so26-actions button:hover{color:#ffffff!important}',
    '@media(max-width:480px){html body #leidu-so26-modal{padding:20px 18px 15px!important}html body #leidu-so26-modal .so26-hero-15{font-size:50px!important}html body #leidu-so26-modal .so26-title{font-size:18.5px!important}html body #leidu-so26-modal .so26-list li{font-size:12.3px!important}}'
  ].join('');

  function ensureStyle() {
    if (document.getElementById('leidu-so26-v12-style')) return;
    var st = document.createElement('style');
    st.id = 'leidu-so26-v12-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function openPopup(force) {
    if (!force && !PREVIEW) {
      try {
        if (localStorage.getItem(HIDE_KEY) === getTodayKst()) return;
      } catch (_) {}
    }
    var existing = document.getElementById('leidu-so26-overlay');
    if (existing) {
      existing.classList.add('is-open');
      return;
    }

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

  function mountPromoBar() {
    if (document.getElementById('leidu-so26-promobar')) return;
    var hero = document.querySelector('.leidu-hero');
    if (!hero) return;

    var SEASONOFF_SLIDE = {
      isSeasonOff: true,
      tagHtml: '<span class="so26-tag-w">WINTER </span>SEASON OFF',
      titleHtml: '<strong class="so26-bar-pct">15% OFF</strong> · <span class="so26-pc-only">단일 5만 원+ 전 상품 회원 누구나 할인</span><span class="so26-mo-only">회원 누구나</span>',
      cta: '혜택 보기 →',
      url: '#season-off-15'
    };

    var slides = [
      SEASONOFF_SLIDE,
      {
        isSeasonOff: false,
        tag: 'NEW MAGAZINE',
        title: 'LEIDU WEEKLY 10 · 부드러움은 선을 바꾼다',
        cta: '매거진 읽기 →',
        url: '/magazine.html?issue=2026-12-21'
      },
      {
        isSeasonOff: false,
        tag: 'TODAY DISPATCH',
        title: '오후 4시 이전 주문 당일배송 셀렉션',
        cta: '바로 보기 →',
        url: '/product/list.html?cate_no=147'
      }
    ];

    var bar = document.createElement('div');
    bar.id = 'leidu-so26-promobar';
    bar.className = 'leidu-promo-bar is-seasonoff';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', '주요 소식 및 윈터 시즌오프 혜택');
    bar.innerHTML =
      '<div class="leidu-promo-left">' +
        '<span class="leidu-promo-tag">' + SEASONOFF_SLIDE.tagHtml + '</span>' +
        '<span class="leidu-promo-index" aria-hidden="true">01 / 03</span>' +
        '<div class="leidu-promo-dots" role="tablist" aria-label="배너 전환"></div>' +
      '</div>' +
      '<a class="leidu-promo-link" href="#season-off-15">' +
        '<span class="leidu-promo-title">' + SEASONOFF_SLIDE.titleHtml + '</span>' +
        '<span class="leidu-promo-cta">혜택 보기 →</span>' +
      '</a>' +
      '<div class="leidu-promo-right">' +
        '<a class="leidu-promo-allmag" href="/benefit.html">멤버십 혜택</a>' +
        '<a class="leidu-promo-subnav" href="/board/gallery/list.html?board_no=8">전체 매거진</a>' +
      '</div>';

    /* Insert AFTER original promo-bar (before motion-toggle) so native querySelector still hits hidden original */
    var toggleBtn = hero.querySelector('.leidu-motion-toggle');
    if (toggleBtn) hero.insertBefore(bar, toggleBtn);
    else hero.appendChild(bar);

    var tagEl = bar.querySelector('.leidu-promo-tag');
    var idxEl = bar.querySelector('.leidu-promo-index');
    var dotsWrap = bar.querySelector('.leidu-promo-dots');
    var linkEl = bar.querySelector('.leidu-promo-link');
    var titleEl = bar.querySelector('.leidu-promo-title');
    var ctaEl = bar.querySelector('.leidu-promo-cta');

    var curIdx = 0;
    var timer = null;
    var hovered = false;

    function isPaused() {
      if (hovered) return true;
      var t = hero.querySelector('.leidu-motion-toggle');
      return !!(t && t.getAttribute('aria-pressed') === 'true');
    }

    function applySlide(norm) {
      var s = slides[norm];
      if (!s) return;
      bar.classList.toggle('is-seasonoff', !!s.isSeasonOff);
      if (s.tagHtml) tagEl.innerHTML = s.tagHtml;
      else tagEl.textContent = s.tag || 'NOTICE';
      if (idxEl) idxEl.textContent = String(norm + 1).padStart(2, '0') + ' / ' + String(slides.length).padStart(2, '0');
      if (s.titleHtml) titleEl.innerHTML = s.titleHtml;
      else titleEl.textContent = s.title || '';
      if (ctaEl) ctaEl.textContent = (s.cta || '자세히 보기').replace(/\s*→?$/, ' →');
      linkEl.setAttribute('href', s.url || '/board/gallery/list.html?board_no=8');
      if (dotsWrap) {
        var btns = dotsWrap.querySelectorAll('button');
        for (var i = 0; i < btns.length; i++) {
          btns[i].classList.toggle('is-active', i === norm);
        }
      }
    }

    function renderDots() {
      if (!dotsWrap) return;
      dotsWrap.innerHTML = slides.map(function (_, i) {
        return '<button type="button" class="' + (i === curIdx ? 'is-active' : '') + '" data-idx="' + i + '" aria-label="배너 ' + (i + 1) + '"></button>';
      }).join('');
      var btns = dotsWrap.querySelectorAll('button');
      for (var i = 0; i < btns.length; i++) {
        (function (btn) {
          btn.addEventListener('click', function () {
            curIdx = Number(btn.getAttribute('data-idx')) || 0;
            applySlide(curIdx, false);
            restartCycle();
          });
        })(btns[i]);
      }
    }

    function restartCycle() {
      if (timer) clearInterval(timer);
      timer = setInterval(function () {
        if (isPaused() || slides.length < 2) return;
        curIdx = (curIdx + 1) % slides.length;
        applySlide(curIdx, false);
      }, 6400);
    }

    /* Click Slide #1 (link or tag) -> open Season Off 15% popup */
    linkEl.addEventListener('click', function (e) {
      if (slides[curIdx] && slides[curIdx].isSeasonOff) {
        e.preventDefault();
        openPopup(true);
      }
    });
    tagEl.addEventListener('click', function () {
      if (slides[curIdx] && slides[curIdx].isSeasonOff) {
        openPopup(true);
      }
    });
    bar.addEventListener('mouseenter', function () { hovered = true; });
    bar.addEventListener('mouseleave', function () { hovered = false; });

    renderDots();
    applySlide(0, true);
    restartCycle();

    /* Sync live NEW MAGAZINE + TODAY DISPATCH slides from hero manifest (stays fresh on future weekly issues) */
    try {
      var bucket10m = Math.floor(Date.now() / 600000);
      fetch(MANIFEST_URL + '?v=so26_' + bucket10m, { mode: 'cors' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (data) {
          if (!data || !Array.isArray(data.banners) || !data.banners.length) return;
          var others = data.banners.filter(function (b) {
            var tag = String(b && b.tag || '');
            var title = String(b && b.title || '');
            if (tag === 'MEMBERSHIP & LIVE FIT' || title.indexOf('카카오 1초 가입 12%') >= 0) return false;
            return true;
          }).map(function (b) {
            return {
              isSeasonOff: false,
              tag: b.tag || 'NOTICE',
              title: b.title || '',
              cta: b.cta || '자세히 보기 →',
              url: b.url || '/board/gallery/list.html?board_no=8'
            };
          });
          if (others.length) {
            slides = [SEASONOFF_SLIDE].concat(others);
            if (curIdx >= slides.length) curIdx = 0;
            renderDots();
            applySlide(curIdx, true);
          }
        }).catch(function () {});
    } catch (_) {}
  }

  /* === Live 15% Season-Off Price Display Sync (mirrors Cafe24 benefit_no=8: single item >= 50,000 KRW -> 15% OFF) === */
  var SO26_MIN_PRICE = 50000;
  var SO26_RATE = 15;
  var so26Syncing = false;
  var so26Timer = null;

  function so26ParseWon(txt) {
    var m = String(txt || '').match(/\d[\d,]*/);
    if (!m) return 0;
    var n = parseInt(m[0].replace(/,/g, ''), 10);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function so26FormatWon(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원';
  }
  function so26Calc15(base) {
    var disc = Math.floor((base * SO26_RATE) / 100);
    return { base: base, rate: SO26_RATE, disc: disc, price: Math.max(0, base - disc) };
  }

  function syncSeasonOffPrices() {
    if (so26Syncing) return;
    so26Syncing = true;
    try {
      var logged = isLoggedIn();
      var retHref = '/member/login.html?returnUrl=' + encodeURIComponent(location.pathname + location.search);

      /* 1) PDP (#leidu-gm-pdp-member-line + .leidu-pdp-benefit-wrap + .leidu-pdp-total-benefit + #leidu-express-pay-notice) */
      var detail = document.querySelector('.xans-product-detail .infoArea');
      if (detail) {
        var priceSpan = detail.querySelector('#span_product_price_text');
        var base = priceSpan ? (parseInt(priceSpan.dataset.leiduBasePrice || '0', 10) || so26ParseWon(priceSpan.textContent)) : 0;
        if (base >= SO26_MIN_PRICE) {
          var c = so26Calc15(base);
          var sigKey = 'so15:' + base + ':' + (logged ? 1 : 0);

          /* 1a) Unified 1-line row from leidu_benefit_funnel_v2 (#leidu-gm-pdp-member-line) */
          var mLine = document.getElementById('leidu-gm-pdp-member-line');
          if (mLine && (mLine.dataset.so26Sig !== sigKey || (mLine.textContent || '').indexOf('시즌오프') < 0)) {
            mLine.dataset.so26Sig = sigKey;
            var mainTxt = logged
              ? ('윈터 시즌오프 15% 적용가 ' + so26FormatWon(c.price))
              : ('윈터 시즌오프 회원가 ' + so26FormatWon(c.price));
            var subTxt = logged
              ? ('단일 5만 원+ 회원 누구나 15% 자동 할인 (-' + so26FormatWon(c.disc) + ') · 간편결제 가능')
              : '단일 5만 원+ 회원가입 고객 누구나 15% 즉시 할인 · 카카오·네이버 간편가입';
            var rightHtml = logged
              ? '<span class="gm-ml-tag">시즌오프 15%</span>'
              : '<a class="gm-ml-cta" href="' + retHref + '">로그인 · 1초 가입 →</a>';
            mLine.innerHTML =
              '<div class="gm-ml-left"><span class="gm-ml-main">' + mainTxt + '</span><span class="gm-ml-sub">' + subTxt + '</span></div>' +
              rightHtml;
          }

          /* 1b) Member benefit wrap from skin_no=25 (.leidu-pdp-benefit-wrap) */
          var wrap = detail.querySelector('.leidu-pdp-benefit-wrap');
          if (wrap && (wrap.dataset.so26Sig !== sigKey || (wrap.textContent || '').indexOf('시즌오프') < 0)) {
            wrap.dataset.so26Sig = sigKey;
            wrap.innerHTML =
              '<div class="leidu-pdp-mp-main">' +
                '<strong class="leidu-pdp-mp-rate">15%</strong>' +
                '<strong class="leidu-pdp-mp-val">' + so26FormatWon(c.price) + '</strong>' +
                '<span class="leidu-pdp-mp-save">-' + so26FormatWon(c.disc) + ' 즉시 할인</span>' +
                '<span class="leidu-pdp-mp-badge">시즌오프 15%</span>' +
              '</div>' +
              '<div class="leidu-pdp-mp-sub">' + (logged
                ? '공식몰 단독 · 회원 누구나 15% 자동 적용 (카카오페이·네이버페이 간편결제)'
                : '공식몰 단독 · 회원가입 고객 누구나 15% 즉시 할인 · 카카오·네이버 간편가입') + '</div>';
          }

          /* 1c) Total price box (.leidu-pdp-total-benefit) */
          var totalBox = detail.querySelector('.totalPrice');
          var totalEm = totalBox ? (totalBox.querySelector('.total em') || totalBox.querySelector('em')) : null;
          var rawTotal = totalEm ? so26ParseWon(totalEm.textContent) : 0;
          var tb = detail.querySelector('.leidu-pdp-total-benefit');
          if (tb && rawTotal >= SO26_MIN_PRICE) {
            var tc = so26Calc15(rawTotal);
            var tbKey = 'so15tb:' + rawTotal + ':' + (logged ? 1 : 0);
            if (tb.dataset.so26Sig !== tbKey || (tb.textContent || '').indexOf('시즌오프') < 0) {
              tb.dataset.so26Sig = tbKey;
              tb.style.display = 'flex';
              tb.innerHTML =
                '<span class="leidu-pdp-tb-label">' + (logged
                  ? '윈터 시즌오프 15% 즉시할인 적용가 (공식몰 주문서)'
                  : '윈터 시즌오프 회원가 (15% 즉시할인 · 가입 즉시 적용)') + '</span>' +
                '<span class="leidu-pdp-tb-right">' +
                  '<strong class="leidu-pdp-tb-val">' + so26FormatWon(tc.price) + '</strong>' +
                  '<span class="leidu-pdp-tb-save">(-' + so26FormatWon(tc.disc) + ' 할인)</span>' +
                '</span>';
            }
          }

          /* 1d) Express pay notice copy */
          var exp = document.getElementById('leidu-express-pay-notice');
          if (exp && !exp.dataset.so26Patched) {
            exp.dataset.so26Patched = '1';
            exp.innerHTML = '<strong>혜택 결제 안내</strong><span> · 윈터 시즌오프 15% 즉시할인(단일 5만 원↑ · 회원 누구나)은 상단 [바로 구매 / 장바구니] 공식몰 주문서에서 카카오페이·네이버페이 간편결제로 자동 적용됩니다. (비회원 N pay · 톡체크아웃 간편구매 제외)</span>';
          }
        }
      }

      /* 2) Product List & Main Cards (.prdList li) — mounted right AFTER ul.spec so ul.spec > li hiding rules NEVER hide it! */
      var cards = document.querySelectorAll('.prdList li[id^="anchorBoxId_"]');
      if (!cards.length) cards = document.querySelectorAll('.prdList > li');
      for (var i = 0; i < cards.length; i++) {
        var card = cards[i];
        var spec = card.querySelector('.description ul.spec, ul.spec');
        if (!spec || !spec.parentNode) continue;
        var priceLi = spec.querySelector(':scope > li.deco_price, :scope > li.leidu-price-row, :scope > li.leidu-orig-price-muted');
        if (!priceLi) continue;
        var cBase = parseInt(priceLi.dataset.leiduBasePrice || '0', 10);
        if (!cBase) {
          var clone = priceLi.cloneNode(true);
          var strips = clone.querySelectorAll('.title, .leidu-price-badges, .leidu-free-shipping-badge, .leidu-card-fs-badge, .leidu-card-today-badge, .leidu-best-badge, .leidu-gm-rev-chip, .displaynone, #span_product_tax_type_text');
          for (var si = 0; si < strips.length; si++) strips[si].remove();
          cBase = so26ParseWon(clone.textContent);
          if (cBase > 0) priceLi.dataset.leiduBasePrice = String(cBase);
        }
        if (cBase < SO26_MIN_PRICE) continue;

        var cc = so26Calc15(cBase);
        var cKey = 'so15c:' + cBase + ':' + (logged ? 1 : 0);
        if (!priceLi.classList.contains('leidu-so26-orig-muted')) {
          priceLi.classList.add('leidu-so26-orig-muted');
        }

        /* Hide duplicate native sale row if Cafe24 also rendered one on a logged-in card */
        var nativeSales = spec.querySelectorAll(':scope > li.deco_sale_price, :scope > li.deco_member_sale_price, :scope > li.deco_optimum_price, :scope > li.deco_member_optimum_price');
        for (var ns = 0; ns < nativeSales.length; ns++) {
          if (!nativeSales[ns].classList.contains('leidu-so26-hide-native-sale')) {
            nativeSales[ns].classList.add('leidu-so26-hide-native-sale');
          }
        }

        var descBox = spec.parentNode;
        var row = descBox.querySelector(':scope > .leidu-so26-card-row');
        if (!row) {
          row = document.createElement('div');
          row.className = 'leidu-so26-card-row';
          spec.insertAdjacentElement('afterend', row);
        }
        if (row.dataset.so26Sig !== cKey || (row.textContent || '').indexOf('시즌오프') < 0) {
          row.dataset.so26Sig = cKey;
          row.title = '윈터 시즌오프 · 단일 5만 원 이상 전 상품 회원가입 고객 누구나 15% 즉시 할인';
          var saveLabel = logged ? ('시즌오프 -' + so26FormatWon(cc.disc)) : '시즌오프 회원가';
          row.innerHTML =
            '<strong class="so26-rate">15%</strong>' +
            '<strong class="so26-val">' + so26FormatWon(cc.price) + '</strong>' +
            '<span class="so26-save">' + saveLabel + '</span>';
        }
      }

      /* 3) Runway Hero Cards (.leidu-col-price) — sibling .leidu-so26-hero-price avoids skin 12% MutationObserver ping-pong */
      var hPrices = document.querySelectorAll('.leidu-runway-col .leidu-col-price, .leidu-runway-price');
      for (var j = 0; j < hPrices.length; j++) {
        var el = hPrices[j];
        var parentMeta = el.parentNode;
        if (!parentMeta) continue;
        var rawAttr = el.getAttribute('data-raw-price') || '';
        var hBase = so26ParseWon(rawAttr) || parseInt(el.dataset.leiduHeroBase || '0', 10) || (!el.querySelector('.leidu-mbp-wrap') ? so26ParseWon(el.textContent) : 0);
        var sib = parentMeta.querySelector(':scope > .leidu-so26-hero-price');
        if (hBase < SO26_MIN_PRICE) {
          if (el.classList.contains('leidu-so26-hero-replaced')) el.classList.remove('leidu-so26-hero-replaced');
          if (sib) sib.remove();
          continue;
        }
        if (!el.classList.contains('leidu-so26-hero-replaced')) el.classList.add('leidu-so26-hero-replaced');
        if (!sib) {
          sib = document.createElement('span');
          sib.className = 'leidu-so26-hero-price';
          el.insertAdjacentElement('afterend', sib);
        }
        var hc = so26Calc15(hBase);
        var hKey = 'so15h:' + hBase + ':' + (logged ? 1 : 0);
        if (sib.dataset.so26Sig !== hKey) {
          sib.dataset.so26Sig = hKey;
          var hSave = logged ? ('-' + so26FormatWon(hc.disc) + ' 시즌오프') : '회원 15%';
          sib.innerHTML =
            '<span class="so26-hw">' +
              '<span class="so26-ho">' + so26FormatWon(hc.base) + '</span>' +
              '<span class="so26-hr">' +
                '<strong class="so26-hr-rate">15%</strong>' +
                '<strong class="so26-hr-val">' + so26FormatWon(hc.price) + '</strong>' +
                '<span class="so26-hr-tag">' + hSave + '</span>' +
                '<em>→</em>' +
              '</span>' +
            '</span>';
        }
      }
    } finally {
      so26Syncing = false;
    }
  }

  function schedulePriceSync() {
    if (so26Timer) return;
    so26Timer = setTimeout(function () {
      so26Timer = null;
      syncSeasonOffPrices();
    }, 60);
  }

  function boot() {
    ensureStyle();
    if (isMainPage() || PREVIEW) {
      mountPromoBar();
      openPopup(false);
    }
    syncSeasonOffPrices();
    setTimeout(syncSeasonOffPrices, 350);
    setTimeout(syncSeasonOffPrices, 1000);
    setTimeout(syncSeasonOffPrices, 2200);
    if (typeof MutationObserver !== 'undefined') {
      var targets = document.querySelectorAll('.xans-product-detail .infoArea, .prdList, .leidu-runway-4split, #leidu-gm-pdp-member-line');
      for (var k = 0; k < targets.length; k++) {
        new MutationObserver(function (muts) {
          for (var m = 0; m < muts.length; m++) {
            var t = muts[m].target;
            if (t && t.closest && (t.closest('.leidu-so26-hero-price') || t.closest('.leidu-so26-card-row'))) continue;
            schedulePriceSync();
            break;
          }
        }).observe(targets[k], { childList: true, subtree: true, attributes: true, attributeFilter: ['data-raw-price', 'href'] });
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
  window.addEventListener('load', function () {
    if (isMainPage() || PREVIEW) mountPromoBar();
    syncSeasonOffPrices();
  });
})();
