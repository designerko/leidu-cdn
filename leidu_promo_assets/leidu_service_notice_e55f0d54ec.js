// SDK identity and legacy session recovery. The widget can send chat without push support.
export async function ensureMemberId() {
  let id = window.leiduDetectMemberId?.() || "";
  const c = window.CAPP_ASYNC_METHODS, on = !!document.querySelector(".xans-layout-statelogon");
  if (id || c?.IS_LOGIN === false || (!c?.IS_LOGIN && !on && !/\biscache=F\b/.test(document.cookie))) return id;
  try { if (c?.member?.cacheReady) await Promise.race([Promise.resolve(c.member.cacheReady()), new Promise(r => setTimeout(r, 1000))]); } catch (_) {}
  if ((id = window.leiduDetectMemberId?.() || "")) return id;
  if (window.CAFE24API?.getMemberID) {
    id = await new Promise(r => { const t = setTimeout(() => r(""), 700); try { window.CAFE24API.getMemberID((e, v) => { clearTimeout(t); r(String((typeof e === "string" ? e : (v?.id?.member_id || v?.member_id || e?.id?.member_id)) || "").trim()); }); } catch (_) { clearTimeout(t); r(""); } });
    if (id && !id.includes("{$")) { try { sessionStorage.setItem("leidu_synced_mid_v1", id); } catch (_) {} return id; }
  }
  for (let i = 0; i < 6 && !(id = window.leiduDetectMemberId?.() || ""); i++) await new Promise(r => setTimeout(r, 120));
  return id;
}

// Keep only writes that failed, for this dialog and this account, until storage accepts them.
const unwritten = new WeakMap();
function transient(dialog,key) {
  const entry = unwritten.get(dialog);
  return entry?.key === key ? entry.items : {};
}

export function recover({dialog, read, write, pending, memoryOnly, PENDING_KEY, DRAFT_KEY, input, editing}) {
  if (!memoryOnly && read(PENDING_KEY)?.client_id !== pending.client_id) return read(DRAFT_KEY);
  const draft = read(DRAFT_KEY);
  const local = editing?.text && editing.text === input.value ? editing : null;
  const missing = {...transient(dialog,DRAFT_KEY), [pending.client_id]:pending};
  const previous = {...draft?.previous, ...missing};
  const source = draft?.text ? draft : local || pending;
  const saved = {text:source.text, context:source.context, previous};
  write(DRAFT_KEY,saved);
  const persisted = JSON.stringify(read(DRAFT_KEY)) === JSON.stringify(saved);
  if (persisted) unwritten.delete(dialog);
  else unwritten.set(dialog,{key:DRAFT_KEY,items:missing});
  const current = local ? {...local,previous} : saved;
  showRecovery(dialog,current,read,write,DRAFT_KEY);
  if (!local) input.value = saved.text;
  if (persisted && !memoryOnly && read(PENDING_KEY)?.client_id === pending.client_id) write(PENDING_KEY,null);
  return current;
}

export function showRecovery(dialog,draft,read,write,key) {
  dialog.querySelector(".leidu-unsent")?.remove();
  const unsaved = transient(dialog,key);
  const originals = {...draft?.previous, ...unsaved};
  if (!Object.keys(originals).length) return;
  const note = document.createElement("details"), title = document.createElement("summary");
  note.className = "leidu-unsent";
  note.style.cssText = "flex:none;max-height:25%;overflow:auto;overflow-wrap:anywhere;white-space:pre-wrap;padding:6px 14px";
  title.textContent = Object.keys(unsaved).length ? "기기 저장 공간이 부족합니다. 창을 닫기 전에 이전 문의를 복사해 주세요." :
    "이전 문의의 전송 여부를 확인할 수 없어요. 다시 보내기 전에 원문을 확인해 주세요.";
  note.append(title);
  for (const [id, item] of Object.entries(originals)) {
    const original = document.createElement("p"), dismiss = document.createElement("button");
    original.textContent = item.text;
    dismiss.type = "button";
    dismiss.textContent = "보관된 원문 지우기";
    dismiss.onclick = () => {
      const latest = read(key);
      if (latest?.previous?.[id]) {
        delete latest.previous[id];
        write(key,latest);
        if (read(key)?.previous?.[id]) return;
      }
      delete transient(dialog,key)[id];
      if (draft?.previous) delete draft.previous[id];
      showRecovery(dialog,read(key),read,write,key);
    };
    note.append(original,dismiss);
  }
  dialog.querySelector(".leidu-messenger-context").after(note);
}

// The SDK proof travels only in the existing authenticated session request.
function loginProof() {
  try {
    const app = 'AO5HHlRfJy6JfxRZ0PtWfE';
    const sdk = window.CAFE24API;
    if (location.origin !== 'https://leidu.co.kr' || Number(sdk?.SHOP_NO) !== 1 || !window.CAPP_ASYNC_METHODS?.IS_LOGIN) return;
    return new Promise(resolve => {
      const timeout = setTimeout(resolve, 1400);
      (sdk.init(app) || sdk).getEncryptedMemberId(app, (error, value) => {
        clearTimeout(timeout);
        resolve(error ? undefined : value?.member_id);
      });
    }).catch(() => undefined);
  } catch (_) { return undefined; }
}

