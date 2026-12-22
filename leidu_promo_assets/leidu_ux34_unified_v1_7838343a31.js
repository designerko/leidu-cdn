/*
 * LEIDU Unified Own-Mall UX 3 & 4 + B&W Login (KR shop_no=1 + TW shop_no=7)
 * Audit-hardened production build (all 13 adversarial audit checks resolved).
 */
(function () {
  'use strict';
  if (window.__leiduUx34UnifiedLoaded) return;
  window.__leiduUx34UnifiedLoaded = true;

  var isTw = /(^|\.)tw\.leidu\.co\.kr$/i.test(location.hostname) || /^\/shop7(\/|$)/.test(location.pathname);
  var FONT = isTw
    ? '"Noto Sans TC","PingFang TC","Microsoft JhengHei",-apple-system,BlinkMacSystemFont,sans-serif'
    : '"Pretendard",-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Noto Sans KR",sans-serif';

  var FREE_SHIP_MIN = isTw ? 2500 : 30000;
  var PROMO_MIN = isTw ? 1000 : 50000;
  var PAY_MEM_KEY = 'leidu_ux34_last_paymethod_' + (isTw ? 'tw' : 'kr') + '_v1';

  var TXT = isTw ? {
    choose: '',
    clickAdd: '',
    firstChoose: function (p) { return '請先選擇' + p; },
    today: '今日出貨',
    soldout: '售完',
    legend: '標記選項於平日 16:00 前完成付款即享今日出貨。',
    adding: '正在加入購物車...',
    addedTitle: function (n) { return '已加入購物車 <strong>(' + n + ')</strong>'; },
    freeShipOk: '<strong>✓ 已享免運優惠</strong>',
    freeShipMore: function (diff) { return '<strong>再湊 ' + diff + '</strong> 即享免運'; },
    freeShipDefault: '滿 NT$2,500 免運',
    drawerPromo: function () { return '<span class="is-disc">會員享 5%~10% 折抵</span>'; },
    drawerCheckout: '立即前往結帳 →',
    drawerContinue: '繼續購物',
    drawerCart: '查看購物車',
    drawerDelAria: '移除此商品',
    drawerEmptied: '已從購物車移除',
    stickyCart: '加入購物車',
    stickyBuy: '立即購買',
    basketPay: function (amt) { return amt ? (amt + ' 立即結帳') : '立即結帳'; },
    guestNudge: function () {
      return '<span>免費註冊 / 登入會員，結帳滿 NT$1,000 即享 <strong>5%~10% 專屬折抵</strong></span>' +
        '<a href="/member/login.html?returnUrl=' + encodeURIComponent(location.pathname + location.search) + '">立即登入 →</a>';
    },
    prodCount: function (n, p, amt) {
      return '共 ' + n + ' 件' + (p ? ' · ' + p : '') + (amt >= FREE_SHIP_MIN ? ' · 免運' : '');
    },
    btnDetail: '查看明細',
    btnEdit: '變更',
    agreeReq: '同意所有必填結帳條款',
    viewTerms: '查看條款',
    agreeWarn: '請先勾選同意必填結帳條款',
    payFallback: '前往付款',
    qtyLabel: '數量：'
  } : {
    choose: '',
    clickAdd: '',
    firstChoose: function (p) { return p + '을 먼저 선택해 주세요'; },
    today: '오늘출발',
    soldout: '품절',
    legend: '표시 옵션은 오후 4시 전 주문 시 오늘출발(당일 출고) 대상입니다.',
    adding: '장바구니에 담는 중...',
    addedTitle: function (n) { return '장바구니에 담았습니다 <strong>(' + n + ')</strong>'; },
    freeShipOk: '<strong>✓ 무료배송 적용</strong>',
    freeShipMore: function (diff) { return '<strong>' + diff + '</strong> 더 담으면 무료배송'; },
    freeShipDefault: '3만원 이상 무료배송',
    drawerPromo: function (amt, allEligible50k) {
      if (amt <= 0) return '';
      if (allEligible50k && amt >= PROMO_MIN) {
        return '<span class="is-disc">회원 15% ' + formatMoney(Math.round(amt * 0.85)) + '</span>';
      }
      return amt >= 40000 ? '<span class="is-disc">단일 5만↑ 15% · 등급 12~15%</span>' : '';
    },
    drawerCheckout: '지금 바로 결제하기 →',
    drawerContinue: '계속 쇼핑하기',
    drawerCart: '장바구니 보기',
    drawerDelAria: '상품 삭제',
    drawerEmptied: '장바구니에서 삭제했습니다',
    stickyCart: '장바구니',
    stickyBuy: '구매하기',
    basketPay: function (amt) { return amt ? (amt + ' 결제하기') : '전체 상품 결제하기'; },
    guestNudge: function (amt) {
      var disc = formatMoney(Math.round(amt * 0.15));
      return '<span>카카오·네이버 1초 로그인 시 <strong>시즌오프 15% (-' + disc + ')</strong> 즉시 할인</span>' +
        '<a href="/member/login.html?returnUrl=' + encodeURIComponent(location.pathname + location.search) + '">1초 로그인 →</a>';
    },
    prodCount: function (n, p, amt) {
      return '총 ' + n + '건' + (p ? ' · ' + p : '') + (amt >= FREE_SHIP_MIN ? ' · 무료배송' : '');
    },
    btnDetail: '상세보기',
    btnEdit: '변경',
    agreeReq: '결제 진행 필수 약관 모두 동의',
    viewTerms: '약관 보기',
    agreeWarn: '결제 필수 약관에 동의해 주세요',
    payFallback: '결제하기',
    qtyLabel: '수량 : '
  };

  var TW_TITLE_MAP = { '색상': '顏色', '컬러': '顏色', '사이즈': '尺寸', '옵션': '選項' };
  var TW_OPT_FALLBACK = { '프리': 'FREE', '단품': '單一尺寸', '기본': '標準', '롱': '長版', '숏': '短版', '기모': '刷毛' };

  function safeTitle(raw) {
    var t = String(raw || '').trim();
    if (!isTw) return t || '옵션';
    if (TW_TITLE_MAP[t]) return TW_TITLE_MAP[t];
    if (/[가-힣]/.test(t)) return '選項';
    return t || '選項';
  }
  function parseMoney(txt) {
    var m = String(txt || '').match(/\d[\d,]*/);
    return m ? (parseInt(m[0].replace(/,/g, ''), 10) || 0) : 0;
  }
  function formatMoney(n) {
    var s = Math.round(Number(n) || 0).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return isTw ? ('NT$' + s) : (s + '원');
  }
  function decodeUni(s) {
    return String(s || '').replace(/\\u([0-9a-f]{4})/gi, function (_, h) {
      return String.fromCharCode(parseInt(h, 16));
    });
  }
  function isLoggedIn() {
    var c = window.CAPP_ASYNC_METHODS || {};
    if (typeof c.IS_LOGIN === 'boolean') return c.IS_LOGIN;
    if (document.documentElement.classList.contains('leidu-is-member')) return true;
    return !!document.querySelector('.xans-layout-statelogon');
  }
  function triggerSelectChange(sel, val) {
    sel.value = val;
    if (window.jQuery) {
      window.jQuery(sel).val(val).trigger('change');
    } else {
      sel.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }
  function visibleText(el) {
    if (!el) return '';
    var clone = el.cloneNode(true);
    clone.querySelectorAll('.displaynone, [hidden], [style*="display: none"], [style*="display:none"]').forEach(function (n) { n.remove(); });
    return (clone.textContent || '').replace(/\s+/g, ' ').trim();
  }
  function hideToast() {
    var el = document.getElementById('leidu-ux34-toast');
    if (el) { clearTimeout(el.__t); el.classList.remove('is-show'); }
  }
  function showToast(msg) {
    var el = document.getElementById('leidu-ux34-toast');
    if (!el) {
      el = document.createElement('div');
      el.id = 'leidu-ux34-toast';
      el.setAttribute('role', 'status');
      document.body.appendChild(el);
    }
    el.textContent = msg;
    el.classList.add('is-show');
    clearTimeout(el.__t);
    el.__t = setTimeout(function () { el.classList.remove('is-show'); }, 2200);
  }

  function injectCss() {
    var existing = document.getElementById('leidu-ux34-style');
    if (existing) {
      (document.head || document.documentElement).appendChild(existing);
      return;
    }
    var css = [
      '#leidu-ux34-toast{position:fixed;left:50%;bottom:92px;transform:translate(-50%,10px);z-index:2147483000;background:#111111;color:#FFFFFF;font-family:' + FONT + ';font-size:12.5px;font-weight:500;padding:10px 18px;letter-spacing:-0.01em;opacity:0;pointer-events:none;transition:opacity .16s ease,transform .16s ease;white-space:nowrap;box-shadow:0 8px 24px rgba(0,0,0,.22)}',
      'html.leidu-ux34-orderform #leidu-ux34-toast{bottom:136px}',
      '#leidu-ux34-toast.is-show{opacity:1;transform:translate(-50%,0)}',

      /* PART 1: PDP EXPOSED OPTION CHIPS */
      'html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active{border:0!important;margin:14px 0 8px!important;width:100%!important;table-layout:fixed!important}',
      'html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active tbody{display:block!important;width:100%!important}',
      'html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active tbody tr:not(.displaynone):not(.leidu-single-choice-row){display:block!important;width:100%!important;margin:0 0 14px!important;padding:0!important;border:0!important}',
      'html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active tbody tr.leidu-ux34-row-enhanced > th{display:none!important;height:0!important;padding:0!important;margin:0!important;overflow:hidden!important}',
      'html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active tbody tr.leidu-ux34-row-enhanced > td{display:block!important;width:100%!important;padding:0!important;border:0!important}',
      '@media(max-width:1024px){html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active tbody tr.leidu-ux34-row-enhanced > th{display:none!important}}',
      'html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active tr.leidu-ux34-row-enhanced select[product_type="product_option"]{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important;overflow:hidden!important}',
      'html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active tr.leidu-ux34-row-enhanced .leidu-option-picker{display:none!important}',
      'html body #contents .xans-product-detail .infoArea table.xans-product-option.leidu-ux34-chips-active tr.leidu-ux34-row-enhanced p.value{display:none!important}',

      '.leidu-ux34-opt-group{font-family:' + FONT + ';padding:0;transition:box-shadow .2s ease}',
      '.leidu-ux34-opt-group.is-nudge{animation:leiduUx34Shake .36s ease;outline:1.5px solid #111111;outline-offset:6px}',
      '@keyframes leiduUx34Shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}',
      '.leidu-ux34-opt-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:8px}',
      '.leidu-ux34-opt-label{font-size:12px!important;font-weight:700!important;color:#111111!important;letter-spacing:-0.01em}',
      '.leidu-ux34-opt-status{font-size:11.5px!important;font-weight:500!important;color:#767676!important}',
      '.leidu-ux34-opt-status.is-chosen{color:#111111!important;font-weight:600!important}',
      '.leidu-ux34-opt-grid{display:flex;flex-wrap:wrap;gap:7px}',
      'html body #contents .leidu-ux34-chip{appearance:none;-webkit-appearance:none;position:relative;display:inline-flex!important;align-items:center!important;justify-content:center!important;gap:5px!important;min-height:40px!important;min-width:56px!important;padding:7px 14px!important;border:1px solid #DCDCDC!important;border-radius:0!important;background:#FFFFFF!important;color:#111111!important;font-family:' + FONT + '!important;font-size:12.5px!important;font-weight:500!important;line-height:1.25!important;letter-spacing:-0.01em!important;cursor:pointer;box-sizing:border-box;transition:border-color .14s ease,background-color .14s ease,color .14s ease;-webkit-tap-highlight-color:transparent}',
      'html body #contents .leidu-ux34-chip > span{color:inherit!important;font-size:inherit!important;font-weight:inherit!important;line-height:inherit!important}',
      'html body #contents .leidu-ux34-chip:hover:not(:disabled){border-color:#111111!important}',
      'html body #contents .leidu-ux34-chip.is-selected{border-color:#111111!important;background:#111111!important;color:#FFFFFF!important;font-weight:600!important}',
      'html body #contents .leidu-ux34-chip.is-selected > span{color:#FFFFFF!important}',
      'html body #contents .leidu-ux34-chip.is-in-cart:not(.is-selected){border-color:#111111!important;background:#F5F5F5!important;color:#111111!important;font-weight:600!important}',
      'html body #contents .leidu-ux34-chip.is-pending{border-style:dashed!important;border-color:#D8D8D8!important;background:#FAFAFA!important;color:#8E8E8E!important}',
      'html body #contents .leidu-ux34-chip.is-soldout,html body #contents .leidu-ux34-chip:disabled{border-color:#EFEFEF!important;background:#FAFAFA!important;color:#BDBDBD!important;cursor:not-allowed!important;text-decoration:line-through!important}',
      'html body #contents .leidu-ux34-chip .leidu-ux34-chip-today{display:inline-flex!important;align-items:center!important;gap:3px!important;font-size:10px!important;font-weight:600!important;padding:2px 6px!important;background:#EFEFEF!important;color:#111111!important;letter-spacing:-0.02em!important;text-decoration:none!important}',
      'html body #contents .leidu-ux34-chip.is-selected .leidu-ux34-chip-today{background:rgba(255,255,255,.22)!important;color:#FFFFFF!important}',
      'html body #contents .leidu-ux34-chip .leidu-ux34-chip-dot{display:inline-block!important;width:5px!important;height:5px!important;border-radius:50%!important;background:#111111!important;flex:none!important}',
      'html body #contents .leidu-ux34-chip.is-selected .leidu-ux34-chip-dot{background:#FFFFFF!important}',
      'html body #contents .leidu-ux34-chip .leidu-ux34-chip-sold{font-size:10px!important;font-weight:500!important;color:#A8A8A8!important;text-decoration:none!important;margin-left:2px!important}',
      'html body #contents .leidu-ux34-chip .leidu-ux34-chip-extra{font-size:11px!important;font-weight:400!important;opacity:.82}',
      '.leidu-ux34-legend{display:flex;align-items:center;gap:6px;margin:0 0 12px;font-family:' + FONT + ';font-size:11px;color:#767676}',
      '.leidu-ux34-legend-dot{width:5px;height:5px;border-radius:50%;background:#111111;display:inline-block;flex:none}',
      'html body #contents .xans-product-detail #totalProducts td.right,html body #contents .xans-product-detail #totalProducts tr.option_product td:last-child{white-space:nowrap!important;width:auto!important;min-width:86px!important;padding-right:4px!important;text-align:right!important}',

      /* Clean PDP Action Hierarchy */
      'html body #contents .xans-product-detail .infoArea .xans-product-action.fixedActionButton > .gColumn button.leidu-inquiry-button[aria-controls]{display:none!important}',
      'html body #contents .xans-product-detail .infoArea .xans-product-action.fixedActionButton > .gColumn{display:flex!important;flex-direction:column!important;gap:8px!important;margin-top:12px!important}',
      'html body #contents .xans-product-detail .infoArea .xans-product-action.fixedActionButton > .gColumn a.btn_buy:not(.displaynone){order:1!important;height:50px!important;min-height:50px!important;font-size:13.5px!important;font-weight:600!important;letter-spacing:0.01em!important}',
      'html body #contents .xans-product-detail .infoArea .xans-product-action.fixedActionButton > .gColumn a.btn_cart:not(.displaynone){order:2!important;height:46px!important;min-height:46px!important;font-size:13px!important;font-weight:500!important}',

      /* 29CM / Musinsa Mobile Sticky Buy Bar */
      '#leidu-ux34-mo-sticky-pdp{position:fixed;left:0;right:0;bottom:0;z-index:950;background:#FFFFFF;border-top:1px solid #111111;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));display:none;grid-template-columns:1fr 1.65fr;gap:8px;box-shadow:0 -6px 24px rgba(0,0,0,.09);font-family:' + FONT + ';box-sizing:border-box}',
      '@media(max-width:1023px){body.leidu-ux34-mo-sticky-on #leidu-ux34-mo-sticky-pdp{display:grid}body.leidu-ux34-mo-sticky-on #leidu-pwa-chip{display:none!important}body.leidu-ux34-mo-sticky-on #leidu-floating-chat-btn{bottom:78px!important}}',
      '#leidu-ux34-mo-sticky-pdp button{height:48px;border-radius:0;font-family:' + FONT + ';font-size:13.5px;font-weight:600;letter-spacing:0.01em;cursor:pointer;display:flex;align-items:center;justify-content:center;box-sizing:border-box;-webkit-tap-highlight-color:transparent}',
      '#leidu-ux34-mo-sticky-pdp .is-cart{background:#FFFFFF;border:1px solid #111111;color:#111111}',
      '#leidu-ux34-mo-sticky-pdp .is-buy{background:#111111;border:1px solid #111111;color:#FFFFFF}',

      /* PART 2A: PDP QUICK CART SLIDE DRAWER (Audit #5: respect display:none on close!) */
      'body.leidu-ux34-drawer-open{overflow:hidden!important}',
      '.xans-order-layerbasketpackage.ec-base-layer-area:not(.displaynone):not([style*="display: none"]):not([style*="display:none"]){position:fixed!important;inset:0!important;z-index:2147482000!important;background:rgba(0,0,0,.46)!important;display:flex!important;align-items:flex-end!important;justify-content:center!important;padding:0!important;margin:0!important;animation:leiduUx34FadeIn .18s ease}',
      '@keyframes leiduUx34FadeIn{from{opacity:0}to{opacity:1}}',
      '@keyframes leiduUx34SlideUp{from{transform:translateY(32px);opacity:.6}to{transform:translateY(0);opacity:1}}',
      '@keyframes leiduUx34SlideLeft{from{transform:translateX(36px);opacity:.6}to{transform:translateX(0);opacity:1}}',
      '.xans-order-layerbasketpackage.ec-base-layer-area .ec-base-layer.typeModal{position:relative!important;inset:auto!important;transform:none!important;width:100%!important;max-width:480px!important;margin:0!important;border:0!important;border-radius:0!important;background:#FFFFFF!important;box-shadow:0 -12px 40px rgba(0,0,0,.22)!important;overflow:hidden!important;font-family:' + FONT + '!important;animation:leiduUx34SlideUp .22s cubic-bezier(.22,1,.36,1)}',
      '@media(min-width:768px){.xans-order-layerbasketpackage.ec-base-layer-area:not(.displaynone):not([style*="display: none"]):not([style*="display:none"]){align-items:stretch!important;justify-content:flex-end!important}.xans-order-layerbasketpackage.ec-base-layer-area .ec-base-layer.typeModal{width:420px!important;max-width:420px!important;height:100%!important;display:flex!important;flex-direction:column!important;box-shadow:-12px 0 40px rgba(0,0,0,.18)!important;animation:leiduUx34SlideLeft .22s cubic-bezier(.22,1,.36,1)}}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket.content{padding:0!important;flex:1 1 auto!important;overflow-y:auto!important;max-height:58vh!important}',
      '@media(min-width:768px){.xans-order-layerbasketpackage .xans-order-layerbasket.content{max-height:none!important}}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket .totalCount{height:56px!important;margin:0!important;padding:0 56px 0 20px!important;border-bottom:1px solid #EAEAEA!important;font-size:14.5px!important;font-weight:600!important;color:#111111!important;letter-spacing:-0.01em!important}',
      '.xans-order-layerbasketpackage .ec-base-layer .close{top:6px!important;right:8px!important;width:44px!important;height:44px!important;display:flex!important;align-items:center!important;justify-content:center!important}',
      '.xans-order-layerbasketpackage .ec-base-layer .close img{width:14px!important;height:14px!important}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket ul.prdList{padding:18px 20px!important;margin:0!important;display:block!important;width:100%!important;box-sizing:border-box!important}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket ul.prdList li.item{position:relative!important;display:block!important;width:100%!important;padding:0 0 14px!important;margin:0 0 14px!important;border:0!important;border-bottom:1px solid #F1F1F1!important;float:none!important;transition:opacity .18s ease}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket ul.prdList li.item:last-child{border-bottom:0!important;padding-bottom:0!important;margin-bottom:0!important}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket ul.prdList li.item.is-removing{opacity:.35!important;pointer-events:none!important}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket ul.prdList li.item .box{display:flex!important;flex-direction:row!important;align-items:flex-start!important;gap:14px!important;width:100%!important;margin:0!important;padding-right:30px!important;box-sizing:border-box!important;text-align:left!important}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket ul.prdList li.item .box > a{flex:none!important;display:block!important}',
      '.xans-order-layerbasketpackage .xans-order-layerbasket ul.prdList .thumb{width:84px!important;height:104px!important;object-fit:cover!important;flex:none!important}',
      '.leidu-ux34-drawer-del{position:absolute!important;top:-2px!important;right:-4px!important;width:32px!important;height:32px!important;border:0!important;background:transparent!important;color:#888888!important;font-size:18px!important;font-weight:400!important;line-height:1!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;-webkit-tap-highlight-color:transparent}',
      '.leidu-ux34-drawer-del:hover{color:#111111!important}',
      '.xans-order-layerbasketpackage .ec-base-paginate{display:none!important}',
      '.leidu-ux34-drawer-meta{flex:1!important;min-width:0!important;display:flex!important;flex-direction:column!important;gap:3px!important}',
      '.leidu-ux34-drawer-shipbar{margin:0 20px 14px;padding:11px 13px;background:#F7F7F7;border:1px solid #EBEBEB;font-size:12px;color:#111111;line-height:1.45;display:flex;align-items:center;justify-content:space-between;gap:8px}',
      '.leidu-ux34-drawer-shipbar strong{font-weight:700}',
      '.leidu-ux34-drawer-shipbar .is-disc{color:#B82A14;font-weight:700;white-space:nowrap}',
      '.xans-order-layerbasketpackage .ec-base-button{display:flex!important;flex-direction:column!important;gap:8px!important;padding:14px 20px calc(16px + env(safe-area-inset-bottom,0px))!important;margin:0!important;border-top:1px solid #EAEAEA!important;background:#FFFFFF!important}',
      '.xans-order-layerbasketpackage .ec-base-button a{width:100%!important;max-width:100%!important;margin:0!important;border-radius:0!important;box-sizing:border-box!important;display:flex!important;align-items:center!important;justify-content:center!important;text-decoration:none!important;font-family:' + FONT + '!important}',
      '.xans-order-layerbasketpackage .ec-base-button a.btnSubmitFix{order:1!important;height:52px!important;background:#111111!important;border:1px solid #111111!important;color:#FFFFFF!important;font-size:14px!important;font-weight:600!important;letter-spacing:0.01em!important}',
      '.xans-order-layerbasketpackage .ec-base-button .leidu-ux34-drawer-subrow{order:2!important;display:grid!important;grid-template-columns:1fr 1fr!important;gap:8px!important;width:100%!important}',
      '.xans-order-layerbasketpackage .ec-base-button .leidu-ux34-drawer-subrow a{height:42px!important;background:#FFFFFF!important;border:1px solid #DCDCDC!important;color:#111111!important;font-size:12.5px!important;font-weight:500!important}',

      /* PART 2B: BASKET PAGE (/order/basket.html) — Ultra-clean editorial minimalism (KR & TW) */
      'html.leidu-ux34-basket.leidu-ux34-has-items body{padding-bottom:130px!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage .ec-base-tab.leidu-ux34-hide-tabbar{display:none!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage .ec-base-tab ul.menu li.leidu-ux34-hide-empty-tab{display:none!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage .btn_box,html.leidu-ux34-basket a[onclick*="estimatePrint"]{display:none!important}',
      'html.leidu-ux34-basket .xans-order-basketguide,html.leidu-ux34-basket .ec-base-help.xans-order-basketguide{display:none!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage .xans-order-selectorder,html.leidu-ux34-basket .xans-order-basketpackage .orderListArea > .title,html.leidu-ux34-basket .xans-order-basketpackage p.orderStep{display:none!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage .xans-order-list tr.xans-record- input[id^="basket_chk_id_"]{position:absolute!important;width:1px!important;height:1px!important;opacity:0!important;pointer-events:none!important;margin:0!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage .xans-order-list tr.xans-record- > td:first-child:has(input[id^="basket_chk_id_"]){display:none!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage .orderListArea colgroup col:first-child{display:none!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage .xans-order-list tr.xans-record- td.button > a,html.leidu-ux34-basket .xans-order-basketpackage .xans-order-list tr.xans-record- td.button > button:not(.leidu-ux34-basket-del){display:none!important}',
      '@media(max-width:1023px){html.leidu-ux34-basket .xans-order-basketpackage .xans-order-list tr.xans-record- td.button{display:none!important}}',
      'html.leidu-ux34-basket .xans-order-basketpackage .selectAll,html.leidu-ux34-basket .xans-order-basketpackage .ctrlAll,html.leidu-ux34-basket .xans-order-basketpackage .orderListArea thead{display:none!important}',
      'html.leidu-ux34-basket #leidu-pwa-chip,html.leidu-ux34-orderform #leidu-pwa-chip,html.leidu-ux34-basket #leidu-floating-chat-btn,html.leidu-ux34-orderform #leidu-floating-chat-btn{display:none!important}',
      '@media(max-width:1023px){html.leidu-ux34-basket.leidu-ux34-has-items body #contents #orderFixArea:not(.displaynone):not([style*="display: none"]){display:flex!important;align-items:center!important;background:#FFFFFF!important;border-top:1px solid #111111!important;padding:10px 16px calc(12px + env(safe-area-inset-bottom,0px))!important;box-shadow:0 -6px 24px rgba(0,0,0,.08)!important;z-index:9990!important;height:auto!important;box-sizing:border-box!important}}',
      '@media(min-width:1024px){html.leidu-ux34-basket.leidu-ux34-has-items body #contents #orderFixArea:not(.leidu-never){display:none!important}}',
      'html.leidu-ux34-basket.leidu-ux34-has-items body #contents #orderFixArea .ec-base-button.gColumn{display:flex!important;width:100%!important;margin:0!important;padding:0!important;gap:0!important}',
      'html.leidu-ux34-basket body .xans-order-basketpackage .xans-order-totalorder a[onclick*="orderSelectBasket"],html.leidu-ux34-basket body #orderFixItem a[onclick*="orderSelectBasket"],html.leidu-ux34-basket body #orderFixArea a[onclick*="orderSelectBasket"]{display:none!important}',
      'html.leidu-ux34-basket.leidu-ux34-has-items body #contents #orderFixArea .ec-base-button.gColumn a[onclick*="orderAll"],html.leidu-ux34-basket.leidu-ux34-has-items body #contents .xans-order-totalorder a[onclick*="orderAll"]{width:100%!important;max-width:100%!important;flex:1 1 100%!important;height:52px!important;line-height:52px!important;background:#111111!important;border:1px solid #111111!important;border-radius:0!important;color:#FFFFFF!important;font-family:' + FONT + '!important;font-size:14.5px!important;font-weight:700!important;letter-spacing:0.01em!important;display:flex!important;align-items:center!important;justify-content:center!important;margin:0!important;padding:0 16px!important;box-sizing:border-box!important}',
      'html.leidu-ux34-basket.leidu-ux34-tw.leidu-ux34-has-items body #contents .xans-order-totalorder.ec-base-button:not(.displaynone):not([style*="display: none"]){position:fixed!important;left:0!important;right:0!important;bottom:0!important;z-index:9990!important;background:#FFFFFF!important;border-top:1px solid #111111!important;padding:10px 16px calc(12px + env(safe-area-inset-bottom,0px))!important;margin:0!important;display:flex!important;align-items:center!important;box-shadow:0 -6px 24px rgba(0,0,0,.08)!important;box-sizing:border-box!important}',
      'html.leidu-ux34-basket.leidu-ux34-tw.leidu-ux34-has-items body #contents .xans-order-totalorder.ec-base-button span.gRight{display:none!important}',
      'html.leidu-ux34-basket .xans-order-basketpackage tr.xans-record-.is-removing{opacity:.35!important;pointer-events:none!important;transition:opacity .16s ease}',
      'html.leidu-ux34-basket .leidu-ux34-basket-del{position:absolute!important;top:12px!important;right:-4px!important;width:36px!important;height:36px!important;border:0!important;background:transparent!important;color:#888888!important;font-size:21px!important;font-weight:300!important;line-height:1!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;z-index:5!important;-webkit-tap-highlight-color:transparent}',
      'html.leidu-ux34-basket .leidu-ux34-basket-del:hover{color:#111111!important}',
      '@media(max-width:1023px){html.leidu-ux34-basket:not(.leidu-ux34-tw) body #contents .xans-order-basketpackage .xans-order-list tr.xans-record-{position:relative!important;display:grid!important;grid-template-columns:100px minmax(0,1fr)!important;column-gap:14px!important;row-gap:0!important;align-items:start!important;padding:18px 0!important;border-bottom:1px solid #EFEFEF!important}html.leidu-ux34-basket:not(.leidu-ux34-tw) body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td.thumb{grid-column:1!important;grid-row:1 / span 3!important;width:100px!important;max-width:100px!important;padding:0!important;margin:0!important;float:none!important;box-sizing:border-box!important;overflow:hidden!important}html.leidu-ux34-basket:not(.leidu-ux34-tw) body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td.thumb img{width:100px!important;max-width:100px!important;height:auto!important;display:block!important}html.leidu-ux34-basket:not(.leidu-ux34-tw) body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td.left{grid-column:2!important;grid-row:1!important;width:auto!important;padding:0 34px 8px 0!important;margin:0!important;float:none!important}html.leidu-ux34-basket:not(.leidu-ux34-tw) body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td:nth-child(5){grid-column:2!important;grid-row:2!important;width:auto!important;padding:8px 0 6px!important;margin:0!important;float:none!important;text-align:left!important;border-top:1px solid #F2F2F2!important;font-weight:600!important}html.leidu-ux34-basket:not(.leidu-ux34-tw) body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td.right{grid-column:2!important;grid-row:3!important;width:auto!important;padding:6px 0 0!important;margin:0!important;float:none!important;text-align:left!important}html.leidu-ux34-basket.leidu-ux34-tw body #contents .xans-order-basketpackage .xans-order-list tr.xans-record-{position:relative!important;display:grid!important;grid-template-columns:100px minmax(0,1fr)!important;column-gap:14px!important;row-gap:0!important;align-items:start!important;padding:18px 0!important;border-bottom:1px solid #EFEFEF!important}html.leidu-ux34-basket.leidu-ux34-tw body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td.thumb{grid-column:1!important;grid-row:1 / span 3!important;width:100px!important;max-width:100px!important;padding:0!important;margin:0!important;float:none!important;box-sizing:border-box!important;overflow:hidden!important}html.leidu-ux34-basket.leidu-ux34-tw body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td.thumb img{width:100px!important;max-width:100px!important;height:auto!important;display:block!important}html.leidu-ux34-basket.leidu-ux34-tw body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td.left{grid-column:2!important;grid-row:1!important;width:auto!important;padding:0 34px 6px 0!important;margin:0!important;float:none!important;text-align:left!important}html.leidu-ux34-basket.leidu-ux34-tw body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td:nth-child(5){grid-column:2!important;grid-row:2!important;width:auto!important;padding:6px 0!important;margin:0!important;float:none!important;text-align:left!important;font-size:14px!important;font-weight:700!important;color:#111111!important}html.leidu-ux34-basket.leidu-ux34-tw body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td:nth-child(4){grid-column:2!important;grid-row:3!important;width:auto!important;padding:6px 0 0!important;margin:0!important;float:none!important;text-align:left!important}html.leidu-ux34-basket.leidu-ux34-tw body #contents .xans-order-basketpackage .xans-order-list tr.xans-record- > td:nth-child(6){display:none!important}}',
      '@media(min-width:1024px){html.leidu-ux34-basket body #contents #orderFixArea{display:none!important}html.leidu-ux34-basket.leidu-ux34-tw.leidu-ux34-has-items body #contents .xans-order-totalorder.ec-base-button{position:static!important;border-top:0!important;box-shadow:none!important;padding:16px 0!important}html.leidu-ux34-basket .leidu-ux34-basket-del{position:static!important;margin:0 auto!important}}',

      /* PART 2C: ORDERFORM ONE-SCREEN CHECKOUT */
      'html.leidu-ux34-orderform body{padding-bottom:140px!important}',
      '@media(min-width:960px){#leidu-ux34-sticky-paybar{display:none!important}html.leidu-ux34-orderform body{padding-bottom:60px!important}}',
      '.leidu-ux34-summary-card{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;padding:14px 16px!important;background:#F8F8F8!important;border:1px solid #E5E5E5!important;margin:6px 0 4px!important;font-family:' + FONT + '!important}',
      '.leidu-ux34-summary-main{min-width:0;flex:1}',
      '.leidu-ux34-summary-title{font-size:13px;font-weight:700;color:#111111;margin-bottom:3px;line-height:1.4}',
      '.leidu-ux34-summary-sub{font-size:12px;color:#555555;line-height:1.45;word-break:keep-all}',
      '.leidu-ux34-summary-btn{flex:none;height:34px;padding:0 12px;border:1px solid #111111;background:#FFFFFF;color:#111111;font-family:' + FONT + ';font-size:12px;font-weight:600;cursor:pointer;white-space:nowrap}',
      'html body#userStyle #mCafe24Order #ec-jigsaw-area-shippingInfo.leidu-ux34-collapsed > .contents > *:not(.leidu-ux34-summary-card){display:none!important}',
      'html body#userStyle #mCafe24Order #ec-jigsaw-area-orderProduct.leidu-ux34-collapsed > .contents > *:not(.leidu-ux34-summary-card){display:none!important}',
      'html body#userStyle #mCafe24Order .ec-base-fold.leidu-ux34-collapsed{margin-bottom:20px!important}',
      'html body#userStyle #mCafe24Order .leftGroup > #leidu-ux34-guest-of-nudge{display:flex!important;align-items:center!important;justify-content:space-between!important;gap:12px!important;padding:12px 14px!important;margin:0 0 18px!important;background:#F7F7F7!important;border:1px solid #111111!important;color:#111111!important;font-family:' + FONT + '!important;font-size:12px!important;line-height:1.45!important}',
      'html body#userStyle #mCafe24Order .leftGroup > #leidu-ux34-guest-of-nudge strong{color:#B82A14!important;font-weight:700!important}',
      'html body#userStyle #mCafe24Order .leftGroup > #leidu-ux34-guest-of-nudge a{flex:none!important;padding:7px 12px!important;background:#111111!important;color:#FFFFFF!important;font-size:11.5px!important;font-weight:600!important;text-decoration:none!important;white-space:nowrap!important}',
      '#leidu-ux34-sticky-paybar{position:fixed;left:0;right:0;bottom:0;z-index:90;background:#FFFFFF;border-top:1px solid #111111;padding:10px 16px calc(12px + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 24px rgba(0,0,0,.1);font-family:' + FONT + ';box-sizing:border-box}',
      '#leidu-ux34-sticky-paybar .leidu-ux34-sp-inner{max-width:1180px;margin:0 auto;display:flex;flex-direction:column;gap:8px}',
      '.leidu-ux34-sp-agree{display:flex;align-items:center;justify-content:space-between;gap:8px;padding:4px 2px;transition:background-color .2s ease}',
      '.leidu-ux34-sp-agree.is-warn{background:#FFF4F2;outline:1.5px solid #C62F17;padding:6px 8px}',
      '.leidu-ux34-sp-label{display:flex;align-items:center;gap:8px;cursor:pointer;font-size:12.5px;font-weight:600;color:#111111;user-select:none;-webkit-tap-highlight-color:transparent}',
      '.leidu-ux34-sp-label input{width:18px;height:18px;accent-color:#111111;margin:0;cursor:pointer;flex:none}',
      '.leidu-ux34-sp-view{background:none;border:0;padding:4px 6px;font-family:' + FONT + ';font-size:11.5px;color:#767676;text-decoration:underline;cursor:pointer;white-space:nowrap}',
      '.leidu-ux34-sp-btn{width:100%;height:50px;background:#111111;border:1px solid #111111;color:#FFFFFF;font-family:' + FONT + ';font-size:14.5px;font-weight:700;letter-spacing:0.01em;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px}',
      'html.leidu-ux34-orderform #mCafe24Order .ec-base-button.gFull.leidu-ux34-native-pay-hidden{display:none!important}',

      /* PART 3: MONOCHROME BLACK & WHITE LOGIN RESKIN (KR Passport) */
      'body.ecppMallBody{background:#FFFFFF!important;color:#111111!important;font-family:' + FONT + '!important}',
      'body.ecppMallBody #leidu-floating-chat-btn,body.ecppMallBody #leidu-pwa-chip{display:none!important}',
      'body.ecppMallBody #ecpp_shop_name{display:block!important;visibility:visible!important;font-family:"Futura","Helvetica Neue",Arial,sans-serif!important;font-size:18px!important;font-weight:700!important;letter-spacing:0.22em!important;color:#111111!important}',
      'body.ecppMallBody #leidu-ux34-login-benefit{margin:6px 0 18px!important;padding:12px 14px!important;background:#FAFAFA!important;border:1px solid #E5E5E5!important;border-left:2.5px solid #111111!important;color:#111111!important;font-size:12px!important;line-height:1.5!important;text-align:left!important;letter-spacing:-0.01em!important}',
      'body.ecppMallBody #leidu-ux34-login-benefit strong{font-weight:700!important;color:#111111!important}',
      'body.ecppMallBody #ecpp_top{gap:9px!important}',
      'body.ecppMallBody button.ecpp-lb{height:50px!important;border-radius:0!important;box-shadow:none!important;font-family:' + FONT + '!important;font-size:13.5px!important;font-weight:600!important;letter-spacing:-0.01em!important;transition:background-color .14s ease,color .14s ease,border-color .14s ease!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-kakao,body.ecppMallBody button.ecpp-lb.ecpp-m-naver{background:#FFFFFF!important;color:#111111!important;border:1.5px solid #111111!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-passport{background:#FAFAFA!important;color:#555555!important;border:1px solid #DCDCDC!important;font-weight:500!important}',
      'body.ecppMallBody button.ecpp-lb .ecpp-lt{color:inherit!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-kakao .ecpp-lg{filter:brightness(0)!important;opacity:0.92!important;left:18px!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-naver .ecpp-lg{background:none!important;background-image:none!important;filter:none!important;display:inline-flex!important;align-items:center!important;justify-content:center!important;width:22px!important;height:22px!important;top:50%!important;left:18px!important;transform:translateY(-50%)!important;margin:0!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-naver .ecpp-lg::before{content:"N"!important;font-family:"Futura","Helvetica Neue",Arial,sans-serif!important;font-size:17px!important;font-weight:900!important;line-height:1!important;color:#111111!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-naver:hover .ecpp-lg::before{color:#FFFFFF!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-passport .ecpp-lg{filter:brightness(0)!important;opacity:0.55!important;left:18px!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-kakao:hover,body.ecppMallBody button.ecpp-lb.ecpp-m-naver:hover{background:#111111!important;color:#FFFFFF!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-kakao:hover .ecpp-lg{filter:brightness(0) invert(1)!important}',
      'body.ecppMallBody button.ecpp-lb.ecpp-m-passport:hover{border-color:#111111!important;color:#111111!important}',
      'body.ecppMallBody input#member_id,body.ecppMallBody input#member_passwd{border-radius:0!important;border:1px solid #D8D8D8!important;height:46px!important;font-size:13px!important;color:#111111!important;background:#FFFFFF!important}',
      'body.ecppMallBody input#member_id:focus,body.ecppMallBody input#member_passwd:focus{border-color:#111111!important;outline:none!important}',
      'body.ecppMallBody a.btnSubmit{border-radius:0!important;height:50px!important;background:#111111!important;border:1px solid #111111!important;color:#FFFFFF!important;font-size:13.5px!important;font-weight:600!important;letter-spacing:0.01em!important}',
      'body.ecppMallBody a.btnNomember{border-radius:0!important;height:48px!important;background:#FFFFFF!important;border:1px solid #CCCCCC!important;color:#333333!important;font-size:13px!important;font-weight:500!important}',
      'body.ecppMallBody a.btnNomember:hover{border-color:#111111!important;color:#111111!important}',
      'body.ecppMallBody .ecppKeep{display:flex!important;align-items:center!important;gap:14px!important;flex-wrap:wrap!important}',
      'body.ecppMallBody .ecppKeep input[type="checkbox"]{width:16px!important;height:16px!important;min-width:16px!important;min-height:16px!important;border-radius:0!important;accent-color:#111111!important;vertical-align:middle!important;margin:0 5px 0 0!important}',
      'body.ecppMallBody .ecppKeep label{font-size:12.5px!important;color:#333333!important;vertical-align:middle!important;margin:0!important}'
    ].join('');
    var st = document.createElement('style');
    st.id = 'leidu-ux34-style';
    st.textContent = css;
    (document.head || document.documentElement).appendChild(st);
  }

  var optValueLabelMap = {};

  function initPdp() {
    var detail = document.querySelector('.xans-product-detail');
    var infoArea = detail ? detail.querySelector('.infoArea') : null;
    if (!detail || !infoArea) return;

    var optTable = infoArea.querySelector('table.xans-product-option');
    if (optTable && !optTable.dataset.ux34Init) {
      optTable.dataset.ux34Init = '1';
      setupExposedOptions(detail, infoArea, optTable);
    }
    setupPdpActionGuards(detail, infoArea);
    setupMobileStickyBuyBar(detail, infoArea);
    watchQuickCartDrawer();
  }

  function parseStockAndToday(detail) {
    var stock = null;
    try {
      stock = typeof window.option_stock_data === 'string'
        ? JSON.parse(window.option_stock_data)
        : window.option_stock_data;
    } catch (_) { stock = null; }

    var todayMap = {};
    detail.querySelectorAll('.leidu-today-stock[data-leidu-today-version="1"] li[data-inventory-id]').forEach(function (r) {
      if (r.dataset.variantCode) {
        todayMap[r.dataset.variantCode] = (r.dataset.today === 'true' && Number(r.dataset.readyStock) > 0);
      }
    });

    var variants = [];
    if (stock && typeof stock === 'object') {
      Object.keys(stock).forEach(function (code) {
        var row = stock[code];
        if (!row || typeof row !== 'object' || !Array.isArray(row.option_value_orginal)) return;
        var vals = row.option_value_orginal.map(decodeUni);
        var soldout = (row.is_selling === 'F') || (row.use_soldout === 'T') || (row.use_stock === true && Number(row.stock_number) <= 0);
        var hidden = (row.is_display === 'F');
        var extra = Math.round(parseFloat(row.stock_price || '0') || 0);
        variants.push({ code: code, values: vals, soldout: soldout, hidden: hidden, extra: extra, today: !!todayMap[code] });
      });
    }
    return { variants: variants };
  }

  function cleanupSingleReady(optTable) {
    optTable.classList.remove('leidu-ux34-chips-active');
    optTable.querySelectorAll('.leidu-ux34-opt-group').forEach(function (n) { n.remove(); });
    optTable.querySelectorAll('.leidu-ux34-row-enhanced').forEach(function (n) { n.classList.remove('leidu-ux34-row-enhanced'); });
    var leg = optTable.nextElementSibling;
    if (leg && leg.classList.contains('leidu-ux34-legend')) leg.remove();
  }

  function setupExposedOptions(detail, infoArea, optTable) {
    function getSelects() {
      var list = Array.from(optTable.querySelectorAll('select[option_select_element="ec-option-select-finder"][product_type="product_option"]'));
      if (!list.length) list = Array.from(optTable.querySelectorAll('select[id^="product_option_id"]'));
      return list.sort(function (a, b) {
        return Number(a.getAttribute('option_sort_no') || 0) - Number(b.getAttribute('option_sort_no') || 0);
      });
    }

    var selects = getSelects();
    if (!selects.length || detail.classList.contains('leidu-single-option-ready')) return;

    function getCartSelectedLabels() {
      return Array.from(detail.querySelectorAll('#totalProducts tr.option_product, #totalProducts .option_product'))
        .map(function (r) { return (r.textContent || '').replace(/\s+/g, ' '); });
    }

    function renderAllAxes() {
      // Audit #8: full cleanup if single 1-color x 1-size auto-select completed late
      if (detail.classList.contains('leidu-single-option-ready')) {
        cleanupSingleReady(optTable);
        return;
      }
      var curSelects = getSelects();
      if (!curSelects.length) return;
      optTable.classList.add('leidu-ux34-chips-active');

      var variants = parseStockAndToday(detail).variants;
      var cartLabels = getCartSelectedLabels();
      var hasAnyTodayBadge = false;

      function uniqueAxisValuesFromStock(axis) {
        var seen = {}, out = [];
        for (var i = 0; i < variants.length; i++) {
          var v = variants[i];
          if (v.hidden || !v.values[axis]) continue;
          if (!seen[v.values[axis]]) { seen[v.values[axis]] = true; out.push(v.values[axis]); }
        }
        return out;
      }

      curSelects.forEach(function (sel, axis) {
        var tr = sel.closest('tr');
        var td = sel.closest('td');
        if (!tr || !td) return;
        tr.classList.add('leidu-ux34-row-enhanced');

        var thTxt = tr.querySelector('th') ? tr.querySelector('th').textContent.trim() : '';
        var title = safeTitle(isTw ? (thTxt || sel.getAttribute('option_title')) : (sel.getAttribute('option_title') || thTxt));

        var prevMissing = false;
        var prevTitle = '';
        for (var p = 0; p < axis; p++) {
          var pv = curSelects[p].value;
          if (!pv || pv === '*' || pv === '**') {
            prevMissing = true;
            var pTr = curSelects[p].closest('tr');
            var pTh = pTr && pTr.querySelector('th') ? pTr.querySelector('th').textContent.trim() : '';
            prevTitle = safeTitle(isTw ? (pTh || curSelects[p].getAttribute('option_title')) : (curSelects[p].getAttribute('option_title') || pTh));
            break;
          }
        }

        var liveOpts = Array.from(sel.options).filter(function (o) {
          return o.value && o.value !== '*' && o.value !== '**';
        });

        var items = [];
        if (liveOpts.length > 0 && !prevMissing) {
          items = liveOpts.map(function (o) {
            var rawText = (o.text || '').trim();
            var soldout = !!o.disabled || /\[품절\]|품절|\[售完\]|售完|Sold\s*out/i.test(rawText);
            var cleanLabel = rawText
              .replace(/\s*\[(품절|售完|Sold\s*out)\]\s*/gi, '')
              .replace(/\s*\([+-]\s*(?:NT\$\s*)?[\d,]+\s*[원元]?\)\s*/gi, '')
              .trim();
            var extraM = rawText.match(/\(([+-])\s*(?:NT\$\s*)?([\d,]+)\s*([원元]?)\)/);
            var extraTxt = '';
            if (extraM) {
              var extraNum = parseInt(extraM[2].replace(/,/g, ''), 10) || 0;
              if (extraNum > 0) extraTxt = extraM[1] + formatMoney(extraNum);
            }

            if (o.value && cleanLabel) optValueLabelMap[o.value] = cleanLabel;

            var matching = variants.filter(function (v) {
              if (v.hidden || v.values[axis] !== o.value) return false;
              for (var k = 0; k < axis; k++) {
                if (curSelects[k].value !== v.values[k]) return false;
              }
              return true;
            });
            if (matching.length > 0 && matching.every(function (v) { return v.soldout; })) soldout = true;
            if (!extraTxt && matching.length === 1 && matching[0].extra > 0) {
              extraTxt = '+' + formatMoney(matching[0].extra);
            }

            var isExactLastAxis = (axis === curSelects.length - 1);
            var availMatching = matching.filter(function (v) { return !v.soldout; });
            var todayAll = !soldout && availMatching.length > 0 && availMatching.every(function (v) { return v.today; });
            var todaySome = !soldout && !todayAll && availMatching.some(function (v) { return v.today; });
            if (o.dataset.leiduToday === 'true' && !soldout) todayAll = true;

            var inCart = isExactLastAxis && cartLabels.some(function (t) {
              return t.indexOf(o.value) >= 0 || (cleanLabel && t.indexOf(cleanLabel) >= 0);
            });

            return {
              value: o.value,
              label: cleanLabel || o.value,
              extra: extraTxt,
              soldout: soldout,
              pending: false,
              selected: (sel.value === o.value),
              inCart: inCart,
              todayFull: todayAll,
              todayPartial: todaySome && !isExactLastAxis
            };
          });
        } else {
          // Audit #3: prevent raw Hangul option_stock_data values leaking on TW pending chips
          var stockVals = uniqueAxisValuesFromStock(axis);
          stockVals.forEach(function (val) {
            var disp = optValueLabelMap[val] || (isTw ? (TW_OPT_FALLBACK[val] || val) : val);
            if (isTw && /[가-힣]/.test(disp)) return;
            var matching = variants.filter(function (v) { return !v.hidden && v.values[axis] === val; });
            var allSold = matching.length > 0 && matching.every(function (v) { return v.soldout; });
            items.push({
              value: val,
              label: disp,
              extra: '',
              soldout: allSold,
              pending: prevMissing && !allSold,
              selected: false,
              inCart: false,
              todayFull: false,
              todayPartial: false
            });
          });
        }

        var wrap = td.querySelector('.leidu-ux34-opt-group');
        if (!wrap) {
          wrap = document.createElement('div');
          wrap.className = 'leidu-ux34-opt-group';
          wrap.dataset.axis = String(axis);
          td.appendChild(wrap);
        }

        var statusTxt = '';
        var statusChosen = false;
        if (sel.value && sel.value !== '*' && sel.value !== '**') {
          var selOpt = sel.selectedOptions && sel.selectedOptions[0];
          statusTxt = (selOpt ? selOpt.text.replace(/\s*\[(품절|售完)\]\s*/g, '').trim() : '') || optValueLabelMap[sel.value] || sel.value;
          statusChosen = true;
        } else if (prevMissing) {
          statusTxt = TXT.firstChoose(prevTitle);
        } else {
          statusTxt = (axis === curSelects.length - 1) ? TXT.clickAdd : TXT.choose;
        }

        wrap.innerHTML =
          '<div class="leidu-ux34-opt-head">' +
            '<span class="leidu-ux34-opt-label">' + title + '</span>' +
            '<span class="leidu-ux34-opt-status' + (statusChosen ? ' is-chosen' : '') + '">' + statusTxt + '</span>' +
          '</div>';

        var grid = document.createElement('div');
        grid.className = 'leidu-ux34-opt-grid';
        grid.setAttribute('role', 'radiogroup');
        grid.setAttribute('aria-label', title);

        items.forEach(function (it) {
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'leidu-ux34-chip';
          btn.dataset.optValue = it.value;
          btn.setAttribute('role', 'radio');
          btn.setAttribute('aria-checked', String(it.selected));

          if (it.selected) btn.classList.add('is-selected');
          if (it.inCart) btn.classList.add('is-in-cart');
          if (it.pending) btn.classList.add('is-pending');
          if (it.soldout) { btn.classList.add('is-soldout'); btn.disabled = true; }

          var inner = '<span>' + it.label + '</span>';
          if (it.extra) inner += '<span class="leidu-ux34-chip-extra">' + it.extra + '</span>';
          if (it.todayFull) {
            hasAnyTodayBadge = true;
            inner += '<span class="leidu-ux34-chip-today"><span class="leidu-ux34-chip-dot"></span>' + TXT.today + '</span>';
          } else if (it.todayPartial) {
            hasAnyTodayBadge = true;
            inner += '<span class="leidu-ux34-chip-dot" title="' + TXT.today + '"></span>';
          }
          if (it.soldout) inner += '<span class="leidu-ux34-chip-sold">' + TXT.soldout + '</span>';
          btn.innerHTML = inner;

          btn.addEventListener('click', function (ev) {
            ev.preventDefault();
            if (it.soldout) return;
            if (it.pending) {
              var prevGroup = optTable.querySelector('.leidu-ux34-opt-group[data-axis="' + (axis - 1) + '"]');
              if (prevGroup) {
                prevGroup.classList.remove('is-nudge');
                void prevGroup.offsetWidth;
                prevGroup.classList.add('is-nudge');
                setTimeout(function () { prevGroup.classList.remove('is-nudge'); }, 700);
              }
              showToast(TXT.firstChoose(prevTitle));
              return;
            }
            hideToast();
            if (axis < curSelects.length - 1) {
              triggerSelectChange(sel, it.value);
            } else {
              // Audit #2 + Multi-color fix:
              // Clear any prior rows already sent to cart by 1-click auto-cart so btn_cart
              // ONLY adds the newly tapped option (prevents 3, 2, 1 triangular qty duplication
              // and stops Cafe24's redundant "장바구니에 동일한 상품이 있습니다" confirm popup!)
              if (optTable.__ux34AutoCartTimer) {
                clearInterval(optTable.__ux34AutoCartTimer);
                optTable.__ux34AutoCartTimer = null;
              }
              detail.querySelectorAll('#totalProducts tr.option_product[data-ux34-carted="1"], #totalProducts .option_product[data-ux34-carted="1"]').forEach(function (oldRow) {
                var delA = oldRow.querySelector('a.delete, img.option_box_del, .option_box_del');
                if (delA) delA.click();
                else oldRow.remove();
              });
              var prevRowCnt = detail.querySelectorAll('#totalProducts tr.option_product, #totalProducts .option_product').length;
              if (sel.value === it.value) sel.value = '*';
              triggerSelectChange(sel, it.value);
              showToast(TXT.adding);
              var waitTries = 0;
              optTable.__ux34AutoCartTimer = setInterval(function () {
                waitTries++;
                var rows = detail.querySelectorAll('#totalProducts tr.option_product, #totalProducts .option_product');
                var cartBtn = infoArea.querySelector('.xans-product-action.fixedActionButton a.btn_cart');
                if (rows.length > prevRowCnt && cartBtn) {
                  clearInterval(optTable.__ux34AutoCartTimer);
                  optTable.__ux34AutoCartTimer = null;
                  rows.forEach(function (r) { r.dataset.ux34Carted = '1'; });
                  // Suppress redundant duplicate-item confirm ONLY during 1-click auto-cart (user can [x] remove in drawer)
                  var origConfirm = window.confirm;
                  var restored = false;
                  function restoreConfirm() {
                    if (restored) return;
                    restored = true;
                    window.confirm = origConfirm;
                  }
                  window.confirm = function (msg) {
                    if (/동일한\s*상품|이미.*장바구니|already.*cart|購物車.*(?:相同|同一)|同一件商品/i.test(String(msg || ''))) {
                      return true;
                    }
                    return origConfirm.call(window, msg);
                  };
                  try {
                    cartBtn.click();
                  } finally {
                    setTimeout(restoreConfirm, 1200);
                  }
                } else if (waitTries >= 25) {
                  clearInterval(optTable.__ux34AutoCartTimer);
                  optTable.__ux34AutoCartTimer = null;
                  hideToast();
                }
              }, 80);
            }
            setTimeout(renderAllAxes, 60);
            setTimeout(renderAllAxes, 220);
          });

          grid.appendChild(btn);
        });

        wrap.appendChild(grid);
      });

      var legend = optTable.nextElementSibling;
      if (hasAnyTodayBadge && curSelects.length > 1) {
        if (!legend || !legend.classList.contains('leidu-ux34-legend')) {
          legend = document.createElement('div');
          legend.className = 'leidu-ux34-legend';
          legend.innerHTML = '<span class="leidu-ux34-legend-dot"></span><span>' + TXT.legend + '</span>';
          optTable.insertAdjacentElement('afterend', legend);
        }
      }
    }

    renderAllAxes();
    optTable.addEventListener('change', function () { setTimeout(renderAllAxes, 40); });
    if (typeof MutationObserver !== 'undefined') {
      var selObsTimer = null;
      selects.forEach(function (sel) {
        new MutationObserver(function () {
          clearTimeout(selObsTimer);
          selObsTimer = setTimeout(renderAllAxes, 30);
        }).observe(sel, { childList: true, subtree: true, characterData: true, attributes: true });
      });
      // Watch detail class for late leidu-single-option-ready (Audit #8)
      new MutationObserver(function () {
        if (detail.classList.contains('leidu-single-option-ready')) cleanupSingleReady(optTable);
      }).observe(detail, { attributes: true, attributeFilter: ['class'] });
    }
    var totalEl = detail.querySelector('#totalProducts');
    if (totalEl && typeof MutationObserver !== 'undefined') {
      var totTimer = null;
      new MutationObserver(function () {
        clearTimeout(totTimer);
        totTimer = setTimeout(renderAllAxes, 60);
      }).observe(totalEl, { childList: true, subtree: true });
    }
    setTimeout(renderAllAxes, 400);
    setTimeout(renderAllAxes, 1200);
    setTimeout(renderAllAxes, 2200);
  }

  function setupPdpActionGuards(detail, infoArea) {
    var actionBox = infoArea.querySelector('.xans-product-action.fixedActionButton');
    if (!actionBox || actionBox.dataset.ux34Guard === '1') return;
    actionBox.dataset.ux34Guard = '1';

    [actionBox.querySelector('a.btn_buy'), actionBox.querySelector('a.btn_cart')].forEach(function (btn) {
      if (!btn) return;
      btn.addEventListener('click', function (ev) {
        var optSelects = infoArea.querySelectorAll('table.xans-product-option select[product_type="product_option"]');
        if (!optSelects.length) return;
        var selectedRows = detail.querySelectorAll('#totalProducts tr.option_product, #totalProducts .option_product');
        if (selectedRows.length > 0) return;

        ev.preventDefault();
        ev.stopPropagation();
        ev.stopImmediatePropagation();
        var firstUnchosen = null;
        for (var i = 0; i < optSelects.length; i++) {
          if (!optSelects[i].value || optSelects[i].value === '*' || optSelects[i].value === '**') {
            firstUnchosen = optSelects[i];
            break;
          }
        }
        var targetGroup = firstUnchosen
          ? firstUnchosen.closest('td')?.querySelector('.leidu-ux34-opt-group')
          : infoArea.querySelector('.leidu-ux34-opt-group');
        if (targetGroup) {
          targetGroup.scrollIntoView({ behavior: 'smooth', block: 'center' });
          targetGroup.classList.remove('is-nudge');
          void targetGroup.offsetWidth;
          targetGroup.classList.add('is-nudge');
          setTimeout(function () { targetGroup.classList.remove('is-nudge'); }, 800);
        }
        var pTr = firstUnchosen && firstUnchosen.closest('tr');
        var pTh = pTr && pTr.querySelector('th') ? pTr.querySelector('th').textContent.trim() : '';
        var optName = safeTitle(isTw ? pTh : (firstUnchosen ? firstUnchosen.getAttribute('option_title') : ''));
        showToast(TXT.firstChoose(optName));
      }, true);
    });
  }

  function setupMobileStickyBuyBar(detail, infoArea) {
    if (document.getElementById('leidu-ux34-mo-sticky-pdp')) return;
    var actionBox = infoArea.querySelector('.xans-product-action.fixedActionButton');
    var buyBtn = actionBox ? actionBox.querySelector('a.btn_buy') : null;
    var cartBtn = actionBox ? actionBox.querySelector('a.btn_cart') : null;
    // Audit #8: never mount sticky buy bar on sold-out PDPs
    if (!actionBox || !buyBtn || buyBtn.classList.contains('displaynone')) return;

    var bar = document.createElement('div');
    bar.id = 'leidu-ux34-mo-sticky-pdp';
    bar.innerHTML =
      '<button type="button" class="is-cart">' + TXT.stickyCart + '</button>' +
      '<button type="button" class="is-buy">' + TXT.stickyBuy + '</button>';
    document.body.appendChild(bar);

    bar.querySelector('.is-cart').addEventListener('click', function () { if (cartBtn) cartBtn.click(); });
    bar.querySelector('.is-buy').addEventListener('click', function () { buyBtn.click(); });

    if (typeof IntersectionObserver !== 'undefined') {
      new IntersectionObserver(function (entries) {
        var visible = entries[0] && entries[0].isIntersecting;
        document.body.classList.toggle('leidu-ux34-mo-sticky-on', !visible);
      }, { threshold: 0.15 }).observe(actionBox);
    }
  }

  var drawerObsStarted = false;
  function watchQuickCartDrawer() {
    if (drawerObsStarted) return;
    drawerObsStarted = true;

    function fetchBasketProducts() {
      return fetch('/exec/front/manage/async?module=BasketProduct&path_role=ORDER_BASKET', { credentials: 'same-origin' })
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) { return (j && Array.isArray(j.BasketProduct)) ? j.BasketProduct : []; })
        .catch(function () { return []; });
    }

    function extractPnoFromItem(li) {
      var a = li.querySelector('a[href*="product_no="], a[href*="/product/"]');
      var href = a ? (a.getAttribute('href') || '') : '';
      var m = href.match(/product_no=(\d+)/) || href.match(/\/product\/[^/]+\/(\d+)/);
      return m ? parseInt(m[1], 10) : 0;
    }

    function updateDrawerTotals(pkg) {
      var items = Array.from(pkg.querySelectorAll('ul.prdList li.item'));
      var totalCount = pkg.querySelector('.totalCount');
      if (totalCount) {
        totalCount.dataset.ux34Done = '1';
        totalCount.innerHTML = TXT.addedTitle(String(items.length));
      }
      document.querySelectorAll('.EC-Layout-Basket-count, .xans-layout-orderbasketcount span, .basket_count').forEach(function (el) {
        if (/^\d+$/.test((el.textContent || '').trim())) el.textContent = String(items.length);
      });

      var itemAmt = 0;
      var allEligible50k = items.length > 0;
      items.forEach(function (li) {
        var priceEl = li.querySelector('.price');
        var v = priceEl ? parseMoney(visibleText(priceEl)) : 0;
        var qtyM = (li.textContent || '').match(/(?:수량|數量)\s*[:：]\s*(\d+)/);
        var qty = qtyM ? Math.max(1, parseInt(qtyM[1], 10) || 1) : 1;
        if (v > 0) {
          itemAmt += v;
          if (!isTw && (v / qty) < PROMO_MIN) allEligible50k = false;
        }
      });

      var contentBox = pkg.querySelector('.xans-order-layerbasket.content');
      if (!contentBox) return;
      var bar = pkg.querySelector('.leidu-ux34-drawer-shipbar');
      if (!bar) {
        bar = document.createElement('div');
        bar.className = 'leidu-ux34-drawer-shipbar';
        contentBox.appendChild(bar);
      }
      var shipHtml = itemAmt >= FREE_SHIP_MIN
        ? TXT.freeShipOk
        : (itemAmt > 0 ? TXT.freeShipMore(formatMoney(FREE_SHIP_MIN - itemAmt)) : TXT.freeShipDefault);
      bar.innerHTML = '<span>' + shipHtml + '</span>' + TXT.drawerPromo(itemAmt, allEligible50k);
    }

    function enhanceDrawer(pkg) {
      var cs = pkg ? getComputedStyle(pkg) : null;
      var parentCs = (pkg && pkg.parentElement && pkg.parentElement.id === 'confirmLayer') ? getComputedStyle(pkg.parentElement) : null;
      var rect = pkg ? pkg.getBoundingClientRect() : null;
      var isVisible = !!(pkg && cs && cs.display !== 'none' && cs.visibility !== 'hidden' && !pkg.classList.contains('displaynone') && (!parentCs || parentCs.display !== 'none') && rect && (rect.width > 0 || rect.height > 0));
      document.body.classList.toggle('leidu-ux34-drawer-open', isVisible);
      if (!isVisible) return;
      hideToast();

      // Audit #13: sort keys longest-first before replacing Korean option labels on TW
      if (isTw) {
        var sortedKeys = Object.keys(optValueLabelMap).sort(function (a, b) { return b.length - a.length; });
        pkg.querySelectorAll('ul.prdList li, ul.prdList p').forEach(function (node) {
          var walker = document.createTreeWalker(node, NodeFilter.SHOW_TEXT);
          var tn;
          while ((tn = walker.nextNode())) {
            var v = tn.nodeValue || '';
            if (/수량\s*:/.test(v)) v = v.replace(/수량\s*:\s*/g, TXT.qtyLabel);
            if (/\[옵션\s*:/.test(v)) v = v.replace(/\[옵션\s*:/g, '[選項:');
            for (var i = 0; i < sortedKeys.length; i++) {
              var kr = sortedKeys[i];
              var zh = optValueLabelMap[kr];
              if (zh && !/[가-힣]/.test(zh) && v.indexOf(kr) >= 0) v = v.split(kr).join(zh);
            }
            if (v !== tn.nodeValue) tn.nodeValue = v;
          }
        });
      }

      pkg.querySelectorAll('ul.prdList li.item').forEach(function (li) {
        var box = li.querySelector('.box');
        if (box && !box.querySelector('.leidu-ux34-drawer-meta')) {
          var thumbLink = box.querySelector('a:has(img.thumb), img.thumb');
          var meta = document.createElement('div');
          meta.className = 'leidu-ux34-drawer-meta';
          Array.from(box.children).forEach(function (child) {
            if (child === thumbLink || (child.querySelector && child.querySelector('img.thumb'))) return;
            meta.appendChild(child);
          });
          box.appendChild(meta);
        }

        // Instant [x] item delete button inside Quick Cart Drawer (KR & TW)
        if (!li.querySelector('.leidu-ux34-drawer-del')) {
          var delBtn = document.createElement('button');
          delBtn.type = 'button';
          delBtn.className = 'leidu-ux34-drawer-del';
          delBtn.setAttribute('aria-label', TXT.drawerDelAria);
          delBtn.innerHTML = '&times;';
          delBtn.addEventListener('click', function (ev) {
            ev.preventDefault();
            ev.stopPropagation();
            if (li.classList.contains('is-removing')) return;
            li.classList.add('is-removing');

            var allLis = Array.from(pkg.querySelectorAll('ul.prdList li.item'));
            var domIdx = allLis.indexOf(li);
            var pno = extractPnoFromItem(li);
            var samePnoBefore = allLis.slice(0, domIdx).filter(function (x) { return extractPnoFromItem(x) === pno; }).length;

            fetchBasketProducts().then(function (bp) {
              var target = null;
              if (bp[domIdx] && (!pno || Number(bp[domIdx].product_no) === pno)) {
                target = bp[domIdx];
              } else if (pno) {
                var same = bp.filter(function (x) { return Number(x.product_no) === pno; });
                target = same[samePnoBefore] || same[0] || null;
              }
              if (!target) {
                li.classList.remove('is-removing');
                return;
              }
              var delv = target.delvtype || (isTw ? 'B' : 'A');
              var key = [target.product_no, target.option_id, target.is_set_product || 'F', target.basket_product_no, 'null', delv].join(':');
              var body = 'command=select_delete&checked_product=' + encodeURIComponent(key) + '&delvtype=' + encodeURIComponent(delv);
              return fetch('/exec/front/order/basket/', {
                method: 'POST',
                credentials: 'same-origin',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' },
                body: body
              }).then(function (r) {
                if (!r.ok) throw new Error('HTTP ' + r.status);
                li.remove();
                var rem = pkg.querySelectorAll('ul.prdList li.item').length;
                if (rem <= 0) {
                  document.querySelectorAll('.EC-Layout-Basket-count, .xans-layout-orderbasketcount span, .basket_count').forEach(function (el) {
                    if (/^\d+$/.test((el.textContent || '').trim())) el.textContent = '0';
                  });
                  var cl = document.getElementById('confirmLayer');
                  if (cl) cl.remove();
                  else pkg.remove();
                  document.body.classList.remove('leidu-ux34-drawer-open');
                  showToast(TXT.drawerEmptied);
                } else {
                  updateDrawerTotals(pkg);
                }
              });
            }).catch(function () {
              li.classList.remove('is-removing');
            });
          });
          li.appendChild(delBtn);
        }
      });

      updateDrawerTotals(pkg);

      var btnBox = pkg.querySelector('.ec-base-button');
      if (btnBox && !btnBox.querySelector('.leidu-ux34-drawer-subrow')) {
        var buyAll = btnBox.querySelector('a.btnSubmitFix');
        var others = Array.from(btnBox.querySelectorAll('a:not(.btnSubmitFix)'));
        if (buyAll) buyAll.textContent = TXT.drawerCheckout;
        var subRow = document.createElement('div');
        subRow.className = 'leidu-ux34-drawer-subrow';
        others.forEach(function (a) {
          if (/쇼핑|繼續|Continue/i.test(a.textContent) || (a.getAttribute('onclick') || '').indexOf('confirmLayer') >= 0) {
            a.textContent = TXT.drawerContinue;
          } else {
            a.textContent = TXT.drawerCart;
          }
          subRow.appendChild(a);
        });
        btnBox.appendChild(subRow);
      }

      if (!pkg.dataset.ux34BackdropBound) {
        pkg.dataset.ux34BackdropBound = '1';
        pkg.addEventListener('click', function (ev) {
          if (ev.target === pkg) {
            var closeBtn = pkg.querySelector('.close');
            if (closeBtn) closeBtn.click();
            else pkg.remove();
            document.body.classList.remove('leidu-ux34-drawer-open');
          }
        });
      }
    }

    // Audit #11: watch direct body children + confirmLayer attributes (avoid noisy full-body subtree thrash)
    var checkDrawer = function () {
      var pkg = document.querySelector('.xans-order-layerbasketpackage');
      if (pkg) enhanceDrawer(pkg);
      else document.body.classList.remove('leidu-ux34-drawer-open');
    };
    checkDrawer();
    new MutationObserver(function () {
      checkDrawer();
      var cl = document.getElementById('confirmLayer');
      if (cl && !cl.dataset.ux34Obs) {
        cl.dataset.ux34Obs = '1';
        new MutationObserver(checkDrawer).observe(cl, { childList: true, attributes: true, attributeFilter: ['style', 'class'] });
      }
    }).observe(document.body, { childList: true });
    document.addEventListener('click', function (ev) {
      if (ev.target && ev.target.closest && ev.target.closest('.xans-order-layerbasketpackage .close, a[onclick*="confirmLayer"]')) {
        setTimeout(checkDrawer, 80);
      }
    }, true);
  }

  var basketInit = false;
  function initBasket() {
    if (!/\/order\/basket\.html$/.test(location.pathname) || basketInit) return;
    basketInit = true;
    document.documentElement.classList.add('leidu-ux34-basket');
    if (isTw) document.documentElement.classList.add('leidu-ux34-tw');

    function enhanceBasket() {
      // Audit #7: detect whether basket actually has items before pinning bottom CTA
      var hasItems = !!document.querySelector('.xans-order-normnormal .ec-base-prdInfo, .xans-order-normnormal tbody tr, .xans-order-normoversea .ec-base-prdInfo, .xans-order-normoversea tbody tr, .xans-order-list tr, .prdBox');
      document.documentElement.classList.toggle('leidu-ux34-has-items', hasItems);

      // Hide redundant single-channel tab bar (e.g. "국내배송상품 (0)" / "해외배송상품 (0)") completely!
      // Only show tab bar if user actually has >0 overseas items alongside domestic items.
      var tabBox = document.querySelector('.xans-order-basketpackage .ec-base-tab');
      var tabs = Array.from(document.querySelectorAll('.xans-order-basketpackage .ec-base-tab ul.menu li'));
      var hasNonZeroOverseas = tabs.some(function (li) {
        var t = li.textContent || '';
        return /해외배송/.test(t) && !/\(\s*0\s*\)/.test(t);
      });
      if (tabBox && (!isTw ? !hasNonZeroOverseas : tabs.length <= 1)) {
        tabBox.classList.add('leidu-ux34-hide-tabbar');
      } else {
        var hasNonZeroTab = tabs.some(function (li) { return !/\(\s*0\s*\)/.test(li.textContent || ''); });
        tabs.forEach(function (li) {
          var txt = li.textContent || '';
          var isZero = /\(\s*0\s*\)/.test(txt);
          if (!isTw && /해외배송/.test(txt) && isZero) {
            li.classList.add('leidu-ux34-hide-empty-tab');
          } else if (hasNonZeroTab && isZero) {
            li.classList.add('leidu-ux34-hide-empty-tab');
          }
        });
      }
      // Also hide any "전체 선택 / 선택 삭제" toolbar row above item list (each item now has 1-tap [x])
      document.querySelectorAll('.xans-order-basketpackage a, .xans-order-basketpackage button, .xans-order-basketpackage label').forEach(function (el) {
        var t = (el.textContent || '').trim();
        if (t === '선택 삭제' || t === '전체 선택' || t === '選擇刪除' || t === '全選') {
          var bar = el.closest('.ec-base-button, .selectAll, .title, .gFlex, div');
          if (bar && !bar.querySelector('tr.xans-record-') && !bar.querySelector('a[onclick*="Basket.orderAll"]') && (bar.textContent || '').trim().length < 40) {
            bar.style.display = 'none';
          }
        }
      });

      if (!hasItems) return;

      function syncBasketTotalsFromRemaining() {
        var remChks = Array.from(document.querySelectorAll('input[id^="basket_chk_id_"]'));
        var cnt = remChks.length;
        // Update active tab (N) and header cart badge
        var activeTab = document.querySelector('.xans-order-basketpackage .ec-base-tab ul.menu li.selected a, .xans-order-basketpackage .ec-base-tab ul.menu li:not(.leidu-ux34-hide-empty-tab) a');
        if (activeTab && /\(\s*\d+\s*\)/.test(activeTab.textContent || '')) {
          activeTab.textContent = activeTab.textContent.replace(/\(\s*\d+\s*\)/, '(' + cnt + ')');
        }
        document.querySelectorAll('.EC-Layout-Basket-count, .xans-layout-orderbasketcount span, .basket_count').forEach(function (el) {
          if (/^\d+$/.test((el.textContent || '').trim())) el.textContent = String(cnt);
        });

        var totalAmt = 0;
        var aData = (typeof window.aBasketProductData !== 'undefined' && Array.isArray(window.aBasketProductData)) ? window.aBasketProductData : null;
        if (aData && cnt > 0) {
          remChks.forEach(function (chk) {
            var m = (chk.id || '').match(/basket_chk_id_(\d+)/);
            var idx = m ? parseInt(m[1], 10) : -1;
            var it = idx >= 0 ? aData[idx] : null;
            if (!it) return;
            var tr = chk.closest('tr');
            var qtyInp = tr ? tr.querySelector('input[id^="quantity_id_"], input[name^="quantity"]') : null;
            var qty = qtyInp ? (parseInt(qtyInp.value, 10) || 1) : (parseInt(it.quantity, 10) || 1);
            var unit = parseFloat(it.product_sale_price || it.product_price || '0') || 0;
            if (unit > 0) totalAmt += Math.round(unit * qty);
          });
        }
        if (totalAmt <= 0) {
          var totalEl = document.querySelector('#total_order_price_front, .box.txtEm.txt16.total_price, .totalSummary .total strong, #total_order_price_view, .total_order_price_front, #oversea_total_order_price_front, .total_product_price_display_front');
          totalAmt = totalEl ? parseMoney(totalEl.textContent) : 0;
        }
        var shipFee = (!isTw && totalAmt > 0 && totalAmt < FREE_SHIP_MIN) ? 4000 : 0;
        var payAmt = totalAmt + shipFee;
        var label = TXT.basketPay(payAmt > 0 ? formatMoney(payAmt) : '');
        document.querySelectorAll('a[onclick*="Basket.orderAll"]').forEach(function (btn) {
          if (btn.textContent.trim() !== label) btn.textContent = label;
        });
        var formattedSub = Math.round(totalAmt).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        var formattedPay = Math.round(payAmt).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
        document.querySelectorAll('.total_product_price_display_front').forEach(function (el) {
          el.textContent = formattedSub;
        });
        document.querySelectorAll('#total_order_price_front, #total_order_price_view, .total_order_price_front, #oversea_total_order_price_front').forEach(function (el) {
          var inner = el.querySelector('.notranslate');
          if (inner) inner.textContent = formattedPay;
          else el.textContent = formattedPay;
        });
        if (!isTw) {
          document.querySelectorAll('.total_price_area .delivery_price').forEach(function (el) {
            if (!el.querySelector('.title')) return;
            var shipTxt = Math.round(shipFee).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원';
            var nodes = Array.from(el.childNodes);
            for (var n = nodes.length - 1; n >= 0; n--) {
              if (nodes[n].nodeType === 3 && /\d/.test(nodes[n].nodeValue || '')) {
                nodes[n].nodeValue = '\n' + shipTxt + '\n';
                break;
              }
            }
          });
        }
      }

      // Mount instant 1-tap [x] delete button on every basket item row (KR & TW, no confirm popup, no reload)
      document.querySelectorAll('input[id^="basket_chk_id_"]').forEach(function (chk) {
        var tr = chk.closest('tr');
        if (!tr || tr.querySelector('.leidu-ux34-basket-del')) return;
        var m = (chk.id || '').match(/basket_chk_id_(\d+)/);
        if (!m) return;
        var idx = parseInt(m[1], 10);

        var delBtn = document.createElement('button');
        delBtn.type = 'button';
        delBtn.className = 'leidu-ux34-basket-del';
        delBtn.setAttribute('aria-label', TXT.drawerDelAria);
        delBtn.innerHTML = '&times;';
        delBtn.addEventListener('click', function (ev) {
          ev.preventDefault();
          ev.stopPropagation();
          if (tr.classList.contains('is-removing')) return;
          tr.classList.add('is-removing');

          var aData = (typeof window.aBasketProductData !== 'undefined' && Array.isArray(window.aBasketProductData)) ? window.aBasketProductData : null;
          var it = aData ? aData[idx] : null;
          if (!it) {
            // Fallback to native Basket.deleteBasketItem with auto-confirm
            if (window.Basket && typeof window.Basket.deleteBasketItem === 'function') {
              var origC = window.confirm;
              window.confirm = function () { return true; };
              try { window.Basket.deleteBasketItem(idx); } finally { setTimeout(function () { window.confirm = origC; }, 500); }
            }
            return;
          }
          var delv = it.delvtype || (isTw ? 'B' : 'A');
          var cIdx = (it.custom_data_idx === undefined || it.custom_data_idx === null || it.custom_data_idx === '') ? 'null' : String(it.custom_data_idx);
          var key = [it.product_no, it.opt_id, it.is_set_product || 'F', it.basket_prd_no, cIdx, delv].join(':');
          var body = 'command=select_delete&checked_product=' + encodeURIComponent(key) + '&delvtype=' + encodeURIComponent(delv);

          fetch('/exec/front/order/basket/', {
            method: 'POST',
            credentials: 'same-origin',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded; charset=UTF-8', 'X-Requested-With': 'XMLHttpRequest' },
            body: body
          }).then(function (r) {
            if (!r.ok) throw new Error('HTTP ' + r.status);
            tr.remove();
            var remaining = document.querySelectorAll('input[id^="basket_chk_id_"]').length;
            if (remaining <= 0) {
              location.reload();
            } else {
              syncBasketTotalsFromRemaining();
              showToast(TXT.drawerEmptied);
            }
          }).catch(function () {
            tr.classList.remove('is-removing');
          });
        });

        // On desktop table attach to rightmost td.button; on mobile card tr is position:relative
        var hostTd = tr.querySelector('td.button') || tr.querySelector('td.left') || tr.lastElementChild || tr;
        if (window.innerWidth >= 1024 && hostTd && hostTd !== tr) {
          hostTd.appendChild(delBtn);
        } else {
          tr.appendChild(delBtn);
        }
      });

      var totalEl = document.querySelector('#total_order_price_front, .box.txtEm.txt16.total_price, .totalSummary .total strong, #total_order_price_view, .total_order_price_front, #oversea_total_order_price_front, .total_product_price_display_front');
      var totalAmt = totalEl ? parseMoney(totalEl.textContent) : 0;
      var label = TXT.basketPay(totalAmt > 0 ? formatMoney(totalAmt) : '');

      document.querySelectorAll('a[onclick*="orderSelectBasket"]').forEach(function (a) {
        a.style.setProperty('display', 'none', 'important');
      });
      document.querySelectorAll('a[onclick*="Basket.orderAll"]').forEach(function (btn) {
        if (btn.textContent.trim() !== label) btn.textContent = label;
      });
    }

    enhanceBasket();
    setTimeout(enhanceBasket, 400);
    setTimeout(enhanceBasket, 1200);
  }

  var orderFormInit = false;
  function initOrderForm() {
    if (!/\/order\/orderform\.html$/.test(location.pathname) || orderFormInit) return;
    orderFormInit = true;
    document.documentElement.classList.add('leidu-ux34-orderform');

    function val(id) {
      var e = document.getElementById(id);
      return e ? String(e.value || '').trim() : '';
    }

    function mountGuestNudge() {
      var existing = document.getElementById('leidu-ux34-guest-of-nudge');
      if (isLoggedIn()) { if (existing) existing.remove(); return; }
      if (existing) return;
      var totalEl = document.querySelector('#total_order_sale_price_view, #total_product_base_price_id, #btn_payment');
      var amt = totalEl ? parseMoney(visibleText(totalEl)) : 0;
      if (amt < PROMO_MIN) return;
      var leftGroup = document.querySelector('#mCafe24Order .leftGroup') || document.querySelector('#mCafe24Order');
      if (!leftGroup) return;
      var banner = document.createElement('div');
      banner.id = 'leidu-ux34-guest-of-nudge';
      banner.innerHTML = TXT.guestNudge(amt);
      leftGroup.insertBefore(banner, leftGroup.firstChild);
    }

    // Audit #4 + Live E2E Fix:
    // - Never collapse shippingInfo on TW (keep FamilyMart/FASTBOX 100% accessible)
    // - Never collapse for guests or while user is typing (email & guest order_password live inside shippingInfo!)
    // - Only auto-collapse for logged-in members whose saved shipping + email are already pre-filled on load
    var userExpandedShip = false;
    function syncShippingCollapse() {
      if (isTw || userExpandedShip || !isLoggedIn()) return;
      var shipArea = document.getElementById('ec-jigsaw-area-shippingInfo');
      if (!shipArea || shipArea.contains(document.activeElement)) return;

      var name = val('rname');
      var zip = val('rzipcode1');
      var addr1 = val('raddr1');
      var addr2 = val('raddr2');
      var p1 = val('rphone2_1'), p2 = val('rphone2_2'), p3 = val('rphone2_3');
      var phone = p1 && p2 && p3 ? (p1 + '-' + p2 + '-' + p3) : val('rphone2_');
      if (!(name && /^\d{5}$/.test(zip) && addr1 && phone)) return;

      // Require email to be already valid before collapsing (oemail1 is flat email on modern Cafe24 or paired with oemail2)
      var emEl = document.getElementById('oemail1');
      if (emEl && shipArea.contains(emEl)) {
        var em1 = val('oemail1'), em2 = val('oemail2');
        var emailOk = (em1 && em1.indexOf('@') > 0 && em1.indexOf('.') > em1.indexOf('@')) || (em1 && em2 && em2.indexOf('.') > 0);
        if (!emailOk) return;
      }
      var pwEl = document.getElementById('order_password');
      if (pwEl && shipArea.contains(pwEl) && pwEl.offsetParent !== null && !val('order_password')) return;
      var addrLine = '(' + zip + ') ' + addr1 + (addr2 ? ' ' + addr2 : '');

      var contents = shipArea.querySelector(':scope > .contents');
      if (!contents) return;
      var card = contents.querySelector('.leidu-ux34-summary-card');
      if (!card) {
        card = document.createElement('div');
        card.className = 'leidu-ux34-summary-card';
        contents.insertBefore(card, contents.firstChild);
      }
      var sig = name + '|' + phone + '|' + addrLine;
      if (card.dataset.sig !== sig) {
        card.dataset.sig = sig;
        card.innerHTML =
          '<div class="leidu-ux34-summary-main">' +
            '<div class="leidu-ux34-summary-title">' + name + ' · ' + phone + '</div>' +
            '<div class="leidu-ux34-summary-sub">' + addrLine + '</div>' +
          '</div>' +
          '<button type="button" class="leidu-ux34-summary-btn">' + TXT.btnEdit + '</button>';
        card.querySelector('button').addEventListener('click', function () {
          userExpandedShip = true;
          shipArea.classList.remove('leidu-ux34-collapsed');
          card.remove();
        });
      }
      shipArea.classList.add('leidu-ux34-collapsed');
    }

    var PROD_OPEN_KEY = 'leidu_ux34_of_prod_open_' + (isTw ? 'tw' : 'kr');
    var userExpandedProd = false;
    try { userExpandedProd = sessionStorage.getItem(PROD_OPEN_KEY) === '1'; } catch (_) {}

    function syncOrderProductCollapse() {
      var prodArea = document.getElementById('ec-jigsaw-area-orderProduct');
      if (!prodArea) return;
      if (!prodArea.dataset.ux34DelWatch) {
        prodArea.dataset.ux34DelWatch = '1';
        var nativeConfirm = window.__leiduUx34NativeConfirm || (window.__leiduUx34NativeConfirm = window.confirm);
        var confirmRestoreTimer = null;
        // Persist expanded state across Cafe24 page reloads AND suppress redundant "선택하신 상품을 삭제하시겠습니까?" / "是否刪除所選商品？" confirm dialog on [x] delete
        prodArea.addEventListener('click', function (ev) {
          var target = ev.target && ev.target.closest ? ev.target.closest('button, a') : null;
          if (!target) return;
          if (!ev.target.closest('.leidu-ux34-summary-card')) {
            userExpandedProd = true;
            try { sessionStorage.setItem(PROD_OPEN_KEY, '1'); } catch (_) {}
          }
          if (target.matches('.btnRemove, button[id^="btn_product_one_delete_"], button[onclick*="delete"], a[onclick*="delete"], .btnDelete')) {
            clearTimeout(confirmRestoreTimer);
            window.confirm = function (msg) {
              if (/선택하신\s*상품.*삭제|삭제하시겠습니까|是否刪除|確定.*刪除|移除.*商品|delete/i.test(String(msg || ''))) {
                return true;
              }
              return nativeConfirm.call(window, msg);
            };
            confirmRestoreTimer = setTimeout(function () {
              window.confirm = nativeConfirm;
            }, 800);
          }
        }, true);
      }
      if (userExpandedProd) {
        prodArea.classList.remove('leidu-ux34-collapsed');
        var oldCard = prodArea.querySelector('.leidu-ux34-summary-card');
        if (oldCard) oldCard.remove();
        return;
      }
      var contents = prodArea.querySelector(':scope > .contents');
      if (!contents) return;
      var firstPrd = contents.querySelector('.prdName, .name a, .ec-product-name');
      var items = contents.querySelectorAll('.ec-base-prdInfo');
      if (!firstPrd || !items.length) return;
      var title = firstPrd.textContent.trim();
      var extra = items.length > 1 ? (isTw ? (' 等 ' + items.length + ' 件') : (' 외 ' + (items.length - 1) + '건')) : '';
      var priceEl = contents.querySelector('.prdPrice strong, .price strong, .totalPrice strong');
      var priceTxt = priceEl ? visibleText(priceEl) : '';
      var priceNum = parseMoney(priceTxt);

      var card = contents.querySelector('.leidu-ux34-summary-card');
      if (!card) {
        card = document.createElement('div');
        card.className = 'leidu-ux34-summary-card';
        contents.insertBefore(card, contents.firstChild);
      }
      if (!card.dataset.mounted) {
        card.dataset.mounted = '1';
        card.innerHTML =
          '<div class="leidu-ux34-summary-main">' +
            '<div class="leidu-ux34-summary-title">' + title + extra + '</div>' +
            '<div class="leidu-ux34-summary-sub">' + TXT.prodCount(items.length, priceTxt, priceNum) + '</div>' +
          '</div>' +
          '<button type="button" class="leidu-ux34-summary-btn">' + TXT.btnDetail + '</button>';
        card.querySelector('button').addEventListener('click', function () {
          userExpandedProd = true;
          try { sessionStorage.setItem(PROD_OPEN_KEY, '1'); } catch (_) {}
          prodArea.classList.remove('leidu-ux34-collapsed');
          card.remove();
        });
      }
      prodArea.classList.add('leidu-ux34-collapsed');
    }

    // Audit #6: bind click listener & restore saved payment method strictly ONCE
    var payMemBound = false;
    var payMemRestored = false;
    function initPayMemory() {
      if (!payMemBound) {
        payMemBound = true;
        document.addEventListener('click', function (ev) {
          var btn = ev.target && ev.target.closest && ev.target.closest('.leidu-gm-pay-btn[data-gm-pay]');
          if (btn) { try { localStorage.setItem(PAY_MEM_KEY, btn.dataset.gmPay); } catch (_) {} }
        }, true);
      }
      if (!payMemRestored) {
        try {
          var saved = localStorage.getItem(PAY_MEM_KEY);
          if (saved) {
            var targetBtn = document.querySelector('.leidu-gm-pay-btn[data-gm-pay="' + saved + '"]:not(.is-coming-soon)');
            if (targetBtn) {
              payMemRestored = true;
              if (!targetBtn.classList.contains('is-selected')) targetBtn.click();
            }
          } else {
            payMemRestored = true;
          }
        } catch (_) { payMemRestored = true; }
      }
    }

    // Audit #1 + Live Member Fix: strict agreement-scope only, never touch optional/marketing/master boxes,
    // and never exclude mallAgree (only exact allAgree/chk_all/agree_all)
    function getVisibleRequiredAgreements() {
      var scope = document.querySelector('#ec-jigsaw-area-agreement, .agreeArea');
      if (!scope) return [];
      return Array.from(scope.querySelectorAll('input[type="checkbox"]')).filter(function (cb) {
        var meta = (cb.id || '') + ' ' + (cb.name || '');
        if (!cb.id || /(?:^|[\s_-])(all_?agree|chk_?all|agree_?all)(?:$|[\s_-])/i.test(meta)) return false;
        if (/marketing|sms|news_mail|insurance|eguarantee|escrow|push|ad_agree/i.test(meta)) return false;
        var row = cb.closest('li, tr, .agree, label') || cb.parentElement;
        if (!row) return false;
        var visible = (cb.offsetParent !== null) || (row.offsetParent !== null && getComputedStyle(row).display !== 'none');
        if (!visible) return false;
        var txt = (row.textContent || '');
        var hasReq = /\[(필수|必填|Required)\]|\((필수|必填|Required)\)/i.test(txt);
        var hasOpt = /(선택|選填|Optional|마케팅|혜택|광고|에스크로|推播|電子報|行銷)/i.test(txt);
        if (hasOpt && !hasReq) return false;
        return true;
      });
    }

    function mountStickyPayBar() {
      if (document.getElementById('leidu-ux34-sticky-paybar')) return;
      var nativePayBtn = document.getElementById('btn_payment');
      if (!nativePayBtn) return;

      var nativeWrap = nativePayBtn.closest('.ec-base-button.gFull');
      if (nativeWrap && window.innerWidth < 960) {
        nativeWrap.classList.add('leidu-ux34-native-pay-hidden');
      }

      var bar = document.createElement('div');
      bar.id = 'leidu-ux34-sticky-paybar';
      bar.innerHTML =
        '<div class="leidu-ux34-sp-inner">' +
          '<div class="leidu-ux34-sp-agree" id="leidu-ux34-sp-agree-row">' +
            '<label class="leidu-ux34-sp-label">' +
              '<input type="checkbox" id="leidu-ux34-agree-req">' +
              '<span>' + TXT.agreeReq + '</span>' +
            '</label>' +
            '<button type="button" class="leidu-ux34-sp-view">' + TXT.viewTerms + '</button>' +
          '</div>' +
          '<button type="button" class="leidu-ux34-sp-btn" id="leidu-ux34-pay-btn"></button>' +
        '</div>';
      document.body.appendChild(bar);

      var reqCb = document.getElementById('leidu-ux34-agree-req');
      var agreeRow = document.getElementById('leidu-ux34-sp-agree-row');
      var viewBtn = bar.querySelector('.leidu-ux34-sp-view');
      var payBtn = document.getElementById('leidu-ux34-pay-btn');

      function syncLabel() {
        var txt = visibleText(nativePayBtn);
        payBtn.textContent = txt || TXT.payFallback;
      }
      function syncFromNative() {
        var reqs = getVisibleRequiredAgreements();
        // Logged-in members often have 0 required checkboxes (e.g. KakaoPay/NaverPay): hide redundant agree row
        agreeRow.style.display = reqs.length ? '' : 'none';
        if (!reqs.length) {
          agreeRow.classList.remove('is-warn');
          return;
        }
        reqCb.checked = reqs.every(function (cb) { return cb.checked; });
        if (reqCb.checked) agreeRow.classList.remove('is-warn');
      }

      reqCb.addEventListener('change', function () {
        var checked = reqCb.checked;
        var reqs = getVisibleRequiredAgreements();
        reqs.forEach(function (cb) {
          if (cb.checked !== checked) {
            cb.checked = checked;
            cb.dispatchEvent(new Event('change', { bubbles: true }));
            if (window.jQuery) window.jQuery(cb).trigger('change');
          }
        });
        if (checked) { agreeRow.classList.remove('is-warn'); hideToast(); }
      });

      viewBtn.addEventListener('click', function () {
        var ag = document.querySelector('#ec-jigsaw-area-agreement, .agreeArea');
        if (ag) ag.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });

      payBtn.addEventListener('click', function () {
        var reqs = getVisibleRequiredAgreements();
        // If customer checked our box before switching payment method (revealing new required terms), re-sync required only
        if (reqCb.checked && reqs.length) {
          reqs.forEach(function (cb) {
            if (!cb.checked) {
              cb.checked = true;
              cb.dispatchEvent(new Event('change', { bubbles: true }));
              if (window.jQuery) window.jQuery(cb).trigger('change');
            }
          });
        }
        // Only block if there ARE visible required checkboxes that remain unchecked; never deadlock logged-in members
        if (reqs.length && !reqs.every(function (cb) { return cb.checked; })) {
          agreeRow.style.display = '';
          agreeRow.classList.add('is-warn');
          showToast(TXT.agreeWarn);
          reqCb.focus();
          return;
        }
        agreeRow.classList.remove('is-warn');
        hideToast();
        nativePayBtn.click();
      });

      document.addEventListener('change', function (ev) {
        if (ev.target && ev.target.type === 'checkbox' && ev.target !== reqCb) {
          setTimeout(syncFromNative, 30);
        }
      }, true);
      document.addEventListener('click', function (ev) {
        if (ev.target && ev.target.closest && ev.target.closest('.leidu-gm-pay-btn, input[name="addr_paymethod"], #ec-jigsaw-area-paymethod')) {
          setTimeout(syncFromNative, 120);
        }
      }, true);

      syncLabel();
      syncFromNative();
      var agreeScopeObs = document.querySelector('#ec-jigsaw-area-agreement, .agreeArea');
      if (agreeScopeObs && typeof MutationObserver !== 'undefined') {
        new MutationObserver(function () { setTimeout(syncFromNative, 40); })
          .observe(agreeScopeObs, { childList: true, subtree: true, attributes: true, attributeFilter: ['class', 'style'] });
      }
      // Audit #12: MutationObserver on nativePayBtn instead of forever setInterval
      if (typeof MutationObserver !== 'undefined') {
        new MutationObserver(syncLabel).observe(nativePayBtn, { childList: true, subtree: true, characterData: true });
      }
    }

    function runOrderForm() {
      injectCss();
      mountGuestNudge();
      syncOrderProductCollapse();
      syncShippingCollapse();
      initPayMemory();
      mountStickyPayBar();
    }

    runOrderForm();
    var tries = 0;
    var t = setInterval(function () {
      runOrderForm();
      if (++tries >= 15) clearInterval(t);
    }, 400);
  }

  function initLogin() {
    // Audit #10: strict !isTw guard on KR Shopping Passport reskin
    if (!isTw && document.body && document.body.classList.contains('ecppMallBody')) {
      var shopName = document.getElementById('ecpp_shop_name');
      if (shopName) shopName.removeAttribute('hidden');
      var intro = document.getElementById('ecpp_intro');
      if (intro && !document.getElementById('leidu-ux34-login-benefit')) {
        var note = document.createElement('div');
        note.id = 'leidu-ux34-login-benefit';
        note.innerHTML = '<strong>카카오 · 네이버 1초 시작</strong> 시 <strong>윈터 시즌오프 15% 즉시 할인</strong>(단일 5만 원↑)이 자동 적용되어 바로 주문서로 이동합니다.';
        intro.appendChild(note);
      }
    }
    if (isTw && /\/member\/login\.html$/.test(location.pathname)) {
      document.querySelectorAll('input[type="password"]').forEach(function (inp) {
        if (/[가-힣]/.test(inp.placeholder || '')) inp.placeholder = '密碼';
      });
    }
  }

  function boot() {
    injectCss();
    if (window.top === window.self && /^\/(index\.html)?$|^\/product\/|^\/order\/basket\.html$/.test(location.pathname)) {
      try { sessionStorage.removeItem('leidu_ux34_of_prod_open_' + (isTw ? 'tw' : 'kr')); } catch (_) {}
    }
    initPdp();
    initBasket();
    initOrderForm();
    initLogin();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
  window.addEventListener('load', function () {
    injectCss();
    boot();
  });
})();
