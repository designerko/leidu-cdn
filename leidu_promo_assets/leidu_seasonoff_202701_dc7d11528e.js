/* LEIDU Winter Clearance 18% (Ready Stock) + Season Off 15% (All >=50k) Promo-Bar Slide #1 + Popup + Price Sync v13 */
(function () {
  'use strict';
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (/^tw\./i.test(location.hostname || '')) return;
  if (window.__LEIDU_CLEARANCE_202701_V13__) return;
  window.__LEIDU_CLEARANCE_202701_V13__ = true;

  var START_MS = Date.parse('2027-01-01T00:00:00+09:00');
  var END_MS = Date.parse('2027-07-01T00:00:00+09:00');
  var HIDE_KEY = 'leidu_hide_clearance_popup_202701';
  var popupDismissedInPage = false;
  var PREVIEW = /[?&]preview_seasonoff_popup=1\b|[?&]preview_clearance_popup=1\b/.test(location.search);
  var MANIFEST_URL = 'https://designerko.github.io/leidu-cdn/leidu_hero_runway/leidu_hero_manifest.json';
  var STATE_URL = 'https://designerko.github.io/leidu-cdn/leidu_promo_assets/leidu_clearance_state.json';

  var CLR_ENABLED = true;
  var RATE_18 = 18;
  var RATE_15 = 15;
  var MIN_PRICE = 50000;
  var P18_INIT = [];
  var P15_INIT = [6997,7001,7002,7003,7004,7007,7008,7009,7010,7011,7012,7013,7014,7016,7018,7019,7020,7021,7022,7023,7024,7027,7028,7029,7030,7031,7032,7033,7034,7036,7037,7038,7040,7041,7042,7043,7044,7047,7048,7049,7050,7051,7052,7053,7054,7055,7056,7057,7058,7059,7060,7061,7063,7064,7065,7066,7067,7068,7070,7071,7072,7073,7074,7076,7077,7079,7080,7081,7082,7083,7084,7085,7087,7089,7090,7091,7092,7093,7095,7096,7097,7100,7101,7102,7103,7104,7105,7106,7107,7108,7109,7111,7112,7114,7116,7118,7121,7122,7124,7126,7128,7131,7132,7133,7136,7137,7138,7141,7142,7143,7144,7147,7148,7149,7153,7154,7155,7156,7157,7158,7159,7160,7161,7163,7164,7165,7166,7167,7168,7169,7170,7171,7172,7173,7174,7175,7177,7178,7179,7182,7183,7184,7185,7187,7188,7189,7190,7191,7192,7193,7194,7196,7197,7198,7199,7200,7202,7203,7204,7205,7206,7207,7209,7210,7211,7212,7214,7216,7217,7219,7220,7221,7224,7225,7226,7227,7228,7229,7231,7232,7234,7236,7237,7238,7239,7241,7242,7243,7244,7245,7246,7247,7248,7249,7253,7254,7255,7257,7258,7259,7261,7262,7263,7266,7267,7268,7269,7271,7272,7273,7274,7275,7278,7279,7280,7281,7282,7284,7285,7287,7290,7291,7292,7293,7295,7296,7300,7301,7306,7307,7308,7309,7311,7313,7314,7317,7318,7319,7320,7321,7322,7323,7324,7325,7326,7327,7328,7329,7330,7331,7332,7333,7334,7335,7336,7337,7338,7339,7340,7342,7343,7344,7346,7348,7349,7351,7352,7354,7355,7356,7357,7358,7359,7360,7361,7362,7363,7364,7368,7369,7370,7371,7372,7373,7374,7375,7377,7381,7383,7384,7386,7387,7388,7389,7390,7391,7392,7393,7394,7396,7397,7400,7402,7405,7406,7407,7408,7409,7410,7411,7412,7413,7415,7416,7417,7419,7420,7421,7422,7423,7426,7427,7428,7429,7430,7431,7432,7433,7434,7435,7436,7437,7438,7439,7440,7441,7443,7444,7445,7447,7448,7449,7450,7452,7453,7455,7456,7457,7458,7461,7462,7466,7467,7468,7469,7470,7471,7472,7473,7474,7476,7477,7478,7480,7481,7483,7484,7486,7487,7488,7489,7490,7493,7495,7497,7499,7500,7501,7504,7505,7506,7509,7510,7511,7513,7516,7517,7519,7520,7522,7523,7525,7526,7527,7528,7529,7530,7531,7532,7533,7534,7538,7539,7540,7541,7542,7543,7544,7545,7546,7548,7549,7550,7551,7552,7553,7554,7556,7557,7558,7559,7560,7561,7562,7563,7564,7565,7566,7567,7568,7569,7571,7574,7575,7578,7579,7580,7582,7583,7584,7585,7586,7587,7588,7590,7591,7592,7593,7594,7595,7599,7600,7601,7602,7603,7604,7605,7606,7607,7608,7610,7611,7613,7614,7615,7616,7617,7618,7619,7620,7623,7624,7626,7628,7629,7630,7631,7632,7634,7635,7636,7637,7638,7640,7641,7642,7645,7647,7648,7649,7652,7653,7654,7655,7656,7657,7658,7660,7661,7662,7663,7664,7665,7666,7667,7668,7669,7670,7671,7672,7673,7675,7676,7677,7678,7679,7680,7681,7682,7683,7685,7686,7687,7688,7689,7690,7691,7692,7693,7694,7695,7696,7697,7698,7699,7700,7701,7702,7703,7704,7705,7707,7708,7709,7711,7712,7713,7715,7716,7717,7718,7719,7720,7721,7722,7723,7724,7725,7726,7727,7728,7729,7730,7731,7732,7735,7736,7738,7739,7740,7743,7744,7745,7746,7747,7748,7749,7750,7751,7752,7753,7755,7756,7757,7760,7761,7762,7764,7765,7766,7769,7770,7772,7774,7775,7776,7779,7781,7782,7783,7784,7786,7787,7788,7789,7790,7791,7792,7793,7795,7796,7797,7798,7799,7800,7801,7802,7804,7806,7807,7808,7809,7810,7811,7815,7816,7817,7818,7819,7820,7821,7822,7823,7824,7825,7826,7827,7828,7829,7830,7831,7832,7833,7835,7836,7837,7839,7840,7841,7842,7843,7844,7845,7846,7847,7848,7850,7851,7852,7854,7856,7857,7858,7859,7862,7863,7864,7865,7866,7867,7868,7869,7870,7871,7874,7875,7876,7877,7879,7880,7881,7882,7883,7884,7885,7886,7888,7889,7890,7894,7896,7897,7898,7900,7901,7902,7903,7904,7905,7906,7907,7908,7909,7911,7912,7914,7915,7916,7917,7920,7921,7922,7923,7924,7925,7927,7928,7931,7932,7933,7934,7936,7937,7938,7939,7940,7941,7943,7944,7945,7947,7948,7950,7951,7952,7953,7954,7955,7956,7957,7958,7960,7963,7964,7967,7969,7970,7971,7973,7976,7977,7978,7979,7980,7981,7983,7984,7989,7990,7991,7992,7993,7994,7995,7996,7997,7998,7999,8000,8001,8002,8003,8004,8006,8008,8009,8010,8011,8013,8014,8017,8018,8019,8020,8021,8024,8025,8027,8030,8031,8032,8033,8034,8035,8036,8037,8038,8039,8040];
  var P18_SET = {};
  var P15_SET = {};
  var GUARD_SET = {};
  function setFromList(list) {
    var map = {};
    if (Array.isArray(list)) {
      for (var i = 0; i < list.length; i++) {
        var n = parseInt(list[i], 10);
        if (n > 0) map[n] = true;
      }
    }
    return map;
  }
  P18_SET = setFromList(P18_INIT);
  P15_SET = setFromList(P15_INIT);
  function hasActive18() {
    for (var k in P18_SET) {
      if (P18_SET[k]) return true;
    }
    return false;
  }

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
    /* Guest express-pay guard on active 18% clearance PDPs so guests never pay +3.66% without member discount */
    'html.leidu-clr18-guest-pdp #NaverChk_Button,html.leidu-clr18-guest-pdp #kakao-checkout-button,html.leidu-clr18-guest-pdp .npay_storebtn_bx,html.leidu-clr18-guest-pdp .kakaopay_checkout_wrap{display:none!important}',
    /* Never strike through 무료배송 / 오늘출발 / 리뷰 badges */
    'html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough .leidu-price-badges,html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough .leidu-price-badges *,html body #contents .prdList li .description .spec li.leidu-so26-orig-muted .leidu-price-badges,html body #contents .prdList li .description .spec li.leidu-so26-orig-muted .leidu-price-badges *,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-free-shipping-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-fs-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-today-badge,html body .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-best-badge,html body .prdList li.leidu-orig-price-muted .leidu-price-badges,html body .prdList li.leidu-orig-price-muted .leidu-price-badges *,html body .prdList li.leidu-so26-orig-muted .leidu-price-badges,html body .prdList li.leidu-so26-orig-muted .leidu-price-badges *,html body .prdList li.leidu-so26-orig-muted em.leidu-gm-rev-chip,html body .prdList li.leidu-so26-orig-muted em.leidu-gm-rev-chip *,html body .xans-product-detail .infoArea .leidu-detail-badges,html body .xans-product-detail .infoArea .leidu-detail-badges *,html body .xans-product-detail .infoArea .leidu-gm-meta-badges,html body .xans-product-detail .infoArea .leidu-gm-meta-badges *{text-decoration:none!important;text-decoration-line:none!important}',
    'html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-free-shipping-badge,html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-fs-badge{color:#444444!important;font-size:10px!important;font-weight:400!important;line-height:15px!important}',
    'html body #contents .ec-base-product .prdList .spec li.deco_price.deco_strikethrough span.leidu-card-today-badge{color:#ffffff!important;font-size:10px!important;font-weight:500!important;line-height:15px!important}',
    /* Independent clearance 18% / season-off 15% card & hero display */
    'html body #contents .prdList li .description .spec li.leidu-so26-orig-muted > span:not(.leidu-price-badges):not(.leidu-free-shipping-badge):not(.leidu-card-fs-badge):not(.leidu-card-today-badge):not(#span_product_tax_type_text),html body .prdList li .description .spec li.leidu-so26-orig-muted > span:not(.leidu-price-badges):not(.leidu-free-shipping-badge):not(.leidu-card-fs-badge):not(.leidu-card-today-badge):not(#span_product_tax_type_text){color:#6b7280!important;font-size:13px!important;font-weight:500!important;line-height:19px!important;text-decoration:line-through!important;text-decoration-color:#6b7280!important;text-decoration-thickness:1.2px!important}',
    'html body .prdList li .description .leidu-so26-card-row{display:flex!important;flex-wrap:wrap!important;align-items:center!important;column-gap:6px!important;row-gap:3px!important;margin:4px 0 0!important;padding:0!important;text-align:left!important}',
    'html body .prdList li .description .leidu-so26-card-row strong.so26-rate{color:#d9381e!important;font-size:14.5px!important;font-weight:700!important;line-height:20px!important;letter-spacing:-0.01em!important}',
    'html body .prdList li .description .leidu-so26-card-row.is-clr18 strong.so26-rate{color:#8f6015!important}',
    'html body .prdList li .description .leidu-so26-card-row strong.so26-val{color:#111111!important;font-size:15px!important;font-weight:700!important;line-height:20px!important;letter-spacing:-0.01em!important}',
    'html body .prdList li .description .leidu-so26-card-row span.so26-save{display:inline-flex!important;align-items:center!important;padding:1px 6px!important;border:1px solid #ffd5cc!important;background:#fff1ee!important;color:#c83219!important;font-size:10.5px!important;font-weight:600!important;line-height:16px!important;border-radius:3px!important;white-space:nowrap!important}',
    'html body .prdList li .description .leidu-so26-card-row.is-clr18 span.so26-save{border-color:#d8be90!important;background:#161310!important;color:#f2d7a4!important}',
    'html body #contents .prdList li .description .spec li.leidu-so26-orig-muted ~ li.leidu-member-price-row,html body #contents .prdList li .description .spec li.leidu-so26-hide-native-sale,html body .prdList li .description ul.spec li.leidu-so26-orig-muted ~ li.leidu-member-price-row,html body .prdList li .description ul.spec li.leidu-so26-hide-native-sale{display:none!important}',
    '@media(max-width:767px){html body .prdList li .description .spec li.leidu-so26-orig-muted > span:not(.leidu-price-badges):not(.leidu-free-shipping-badge):not(.leidu-card-fs-badge):not(.leidu-card-today-badge):not(#span_product_tax_type_text){font-size:12px!important;line-height:17px!important}html body .prdList li .description .leidu-so26-card-row strong.so26-rate,html body .prdList li .description .leidu-so26-card-row strong.so26-val{font-size:13.5px!important;line-height:18px!important}html body .prdList li .description .leidu-so26-card-row span.so26-save{font-size:10px!important;padding:1px 5px!important}}',
    /* Runway Hero sibling price display */
    'html body .leidu-runway-col .leidu-col-price.leidu-so26-hero-replaced{display:none!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price{display:block!important;margin-top:1px!important;font-size:13px!important;color:#ffffff!important;letter-spacing:.01em!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hw{display:inline-flex!important;flex-direction:column!important;gap:2px!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-ho{display:inline-block!important;color:rgba(255,255,255,.78)!important;font-size:11.5px!important;font-weight:400!important;line-height:1.25!important;text-decoration:line-through!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hr{display:inline-flex!important;align-items:center!important;gap:5px!important;flex-wrap:wrap!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hr-rate{color:#f2d7a4!important;font-size:13px!important;font-weight:700!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hr-val{color:#ffffff!important;font-size:13.5px!important;font-weight:700!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price .so26-hr-tag{font-size:10px!important;padding:1px 5px!important;border:1px solid rgba(242,215,164,.48)!important;background:rgba(242,215,164,.14)!important;color:#f5e5c4!important;border-radius:2px!important;line-height:1.35!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price.is-clr18 .so26-hr-tag{border-color:rgba(242,215,164,.75)!important;background:rgba(242,215,164,.24)!important;color:#fff4dc!important}',
    'html body .leidu-runway-col .leidu-so26-hero-price em{font-style:normal!important;opacity:.75!important}',
    /* Suppress legacy popups & original promo-bar */
    'html body #leidu-benefit-popup,html body #leidu-benefit-popup.is-open,html body #leidu-vip-welcome-sheet{display:none!important;visibility:hidden!important;opacity:0!important;pointer-events:none!important}',
    'html body .leidu-hero .leidu-promo-bar:not(#leidu-so26-promobar){display:none!important;visibility:hidden!important;pointer-events:none!important}',
    'html body #leidu-so26-promobar{backdrop-filter:none!important;-webkit-backdrop-filter:none!important;background:linear-gradient(180deg,rgba(12,13,16,.64) 0%,rgba(12,13,16,.88) 100%)!important;isolation:isolate!important;transform:translateZ(0)!important;contain:layout paint!important}',
    'html body #leidu-so26-promobar .leidu-promo-link,html body #leidu-so26-promobar .leidu-promo-tag{transition:none!important;opacity:1!important}',
    '#leidu-so26-promobar.is-seasonoff .leidu-promo-tag{border-color:rgba(235,213,172,.52)!important;background:rgba(235,213,172,.13)!important;color:#f3e1bd!important;cursor:pointer}',
    '#leidu-so26-promobar .so26-bar-pct{color:#f2d7a4!important;font-weight:700!important;letter-spacing:.01em}',
    '#leidu-so26-promobar.is-seasonoff .leidu-promo-cta{border-color:rgba(235,213,172,.48)!important;background:rgba(235,213,172,.12)!important;color:#f7ebd4!important}',
    '#leidu-so26-promobar.is-seasonoff .leidu-promo-link:hover .leidu-promo-cta{background:rgba(235,213,172,.24)!important;border-color:rgba(235,213,172,.72)!important}',
    '#leidu-so26-promobar .so26-tag-w,#leidu-so26-promobar .so26-pc-only{display:inline!important;color:inherit!important}',
    '#leidu-so26-promobar .so26-mo-only{display:none!important;color:inherit!important}',
    '@media(max-width:767px){#leidu-so26-promobar .so26-tag-w,#leidu-so26-promobar .so26-pc-only{display:none!important}#leidu-so26-promobar .so26-mo-only{display:inline!important}}',
    '.so26-mk{display:inline-flex!important;align-items:center!important;gap:4px!important;padding:3px 8px!important;border-radius:999px!important;font-size:11px!important;font-weight:800!important;line-height:1!important;vertical-align:middle!important;white-space:nowrap!important}',
    '.so26-mk-k{background:#FEE500!important;color:#191919!important}',
    '.so26-mk-n{background:#03C75A!important;color:#FFFFFF!important}',
    '.so26-mk .so26-pay{font-family:"Helvetica Neue",Arial,sans-serif!important;font-weight:900!important;letter-spacing:-.02em!important}',
    '.so26-mk-row{display:inline-flex!important;align-items:center!important;gap:5px!important;flex-wrap:wrap!important;vertical-align:middle!important}',
    /* Dark-Champagne Luxury Modal Popup */
    'html body #leidu-so26-overlay{position:fixed!important;inset:0!important;z-index:2147483000!important;background:rgba(10,9,8,.74)!important;backdrop-filter:blur(3px)!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:16px!important;opacity:0;pointer-events:none;transition:opacity .22s ease;font-family:-apple-system,BlinkMacSystemFont,"Apple SD Gothic Neo","Pretendard",sans-serif!important;box-sizing:border-box!important}',
    'html body #leidu-so26-overlay.is-open{opacity:1!important;pointer-events:auto!important}',
    'html body #leidu-so26-overlay *{box-sizing:border-box!important;word-break:keep-all!important}',
    'html body #leidu-so26-modal{position:relative!important;width:454px!important;max-width:calc(100vw - 24px)!important;max-height:calc(100dvh - 28px)!important;overflow-y:auto!important;background:radial-gradient(ellipse at 100% 0,#3e3322 0,transparent 56%),#12110f!important;color:#f5efdf!important;border:1px solid #8c7758!important;box-shadow:0 24px 64px rgba(0,0,0,.58)!important;padding:26px 26px 18px!important;text-align:left!important}',
    'html body #leidu-so26-close{position:absolute!important;top:8px!important;right:10px!important;width:44px!important;height:44px!important;border:0!important;background:transparent!important;color:#e5d9c3!important;font-size:28px!important;line-height:1!important;cursor:pointer!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important}',
    'html body #leidu-so26-close:hover{color:#ffffff!important}',
    'html body #leidu-so26-modal .so26-brand{font-family:Georgia,serif!important;font-size:19px!important;letter-spacing:8px!important;color:#f7f2e8!important;line-height:1.2!important}',
    'html body #leidu-so26-modal .so26-kicker{margin-top:6px!important;font-size:10px!important;letter-spacing:2.4px!important;color:#c7b18a!important;line-height:1.45!important}',
    'html body #leidu-so26-modal .so26-rule{height:1px!important;background:rgba(199,177,138,.38)!important;margin:14px 0!important}',
    'html body #leidu-so26-modal .so26-badge{display:inline-block!important;padding:4px 10px!important;background:#e5d4b5!important;color:#161310!important;font-size:11px!important;font-weight:800!important;letter-spacing:.1em!important;margin-bottom:6px!important}',
    'html body #leidu-so26-modal .so26-hero-row{display:flex!important;align-items:baseline!important;gap:10px!important;margin:4px 0 8px!important}',
    'html body #leidu-so26-modal .so26-hero-18{font-family:Futura,"Helvetica Neue",Arial,sans-serif!important;font-size:62px!important;line-height:.95!important;font-weight:800!important;color:#f2d7a4!important;letter-spacing:-2px!important}',
    'html body #leidu-so26-modal .so26-hero-off{font-family:Futura,"Helvetica Neue",Arial,sans-serif!important;font-size:24px!important;line-height:1!important;letter-spacing:3px!important;color:#faf5eb!important;font-weight:500!important}',
    'html body #leidu-so26-modal .so26-title{margin:0!important;font-size:19.5px!important;line-height:1.38!important;font-weight:700!important;color:#faf5eb!important;letter-spacing:-.02em!important}',
    'html body #leidu-so26-modal .so26-title em{font-style:normal!important;color:#f2d7a4!important}',
    'html body #leidu-so26-modal .so26-sub{margin:6px 0 0!important;font-size:12.5px!important;line-height:1.55!important;color:#dfd6c7!important}',
    'html body #leidu-so26-modal .so26-list{list-style:none!important;padding:0!important;margin:16px 0!important;display:grid!important;gap:10px!important}',
    'html body #leidu-so26-modal .so26-list li{padding-left:26px!important;position:relative!important;font-size:12.6px!important;line-height:1.58!important;color:#efe7d9!important;background:transparent!important;border:0!important;margin:0!important}',
    'html body #leidu-so26-modal .so26-list li b{position:absolute!important;left:0!important;top:0!important;font-family:Georgia,serif!important;font-size:12.6px!important;color:#d6bb8d!important;font-weight:700!important}',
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
    '@media(max-width:480px){html body #leidu-so26-modal{padding:20px 18px 15px!important}html body #leidu-so26-modal .so26-hero-18{font-size:50px!important}html body #leidu-so26-modal .so26-title{font-size:18px!important}html body #leidu-so26-modal .so26-list li{font-size:12.1px!important}}'
  ].join('');

  function ensureStyle() {
    if (document.getElementById('leidu-clr27-v13-style')) return;
    var st = document.createElement('style');
    st.id = 'leidu-clr27-v13-style';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }

  function openPopup(force) {
    if ((!CLR_ENABLED || !hasActive18()) && !PREVIEW) return;
    if (!force && !PREVIEW && popupDismissedInPage) return;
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
    var ctaText = logged ? '18% 클리어런스 · 전체 15% 쇼핑하기 →' : '1초 간편회원가입 · 18% 할인가 쇼핑하기 →';

    var overlay = document.createElement('div');
    overlay.id = 'leidu-so26-overlay';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', '레이두 보유재고 클리어런스 18% 안내');
    overlay.innerHTML =
      '<div id="leidu-so26-modal">' +
        '<button type="button" id="leidu-so26-close" aria-label="팝업 닫기">×</button>' +
        '<div class="so26-brand">LEIDU</div>' +
        '<div class="so26-kicker">OFFICIAL ONLINE STORE ONLY · CLEARANCE</div>' +
        '<div class="so26-rule"></div>' +
        '<div class="so26-badge">WINTER CLEARANCE</div>' +
        '<div class="so26-hero-row"><span class="so26-hero-18">18%</span><span class="so26-hero-off">OFF</span></div>' +
        '<h2 class="so26-title">보유재고 전량 <em>18% 즉시 할인</em> · 기본 15% 유지</h2>' +
        '<p class="so26-sub">5만 원 이상 전 상품 기본 15% 유지 · 창고 보유재고 옵션은 추가 혜택 18% 적용</p>' +
        '<ul class="so26-list">' +
          '<li><b>01</b><strong>창고 보유재고 18%</strong> · 무재고 사입 옵션은 기본 <strong>15%</strong> 자동 적용</li>' +
          '<li><b>02</b><strong>재고 소진 즉시 15% 복귀</strong> · 5만 원 미만 · 27SS 봄 신상 정상가</li>' +
          '<li><b>03</b>회원가입 고객 누구나 횟수 제한 없음 · <strong>3만 원 이상 무료배송</strong></li>' +
        '</ul>' +
        '<div class="so26-easypay">' +
          '<div class="so26-ep-row"><strong>간편회원가입!</strong><span class="so26-mk-row">' + MK_KAKAO + MK_NAVER + '</span></div>' +
          '<div class="so26-ep-row"><strong>간편결제 가능!</strong><span class="so26-mk-row">' + MK_KPAY + MK_NPAY + '</span></div>' +
          '<div class="so26-ep-note">로그인 후 [바로 구매] 주문서에서 18%·15% 할인가 그대로 1초 결제</div>' +
        '</div>' +
        '<a class="so26-cta" href="' + ctaHref + '">' + ctaText + '</a>' +
        '<p class="so26-foot">※ 공식 온라인 스토어(leidu.co.kr) 단독 · 재고 소진 시까지 진행됩니다.<br>※ 기존 회원등급 할인과 중복 적용되지 않으며, 27SS 봄 신상은 제외됩니다.</p>' +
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
      popupDismissedInPage = true;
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
    if ((!CLR_ENABLED || !hasActive18()) && !PREVIEW) return;
    if (document.getElementById('leidu-so26-promobar')) return;
    var hero = document.querySelector('.leidu-hero');
    if (!hero) return;

    var CLEARANCE_SLIDE = {
      isSeasonOff: true,
      tagHtml: '<span class="so26-tag-w">WINTER </span>CLEARANCE',
      titleHtml: '<strong class="so26-bar-pct">보유재고 18% OFF</strong> · <span class="so26-pc-only">전 상품 기본 15% 유지 · 재고 소진 시 즉시 15% 복귀</span><span class="so26-mo-only">기본 15% 유지</span>',
      cta: '혜택 보기 →',
      url: '#clearance-18'
    };

    var slides = [
      CLEARANCE_SLIDE,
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
    bar.setAttribute('aria-label', '주요 소식 및 클리어런스 18% 혜택');
    bar.innerHTML =
      '<div class="leidu-promo-left">' +
        '<span class="leidu-promo-tag">' + CLEARANCE_SLIDE.tagHtml + '</span>' +
        '<span class="leidu-promo-index" aria-hidden="true">01 / 03</span>' +
        '<div class="leidu-promo-dots" role="tablist" aria-label="배너 전환"></div>' +
      '</div>' +
      '<a class="leidu-promo-link" href="#clearance-18">' +
        '<span class="leidu-promo-title">' + CLEARANCE_SLIDE.titleHtml + '</span>' +
        '<span class="leidu-promo-cta">혜택 보기 →</span>' +
      '</a>' +
      '<div class="leidu-promo-right">' +
        '<a class="leidu-promo-allmag" href="/benefit.html">멤버십 혜택</a>' +
        '<a class="leidu-promo-subnav" href="/board/gallery/list.html?board_no=8">전체 매거진</a>' +
      '</div>';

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
            applySlide(curIdx);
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
        applySlide(curIdx);
      }, 6400);
    }

    linkEl.addEventListener('click', function (e) {
      if (slides[curIdx] && slides[curIdx].isSeasonOff) {
        e.preventDefault();
        openPopup(true);
      }
    });
    tagEl.addEventListener('click', function () {
      if (slides[curIdx] && slides[curIdx].isSeasonOff) openPopup(true);
    });
    bar.addEventListener('mouseenter', function () { hovered = true; });
    bar.addEventListener('mouseleave', function () { hovered = false; });

    renderDots();
    applySlide(0);
    restartCycle();

    try {
      var bucket10m = Math.floor(Date.now() / 600000);
      fetch(MANIFEST_URL + '?v=clr27_' + bucket10m, { mode: 'cors' })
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
            slides = [CLEARANCE_SLIDE].concat(others);
            if (curIdx >= slides.length) curIdx = 0;
            renderDots();
            applySlide(curIdx);
          }
        }).catch(function () {});
    } catch (_) {}
  }

  var syncBusy = false;
  var syncTimer = null;
  var stateLoaded = false;
  var stateLoadFailed = false;
  var stateFetchSeq = 0;
  var lastStateLoadedAt = 0;
  var lastStateAttemptAt = 0;
  var STATE_POLL_MS = 10000;
  var STATE_STALE_MS = 12000;
  var STATE_WATCH_MS = 1000;

  function parseWon(txt) {
    var m = String(txt || '').match(/\d[\d,]*/);
    if (!m) return 0;
    var n = parseInt(m[0].replace(/,/g, ''), 10);
    return isFinite(n) && n > 0 ? n : 0;
  }
  function formatWon(n) {
    return Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원';
  }
  function calcRate(base, rate) {
    var disc = Math.floor((base * rate) / 100);
    return { base: base, rate: rate, disc: disc, price: Math.max(0, base - disc) };
  }
  function tierForProductNo(pno) {
    if (!CLR_ENABLED || !pno) return 0;
    if (P18_SET[pno]) return RATE_18;
    if (P15_SET[pno]) return RATE_15;
    return 0;
  }
  function isPendingGuestGuard(pno, logged) {
    if (logged || !pno) return false;
    var stale = !stateLoaded || (lastStateLoadedAt > 0 && (Date.now() - lastStateLoadedAt) > STATE_STALE_MS);
    return stale || (!!GUARD_SET[pno] && !P18_SET[pno]);
  }
  function extractPnoFromHref(href) {
    var s = String(href || '');
    var m1 = s.match(/[?&]product_no=(\d+)/);
    if (m1) return parseInt(m1[1], 10);
    var m2 = s.match(/\/product\/[^/?#]+\/(\d+)(?:\/|$|\?|#)/);
    if (m2) return parseInt(m2[1], 10);
    return 0;
  }
  function extractPnoFromCard(card) {
    var id = String(card.id || '');
    var mi = id.match(/(\d+)$/);
    if (mi) return parseInt(mi[1], 10);
    var a = card.querySelector('a[href]');
    return a ? extractPnoFromHref(a.getAttribute('href')) : 0;
  }
  function extractPnoFromHero(el) {
    var col = el.closest ? el.closest('.leidu-runway-col') : null;
    if (col) {
      var dp = parseInt(col.getAttribute('data-product-no') || '0', 10);
      if (dp > 0) return dp;
      var a = col.querySelector('a[href]');
      if (a) return extractPnoFromHref(a.getAttribute('href'));
    }
    return extractPnoFromHref(el.getAttribute('href'));
  }
  function extractPdpProductNo() {
    var fromUrl = extractPnoFromHref(location.pathname + location.search);
    if (fromUrl > 0) return fromUrl;
    var inp = document.querySelector('input[name="product_no"]');
    if (inp && /^\d+$/.test(String(inp.value || ''))) return parseInt(inp.value, 10);
    if (window.iProductNo && Number(window.iProductNo) > 0) return Number(window.iProductNo);
    return 0;
  }

  function clearRenderedMutations() {
    var guardedGuest = !isLoggedIn() && !!GUARD_SET[extractPdpProductNo()];
    document.documentElement.classList.toggle('leidu-clr18-guest-pdp', guardedGuest);
    if (guardedGuest) {
      var wrapG = document.querySelector('.xans-product-detail .infoArea .leidu-pdp-benefit-wrap');
      if (wrapG) {
        wrapG.style.display = 'none';
        wrapG.dataset.so26Sig = '';
      }
      var tb = document.querySelector('.xans-product-detail .infoArea .leidu-pdp-total-benefit');
      if (tb) {
        tb.style.display = 'none';
        tb.dataset.so26Sig = '';
      }
      var exp = document.getElementById('leidu-express-pay-notice');
      if (exp) {
        exp.dataset.so26Patched = 'guard:0';
        exp.innerHTML = '<strong>비회원 간편결제 안내</strong><span> · 가격 점검 중으로 비회원 간편결제가 일시 제한됩니다. 카카오·네이버 1초 로그인 후 [바로 구매]를 이용해 주세요.</span>';
      }
    }
    var bar = document.getElementById('leidu-so26-promobar');
    if (bar && bar.parentNode) bar.parentNode.removeChild(bar);
    var ov = document.getElementById('leidu-so26-overlay');
    if (ov && ov.parentNode) ov.parentNode.removeChild(ov);
    var rows = document.querySelectorAll('.leidu-so26-card-row, .leidu-so26-hero-price');
    for (var i = 0; i < rows.length; i++) rows[i].remove();
    var muted = document.querySelectorAll('.leidu-so26-orig-muted');
    for (var j = 0; j < muted.length; j++) muted[j].classList.remove('leidu-so26-orig-muted');
    var hiddenSales = document.querySelectorAll('.leidu-so26-hide-native-sale');
    for (var k = 0; k < hiddenSales.length; k++) hiddenSales[k].classList.remove('leidu-so26-hide-native-sale');
    var replaced = document.querySelectorAll('.leidu-so26-hero-replaced');
    for (var l = 0; l < replaced.length; l++) replaced[l].classList.remove('leidu-so26-hero-replaced');
  }

  function syncClearancePrices() {
    if (syncBusy) return;
    if (!CLR_ENABLED) {
      clearRenderedMutations();
      return;
    }
    syncBusy = true;
    try {
      var logged = isLoggedIn();
      var retHref = '/member/login.html?returnUrl=' + encodeURIComponent(location.pathname + location.search);

      /* 1) PDP */
      var detail = document.querySelector('.xans-product-detail .infoArea');
      if (detail) {
        var pdpNo = extractPdpProductNo();
        var pdpRate = tierForProductNo(pdpNo);
        var priceSpan = detail.querySelector('#span_product_price_text');
        var base = priceSpan ? (parseInt(priceSpan.dataset.leiduBasePrice || '0', 10) || parseWon(priceSpan.textContent)) : 0;
        var saleSpan = detail.querySelector('#span_product_price_sale');
        var liveSale = saleSpan ? parseWon(saleSpan.textContent) : 0;
        if (logged && base >= MIN_PRICE && liveSale > 0 && liveSale < base) {
          if (liveSale === calcRate(base, RATE_18).price) pdpRate = RATE_18;
          else if (liveSale === calcRate(base, RATE_15).price) pdpRate = RATE_15;
        }
        var isGuardedPdp = !!GUARD_SET[pdpNo];
        var pendingGuest = isPendingGuestGuard(pdpNo, logged);
        var shouldGuestGuard = (!logged && base >= MIN_PRICE && (pdpRate === RATE_18 || isGuardedPdp || (pdpRate > 0 && pendingGuest)));
        document.documentElement.classList.toggle('leidu-clr18-guest-pdp', shouldGuestGuard);

        if (pdpRate > 0 && base >= MIN_PRICE) {
          var mLine = document.getElementById('leidu-gm-pdp-member-line');
          var wrap = detail.querySelector('.leidu-pdp-benefit-wrap');
          var tb = detail.querySelector('.leidu-pdp-total-benefit');
          var exp = document.getElementById('leidu-express-pay-notice');

          if (pendingGuest) {
            var guardSig = 'clr_guard:' + base + ':0';
            if (mLine && mLine.dataset.so26Sig !== guardSig) {
              mLine.dataset.so26Sig = guardSig;
              mLine.innerHTML =
                '<div class="gm-ml-left"><span class="gm-ml-main">회원 전용 혜택 적용 대상</span><span class="gm-ml-sub">로그인 후 주문서에서 현재 적용 가능한 회원 혜택가가 자동 반영됩니다</span></div>' +
                '<a class="gm-ml-cta" href="' + retHref + '">로그인 · 1초 가입 →</a>';
            }
            if (wrap) {
              wrap.style.display = 'none';
              wrap.dataset.so26Sig = '';
            }
            if (tb) {
              tb.style.display = 'none';
              tb.dataset.so26Sig = '';
            }
            if (exp && exp.dataset.so26Patched !== 'guard:pg') {
              exp.dataset.so26Patched = 'guard:pg';
              exp.innerHTML = '<strong>비회원 간편결제 안내</strong><span> · 회원 전용 혜택 확인 중입니다. 카카오·네이버 1초 로그인 후 [바로 구매]를 이용해 주세요.</span>';
            }
          } else {
            var c = calcRate(base, pdpRate);
            var is18 = pdpRate === RATE_18;
            var sigKey = 'clr' + pdpRate + ':' + base + ':' + (logged ? 1 : 0);
            var badgeTxt = is18 ? '보유재고 18%' : '시즌오프 15%';
            var mainTxt = is18
              ? (logged ? ('보유재고 클리어런스 18% ' + formatWon(c.price)) : ('보유재고 클리어런스 회원가 ' + formatWon(c.price)))
              : (logged ? ('윈터 시즌오프 15% 적용가 ' + formatWon(c.price)) : ('윈터 시즌오프 회원가 ' + formatWon(c.price)));
            var subTxt = is18
              ? '보유재고 옵션 18% · 무재고 사입 옵션 기본 15% · 재고 소진 시 즉시 15% 복귀'
              : (logged
                ? ('단일 5만 원+ 회원 누구나 15% 자동 할인 (-' + formatWon(c.disc) + ') · 간편결제 가능')
                : '단일 5만 원+ 회원가입 고객 누구나 15% 즉시 할인 · 카카오·네이버 간편가입');

            if (mLine && mLine.dataset.so26Sig !== sigKey) {
              mLine.dataset.so26Sig = sigKey;
              var rightHtml = logged
                ? ('<span class="gm-ml-tag">' + badgeTxt + '</span>')
                : ('<a class="gm-ml-cta" href="' + retHref + '">로그인 · 1초 가입 →</a>');
              mLine.innerHTML =
                '<div class="gm-ml-left"><span class="gm-ml-main">' + mainTxt + '</span><span class="gm-ml-sub">' + subTxt + '</span></div>' +
                rightHtml;
            }

            if (wrap) {
              wrap.style.display = '';
              if (wrap.dataset.so26Sig !== sigKey) {
                wrap.dataset.so26Sig = sigKey;
                wrap.innerHTML =
                  '<div class="leidu-pdp-mp-main">' +
                    '<strong class="leidu-pdp-mp-rate">' + pdpRate + '%</strong>' +
                    '<strong class="leidu-pdp-mp-val">' + formatWon(c.price) + '</strong>' +
                    '<span class="leidu-pdp-mp-save">-' + formatWon(c.disc) + ' 즉시 할인</span>' +
                    '<span class="leidu-pdp-mp-badge">' + badgeTxt + '</span>' +
                  '</div>' +
                  '<div class="leidu-pdp-mp-sub">' + subTxt + '</div>';
              }
            }

            var totalBox = detail.querySelector('.totalPrice');
            var totalEm = totalBox ? (totalBox.querySelector('.total em') || totalBox.querySelector('em')) : null;
            var rawTotal = totalEm ? parseWon(totalEm.textContent) : 0;
            if (tb && rawTotal >= MIN_PRICE) {
              if (!logged && pdpRate === RATE_15 && rawTotal > base && (!stateLoaded || isGuardedPdp)) {
                tb.style.display = 'none';
                tb.dataset.so26Sig = '';
              } else {
                var tc = calcRate(rawTotal, pdpRate);
                var tbKey = 'clr' + pdpRate + 'tb:' + rawTotal + ':' + (logged ? 1 : 0);
                if (tb.dataset.so26Sig !== tbKey) {
                  tb.dataset.so26Sig = tbKey;
                  tb.style.display = 'flex';
                  tb.innerHTML =
                    '<span class="leidu-pdp-tb-label">' + (is18
                      ? '보유재고 18% / 사입옵션 15% 혜택 적용가 (공식몰 주문서)'
                      : (logged ? '윈터 시즌오프 15% 즉시할인 적용가 (공식몰 주문서)' : '윈터 시즌오프 회원가 (15% 즉시할인 · 가입 즉시 적용)')) + '</span>' +
                    '<span class="leidu-pdp-tb-right">' +
                      '<strong class="leidu-pdp-tb-val">' + formatWon(tc.price) + '</strong>' +
                      '<span class="leidu-pdp-tb-save">(-' + formatWon(tc.disc) + ' 할인)</span>' +
                    '</span>';
                }
              }
            }

            var expKey = 'clr' + pdpRate + ':' + (logged ? 1 : 0);
            if (exp && exp.dataset.so26Patched !== expKey) {
              exp.dataset.so26Patched = expKey;
              if (shouldGuestGuard) {
                exp.innerHTML = '<strong>비회원 간편결제 안내</strong><span> · 보유재고 18% 클리어런스 및 사입옵션 15% 혜택은 회원 전용입니다. 비회원 결제 시 정상가 이상이 청구될 수 있어 카카오·네이버 1초 로그인 후 [바로 구매]를 이용해 주세요.</span>';
              } else if (is18) {
                exp.innerHTML = '<strong>혜택 결제 안내</strong><span> · 보유재고 옵션 18% · 무재고 사입 옵션 기본 15% 할인은 상단 [바로 구매 / 장바구니] 공식몰 주문서에서 카카오페이·네이버페이 간편결제로 자동 적용됩니다.</span>';
              } else {
                exp.innerHTML = '<strong>혜택 결제 안내</strong><span> · 윈터 시즌오프 15% 즉시할인(단일 5만 원↑ · 회원 누구나)은 상단 [바로 구매 / 장바구니] 공식몰 주문서에서 카카오페이·네이버페이 간편결제로 자동 적용됩니다. (비회원 N pay · 톡체크아웃 간편구매 제외)</span>';
              }
            }
          }
        }
      } else {
        document.documentElement.classList.remove('leidu-clr18-guest-pdp');
      }

      /* 2) Product List & Main Cards (.prdList li) */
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
          cBase = parseWon(clone.textContent);
          if (cBase > 0) priceLi.dataset.leiduBasePrice = String(cBase);
        }
        var cardPno = extractPnoFromCard(card);
        var cardRate = tierForProductNo(cardPno);
        var descBox = spec.parentNode;
        var existingRow = descBox.querySelector(':scope > .leidu-so26-card-row');
        if (cardRate === 0 || cBase < MIN_PRICE || isPendingGuestGuard(cardPno, logged)) {
          if (priceLi.classList.contains('leidu-so26-orig-muted')) priceLi.classList.remove('leidu-so26-orig-muted');
          var clrSales = spec.querySelectorAll(':scope > li.leidu-so26-hide-native-sale');
          for (var csi = 0; csi < clrSales.length; csi++) clrSales[csi].classList.remove('leidu-so26-hide-native-sale');
          if (existingRow) existingRow.remove();
          continue;
        }
        var cc = calcRate(cBase, cardRate);
        var cKey = 'clr' + cardRate + 'c:' + cBase + ':' + (logged ? 1 : 0);
        if (!priceLi.classList.contains('leidu-so26-orig-muted')) priceLi.classList.add('leidu-so26-orig-muted');
        var nativeSales = spec.querySelectorAll(':scope > li.deco_sale_price, :scope > li.deco_member_sale_price, :scope > li.deco_optimum_price, :scope > li.deco_member_optimum_price');
        for (var ns = 0; ns < nativeSales.length; ns++) {
          if (!nativeSales[ns].classList.contains('leidu-so26-hide-native-sale')) nativeSales[ns].classList.add('leidu-so26-hide-native-sale');
        }
        var row = existingRow;
        if (!row) {
          row = document.createElement('div');
          row.className = 'leidu-so26-card-row';
          spec.insertAdjacentElement('afterend', row);
        }
        row.classList.toggle('is-clr18', cardRate === RATE_18);
        if (row.dataset.so26Sig !== cKey) {
          row.dataset.so26Sig = cKey;
          row.title = cardRate === RATE_18
            ? '보유재고 클리어런스 18% · 무재고 사입 옵션 기본 15%'
            : '윈터 시즌오프 · 단일 5만 원 이상 전 상품 회원가입 고객 누구나 15% 즉시 할인';
          var saveLabel = cardRate === RATE_18
            ? (logged ? ('보유재고 -' + formatWon(cc.disc)) : '보유재고 18%')
            : (logged ? ('시즌오프 -' + formatWon(cc.disc)) : '시즌오프 15%');
          row.innerHTML =
            '<strong class="so26-rate">' + cardRate + '%</strong>' +
            '<strong class="so26-val">' + formatWon(cc.price) + '</strong>' +
            '<span class="so26-save">' + saveLabel + '</span>';
        }
      }

      /* 3) Runway Hero Cards (.leidu-col-price) */
      var hPrices = document.querySelectorAll('.leidu-runway-col .leidu-col-price, .leidu-runway-price');
      for (var j = 0; j < hPrices.length; j++) {
        var el = hPrices[j];
        var parentMeta = el.parentNode;
        if (!parentMeta) continue;
        var rawAttr = el.getAttribute('data-raw-price') || '';
        var hBase = parseWon(rawAttr) || parseInt(el.dataset.leiduHeroBase || '0', 10) || (!el.querySelector('.leidu-mbp-wrap') ? parseWon(el.textContent) : 0);
        var hPno = extractPnoFromHero(el);
        var hRate = tierForProductNo(hPno);
        var sib = parentMeta.querySelector(':scope > .leidu-so26-hero-price');
        if (hRate === 0 || hBase < MIN_PRICE || isPendingGuestGuard(hPno, logged)) {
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
        sib.classList.toggle('is-clr18', hRate === RATE_18);
        var hc = calcRate(hBase, hRate);
        var hKey = 'clr' + hRate + 'h:' + hBase + ':' + (logged ? 1 : 0);
        if (sib.dataset.so26Sig !== hKey) {
          sib.dataset.so26Sig = hKey;
          var hSave = hRate === RATE_18
            ? (logged ? ('-' + formatWon(hc.disc) + ' 보유재고') : '보유재고 18%')
            : (logged ? ('-' + formatWon(hc.disc) + ' 시즌오프') : '회원 15%');
          sib.innerHTML =
            '<span class="so26-hw">' +
              '<span class="so26-ho">' + formatWon(hc.base) + '</span>' +
              '<span class="so26-hr">' +
                '<strong class="so26-hr-rate">' + hRate + '%</strong>' +
                '<strong class="so26-hr-val">' + formatWon(hc.price) + '</strong>' +
                '<span class="so26-hr-tag">' + hSave + '</span>' +
                '<em>→</em>' +
              '</span>' +
            '</span>';
        }
      }
    } finally {
      syncBusy = false;
    }
  }

  function schedulePriceSync() {
    if (syncTimer) return;
    syncTimer = setTimeout(function () {
      syncTimer = null;
      syncClearancePrices();
      if (!isLoggedIn()) {
        var now = Date.now();
        var loadedAge = lastStateLoadedAt > 0 ? (now - lastStateLoadedAt) : (STATE_STALE_MS + 1);
        var attemptAge = lastStateAttemptAt > 0 ? (now - lastStateAttemptAt) : STATE_POLL_MS;
        if ((!stateLoaded || loadedAge >= STATE_POLL_MS) && attemptAge >= STATE_POLL_MS) {
          loadLiveState(loadedAge >= STATE_STALE_MS);
        }
      }
    }, 60);
  }

  function loadLiveState(invalidateNow) {
    if (invalidateNow && !isLoggedIn()) {
      stateLoaded = false;
      syncClearancePrices();
    }
    var reqStartedAt = Date.now();
    lastStateAttemptAt = reqStartedAt;
    var seq = ++stateFetchSeq;
    try {
      fetch(STATE_URL + '?v=clr27_' + Date.now(), { mode: 'cors', cache: 'no-store' })
        .then(function (r) {
          if (seq !== stateFetchSeq) return null;
          if (!r.ok) {
            stateLoadFailed = true;
            if (!isLoggedIn()) stateLoaded = false;
            syncClearancePrices();
            return null;
          }
          return r.json();
        })
        .then(function (data) {
          if (seq !== stateFetchSeq) return;
          if (!data || typeof data !== 'object') return;
          if (!isLoggedIn() && (Date.now() - reqStartedAt) >= STATE_STALE_MS) {
            stateLoaded = false;
            stateLoadFailed = true;
            syncClearancePrices();
            return;
          }
          stateLoaded = true;
          stateLoadFailed = false;
          lastStateLoadedAt = reqStartedAt;
          GUARD_SET = setFromList(data.guard_pnos || []);
          if (data.enabled === false) {
            CLR_ENABLED = false;
            clearRenderedMutations();
            return;
          }
          CLR_ENABLED = true;
          if (typeof data.rate_18 === 'number' && data.rate_18 > 0) RATE_18 = data.rate_18;
          if (typeof data.rate_15 === 'number' && data.rate_15 > 0) RATE_15 = data.rate_15;
          if (typeof data.min_price === 'number' && data.min_price >= 0) MIN_PRICE = data.min_price;
          if (Array.isArray(data.p18)) P18_SET = setFromList(data.p18);
          if (Array.isArray(data.p15)) P15_SET = setFromList(data.p15);
          if ((isMainPage() || PREVIEW) && hasActive18()) {
            mountPromoBar();
            openPopup(false);
          }
          syncClearancePrices();
        }).catch(function () {
          if (seq !== stateFetchSeq) return;
          stateLoadFailed = true;
          if (!isLoggedIn()) stateLoaded = false;
          syncClearancePrices();
        });
    } catch (_) {
      if (seq !== stateFetchSeq) return;
      stateLoadFailed = true;
      if (!isLoggedIn()) stateLoaded = false;
      syncClearancePrices();
    }
  }

  function boot() {
    ensureStyle();
    if (isMainPage() || PREVIEW) {
      mountPromoBar();
      openPopup(false);
    }
    syncClearancePrices();
    loadLiveState(false);
    setTimeout(syncClearancePrices, 350);
    setTimeout(syncClearancePrices, 1000);
    setTimeout(syncClearancePrices, 2200);
    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible' && !isLoggedIn()) {
        loadLiveState(true);
      }
    });
    window.addEventListener('focus', function () {
      if (!isLoggedIn()) {
        loadLiveState(true);
      }
    });
    window.addEventListener('pageshow', function (e) {
      if (e && e.persisted && !isLoggedIn()) {
        loadLiveState(true);
      }
    });
    if (document.querySelector('.xans-product-detail .infoArea, .prdList, .leidu-runway-col')) {
      setInterval(function () {
        if (isLoggedIn() || document.visibilityState === 'hidden') return;
        var now = Date.now();
        var loadedAge = lastStateLoadedAt > 0 ? (now - lastStateLoadedAt) : (STATE_STALE_MS + 1);
        var attemptAge = lastStateAttemptAt > 0 ? (now - lastStateAttemptAt) : STATE_POLL_MS;
        if (loadedAge >= STATE_STALE_MS && stateLoaded) {
          stateLoaded = false;
          syncClearancePrices();
        }
        if (loadedAge >= STATE_POLL_MS && attemptAge >= STATE_POLL_MS) {
          loadLiveState(false);
        }
      }, STATE_WATCH_MS);
    }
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
    syncClearancePrices();
  });
})();
