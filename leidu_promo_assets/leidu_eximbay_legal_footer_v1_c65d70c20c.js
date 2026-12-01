/* LEIDU Global Mall Legal Footer Sync (EN shop4 & JP shop5 — Eximbay Merchant Compliance) */
(function () {
  'use strict';
  if (window.__leiduEximbayLegalFooterV1) return;
  window.__leiduEximbayLegalFooterV1 = true;

  var BIZ_NO = '196-48-00924';
  var JP_ADDR_FULL = '39145 慶尚北道亀尾市ゴア邑ウォンデロ(원대로) 111-8';
  var JP_ADDR_NOZIP = '慶尚北道亀尾市ゴア邑ウォンデロ(원대로) 111-8';

  function detectShop() {
    var p = String(window.location.pathname || '');
    if (p === '/shop4' || p.indexOf('/shop4/') === 0 || window.CAFE24 && Number(window.CAFE24.SDE_SHOP_NUM) === 4) return 4;
    if (p === '/shop5' || p.indexOf('/shop5/') === 0 || window.CAFE24 && Number(window.CAFE24.SDE_SHOP_NUM) === 5) return 5;
    var h = String(window.location.hostname || '').toLowerCase();
    if (h.indexOf('shop4.') === 0) return 4;
    if (h.indexOf('shop5.') === 0) return 5;
    return 0;
  }

  function applyFooterLegal() {
    var shopNo = detectShop();
    if (shopNo !== 4 && shopNo !== 5) return;

    var list = document.querySelector('#footer .bt_info_list, footer .bt_info_list');
    if (list) {
      var existing = list.querySelector('[data-ez-item="company_regno"]');
      var labelText = shopNo === 5 ? '事業者登録番号' : 'Business registration number';
      if (!existing) {
        var row = document.createElement('div');
        row.setAttribute('data-ez-item', 'company_regno');
        var fSpan = document.createElement('span');
        fSpan.setAttribute('data-ez-role', 'field');
        fSpan.textContent = labelText;
        var vSpan = document.createElement('span');
        vSpan.setAttribute('data-ez-role', 'value');
        vSpan.textContent = BIZ_NO;
        row.appendChild(fSpan);
        row.appendChild(vSpan);
        var pres = list.querySelector('[data-ez-item="president_name"]');
        if (pres && pres.nextSibling) {
          list.insertBefore(row, pres.nextSibling);
        } else {
          list.appendChild(row);
        }
      } else {
        var valEl = existing.querySelector('[data-ez-role="value"]');
        if (valEl && valEl.textContent.trim() !== BIZ_NO) valEl.textContent = BIZ_NO;
        existing.classList.remove('displaynone');
        existing.style.display = '';
      }

      if (shopNo === 5) {
        var addrVal = list.querySelector('[data-ez-item="address"] [data-ez-role="value"]');
        if (addrVal && addrVal.textContent.indexOf('ウォンデロ') === -1) {
          addrVal.textContent = JP_ADDR_FULL;
        }
      }
    }

    if (shopNo === 5) {
      var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT, null);
      var node;
      while ((node = walker.nextNode())) {
        var t = node.nodeValue;
        if (!t) continue;
        var next = t;
        if (next.indexOf('ウォンデ') !== -1 && next.indexOf('ウォンデロ') === -1) {
          next = next.replace(/39145\s*慶尚北道亀尾市ゴア邑ウォンデ\s*111-8/g, JP_ADDR_FULL)
                     .replace(/慶尚北道亀尾市ゴア邑ウォンデ\s*111-8/g, JP_ADDR_NOZIP)
                     .replace(/ウォンデ(?=\s*111-8)/g, 'ウォンデロ(원대로)');
        }
        if (next.indexOf('1964800924') !== -1 && (!node.parentElement || node.parentElement.tagName !== 'SCRIPT')) {
          next = next.replace(/\b1964800924\b/g, BIZ_NO);
        }
        if (next !== t) node.nodeValue = next;
      }
    } else if (shopNo === 4) {
      var w4 = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT, null);
      var n4;
      while ((n4 = w4.nextNode())) {
        var t4 = n4.nodeValue;
        if (t4 && t4.indexOf('1964800924') !== -1 && (!n4.parentElement || n4.parentElement.tagName !== 'SCRIPT')) {
          n4.nodeValue = t4.replace(/\b1964800924\b/g, BIZ_NO);
        }
      }
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', applyFooterLegal);
  } else {
    applyFooterLegal();
  }
  window.addEventListener('load', applyFooterLegal);
  setTimeout(applyFooterLegal, 300);
})();