export async function mount({dialog,offerApp,api,pageContext,current,sessionKey,returnKey}) {
      const session = current();
      const generation = dialog.noticeView = Symbol();
      dialog.querySelector('.leidu-service-notice')?.remove();
      if (!session?.room_id) return;
      const room_id = session.room_id, member = pageContext().member_id;
      const stillHere = () => dialog.noticeView === generation && current()?.room_id === room_id && current()?.session_token === session.session_token && member === pageContext().member_id;
      let revision = null, verify = false, removalOnly = false;
      const request = async (action, subscription) => {
        const login_proof = member && !returnKey && !action.startsWith('device_') ? await loginProof() : undefined;
        if (!stillHere()) throw Error();
        const response = await api("/session", {method: "POST", body: {room_id, context: pageContext(), service_notice: {action, subscription, revision, member, login_proof}}});
        if (typeof response.service_enabled !== "boolean" || !stillHere()) throw Error();
        if (action !== 'device_status' || response.service_enabled || response.removal_only) {
          revision = response.revision;
          verify = response.verification_required === true;
          removalOnly = response.removal_only === true;
        }
        return response.service_enabled || removalOnly;
      };
      const getDevice = async () => (await (await navigator.serviceWorker?.getRegistration('/'))?.pushManager?.getSubscription())?.toJSON();
      let sub = await getDevice().catch(() => null);
      if (!member && !returnKey) return offerApp(dialog, false);
      const load = async () => {
        const any = await request('status');
        const local = Boolean(sub && await request('device_status',sub));
        return [local, !local && any];
      };
      let [enabled, other] = await load();
      if (!stillHere()) return;
      if (!dialog.querySelector('.leidu-service-notice')) dialog.querySelector('.leidu-messenger-context').insertAdjacentHTML('afterend', "<section class=\"leidu-service-notice\" hidden style=\"padding:8px 16px;font-size:12px;line-height:1.6;background:#f4f7f6\"><span aria-live=\"polite\"></span> <button type=\"button\" style=\"border:1px solid #486b60;border-radius:6px;padding:5px 9px;background:white;color:#21433a\"></button></section>");
      const host = dialog.querySelector('.leidu-service-notice');
      function onSessionChange(event) {
        if (!host.isConnected || (event.key === sessionKey && !stillHere())) {
          window.removeEventListener('storage', onSessionChange);
          host.remove();
        }
      }
      window.addEventListener('storage', onSessionChange);
      const button = host.querySelector('button'), info = host.querySelector('span');
      function display() {
        host.dataset.recheck = String(verify);
        offerApp(dialog, enabled || other);
        if (verify) {
          host.hidden = !member;
          info.textContent = "로그인 후 이 상담에서 문의를 보내면 알림을 신청할 수 있어요. 이미 문의하셨다면 연결을 다시 확인해 주세요.";
          button.textContent = "연결 상태 확인";
          return;
        }
        button.textContent = other ? "기존 기기 알림 끄기" : enabled ? "자체톡 알림 끄기" : "자체톡 알림 받기";
        info.textContent = removalOnly ? "이전 기기 등록이 남아 있습니다. 기존 연결을 해제한 뒤 다시 신청해 주세요." : other ? "다른 기기의 자체톡 알림을 끄고 이 기기에서 다시 신청할 수 있어요." : enabled ? "상담 답변은 자체톡으로 안내 중입니다. 끄거나 받지 못하면 알림톡 또는 문자로 안내할 수 있어요. 주문과 배송은 기존 방식으로 안내합니다." : "상담·주문·배송 안내를 자체톡으로 받으시겠어요? 주문·배송은 연동 후 적용됩니다. 미신청 시 알림톡 또는 문자로 안내할 수 있어요.";
        host.hidden = !enabled && !other && !member;
      }
      display();
      button.onclick = async () => {
        if (!stillHere()) { host.remove(); return; }
        button.disabled = true;
        try {
          if (verify) {
            [enabled, other] = await load();
            return display();
          }
          if (other) {
            other = await request('disable');
            display();
            return;
          }
          if (enabled) {
            enabled = await request("device_disable",sub);
            host.hidden = true;
            return offerApp(dialog, 'disabled');
          }
          if (!window.Notification || !window.PushManager || !navigator.serviceWorker) {
            info.textContent = "기본 브라우저에서 열어 주세요. 아이폰은 홈 화면에 추가 후 실행해 주세요.";
            return;
          }
          if (await Notification.requestPermission() !== 'granted') {
            info.textContent = "기기에서 알림을 허용해 주세요. 상담은 계속 이용할 수 있어요.";
            return;
          }
          await navigator.serviceWorker.register('/leidu_sw.js', {scope: '/'});
          const sw = await navigator.serviceWorker.ready;
          const active = await sw.pushManager.getSubscription() || await sw.pushManager.subscribe({userVisibleOnly:true,applicationServerKey: "BH1IT5gvbs_MvDtKa-acm8U5CoU-04Gyx70uf85T1TVlVJAX-6BDGrHDQHX8Zt2nTeg5BwUFmu3-t1eneHAN-y4"});
          sub = active.toJSON(); enabled = await request("enable", sub);
          display();
        } catch (_) { info.textContent = "알림 설정을 확인하지 못했어요. 상담은 계속 이용할 수 있어요."; }
        finally { button.disabled = false; }
      };
    }

