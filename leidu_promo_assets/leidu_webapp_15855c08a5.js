// Storefront installation only. No customer, order or subscription data is stored in display preferences.
const ADDED = 'leidu.home.added', LATER = 'leidu.home.later', ACTIVE = 'leidu.home.service';
const read = key => { try { return localStorage.getItem(key); } catch (_) { return null; } };
function remember(key, value) {
  try { if (value) localStorage.setItem(key, value); else localStorage.removeItem(key); } catch (_) {}
}
function removeOffers() {
  document.querySelectorAll('.leidu-home-offer').forEach(node => node.remove());
}
function later() {
  remember(LATER, String(Date.now() + 7 * 86400000));
  removeOffers();
}
function installed() {
  remember(ADDED, '1');
  removeOffers();
}
window.addEventListener('appinstalled', removeOffers);
window.addEventListener('storage', e => {
  if ([ADDED, LATER, ACTIVE].includes(e.key) && e.newValue) removeOffers();
});

function placement() {
  const path = location.pathname;
  if (path === '/member/join_result.html') {
    return document.querySelector('#contents .xans-member-joincomplete .joinComplete');
  }
  if (path === '/order/order_result.html') {
    const box = document.querySelector('#mCafe24Order.xans-order-result .resultArea');
    const label = box?.querySelector('.orderNumber')?.textContent || '';
    const id = label.split(':')[1]?.trim();
    if (id && !id.includes('{$')) return box;
  }
  if (path === '/myshop/order/list.html') {
    return document.querySelector('#contents .xans-myshop-orderhistorylistitem, #contents .myshopArea');
  }
}

function instructions(box, ios) {
  box.replaceChildren(box.querySelector('style'));
  box.insertAdjacentHTML('beforeend', '<span role="status"></span><div><a href="https://leidu.co.kr/" target="_blank" rel="noopener noreferrer">레이두 홈 열기 ↗</a><button type="button">닫기</button><button type="button">이미 추가했어요</button></div>');
  box.querySelector('span').textContent = ios
    ? 'Safari에서 leidu.co.kr을 열고 공유 → 홈 화면에 추가를 선택하세요. ‘웹 앱으로 열기’가 보이면 켜고 추가하세요.'
    : 'Chrome에서 leidu.co.kr을 열고 ⋮ 메뉴 → 홈 화면에 추가 → 설치를 눌러 주세요.';
  const [close, done] = box.querySelectorAll('button');
  close.onclick = later;
  done.onclick = installed;
  box.querySelector('a').focus({preventScroll:true});
}

function card(dialog, ios) {
  const box = document.createElement('aside');
  box.className = 'leidu-home-offer';
  box.setAttribute('aria-label', '레이두 웹앱');
  box.innerHTML = `<style>
    .leidu-home-offer {box-sizing:border-box;margin:16px auto;padding:16px;max-width:460px;background:#f7f6f3;color:#24221f;font-size:13px;line-height:1.55;text-align:left;word-break:keep-all;overflow-wrap:anywhere}
    .leidu-home-offer span {display:block;font-size:13px;line-height:1.55;margin-bottom:10px}
    .leidu-home-offer div {display:flex;align-items:center;gap:8px;flex-wrap:wrap}
    .leidu-home-offer button,.leidu-home-offer a {box-sizing:border-box;display:inline-flex;align-items:center;justify-content:center;border:0;border-radius:4px;padding:6px 12px;min-height:40px;background:transparent;color:#494640;font-size:13px;line-height:1.4;cursor:pointer}
    .leidu-home-offer div>:first-child {background:#201e1b;color:#fff;font-weight:600}
    #leidu-messenger .leidu-home-offer {margin:0;padding:5px 14px;flex:none;max-height:24%;overflow:auto}
    @media(max-height:540px){#leidu-messenger .leidu-home-offer{display:none}}
  </style><div><button type="button">홈 화면에 레이두 추가</button><button type="button">다음에</button></div>`;
  if (!dialog) {
    const text = document.createElement('span');
    text.textContent = '홈 화면에서 레이두를 열어 주문 내역과 문의를 확인하세요. 알림은 별도로 신청할 수 있어요.';
    box.querySelector('div').before(text);
  }
  const [add, skip] = box.querySelectorAll('button');
  skip.onclick = later;
  add.onclick = async () => {
    const event = window.LEIDU_PWA_PUSH?.takeInstallPrompt?.();
    if (!event) return instructions(box, ios);
    add.disabled = true;
    try {
      await event.prompt();
      if ((await event.userChoice).outcome === 'accepted') removeOffers();
      else later();
    } catch (_) { instructions(box, ios); }
  };
  return box;
}

export async function offer(dialog, service) {
  if (location.origin !== 'https://leidu.co.kr' || Number(window.CAFE24API?.SHOP_NO) !== 1 || window.top !== window) return;
  if (dialog) {
    // The verified chat state is a display hint only. Never treat marketing consent as service consent.
    remember(ACTIVE, service === true ? '1' : '');
    if (service) return removeOffers();
  }
  const ios = (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1) || /iPad|iPhone|iPod/.test(navigator.userAgent);
  if (!ios && !navigator.userAgent.includes('Android')) return;
  if (navigator.standalone || matchMedia('(display-mode: standalone)').matches) return;
  const anchor = dialog ? dialog.querySelector('.leidu-messenger-context') : placement();
  if (!anchor || (dialog && !dialog.open)) return;
  if (!dialog && read(ACTIVE) && window.Notification?.permission === 'granted') {
    const registration = await navigator.serviceWorker?.getRegistration('/');
    if (await registration?.pushManager?.getSubscription()) return;
    remember(ACTIVE, '');
  }
  if (!anchor.isConnected || read(ADDED) || Number(read(LATER)) > Date.now()) return;
  if (anchor.parentNode.querySelector(':scope > .leidu-home-offer')) return;
  const key = 'leidu.home.seen.' + (dialog ? 'chat' : location.pathname);
  try { if (sessionStorage.getItem(key)) return; } catch (_) {}
  const box = card(dialog, ios);
  if (location.pathname === '/myshop/order/list.html' && !dialog) anchor.before(box);
  else anchor.after(box);
  const visible = new IntersectionObserver(entries => {
    if (!entries.some(entry => entry.isIntersecting)) return;
    try { sessionStorage.setItem(key, '1'); } catch (_) {}
    visible.disconnect();
  });
  visible.observe(box);
  dialog?.addEventListener('close', () => {
    visible.disconnect();
    box.remove();
  }, {once:true});
}
