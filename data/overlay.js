window.COMPONENTS ??= [];

COMPONENTS.push({
  id: 'warning-modal', num: 33, name: 'Warning Modal', nameKo: '경고 모달', cat: 'overlay',
  def: '되돌릴 수 없는 위험한 작업 전에 한 번 더 멈춰 세우는 모달',
  desc: '삭제나 탈퇴처럼 피해가 큰 작업에 쓴다. 무엇이 사라지는지 적고, 버튼에는 ‘확인’ 대신 ‘삭제’처럼 실제 동작을 쓴다.',
  html: `<button class="warn__open">프로젝트 삭제</button>
<dialog class="warn" role="alertdialog" aria-labelledby="warn-title" aria-describedby="warn-text">
  <h3 class="warn__title" id="warn-title">프로젝트를 삭제할까요?</h3>
  <p class="warn__text" id="warn-text">모든 파일이 영구적으로 삭제되며 되돌릴 수 없습니다.</p>
  <form class="warn__actions" method="dialog">
    <button class="warn__btn" autofocus>취소</button>
    <button class="warn__btn warn__btn--main" value="delete">삭제</button>
  </form>
</dialog>
<p class="warn__result" role="status"></p>`,
  css: `.warn__open { padding: 9px 18px; font: inherit; font-size: 14px; color: #fff; background: #dc2626; border: 0; border-radius: 6px; cursor: pointer; }
.warn { width: 320px; max-width: calc(100% - 32px); margin: auto; padding: 24px; color: #18181b; background: #fff; border: 0; border-top: 4px solid #dc2626; border-radius: 12px; box-sizing: border-box; }
.warn::backdrop { background: rgba(24, 24, 27, 0.45); }
.warn__title { margin: 0 0 8px; font-size: 18px; }
.warn__text { margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #52525b; }
.warn__actions { display: flex; justify-content: flex-end; gap: 8px; margin: 0; }
.warn__btn { padding: 9px 16px; font: inherit; font-size: 14px; color: #18181b; background: #fff; border: 1px solid #d4d4d8; border-radius: 6px; cursor: pointer; }
.warn__btn--main { color: #fff; background: #dc2626; border-color: #dc2626; }
.warn__result { min-height: 20px; margin: 10px 0 0; font-size: 13px; color: #52525b; }`,
  js: `// 실수로 누르지 않도록 '취소'에 먼저 포커스를 두고, 배경을 눌러도 닫지 않는다
document.querySelectorAll('.warn__open').forEach((button) => {
  const modal = button.nextElementSibling;
  button.addEventListener('click', () => {
    modal.returnValue = '';
    modal.showModal();
  });
  modal.addEventListener('close', () => {
    // 여기에서 실제 삭제를 실행한다
    const deleted = modal.returnValue === 'delete';
    modal.nextElementSibling.textContent = deleted ? '삭제했습니다.' : '취소했습니다.';
  });
});`,
});

COMPONENTS.push({
  id: 'confirm-modal', num: 34, name: 'Confirm Modal', nameKo: '확인 모달', cat: 'overlay',
  def: '작업을 진행할지 묻고 확인이나 취소를 받는 모달',
  desc: '주문, 제출, 저장하지 않고 나가기처럼 사용자의 결정이 필요할 때 쓴다. 되돌릴 수 없는 작업에는 경고 모달을 쓴다.',
  html: `<button class="cfm__open">주문하기</button>
<dialog class="cfm" aria-labelledby="cfm-title" aria-describedby="cfm-text">
  <h3 class="cfm__title" id="cfm-title"></h3>
  <p class="cfm__text" id="cfm-text"></p>
  <form class="cfm__actions" method="dialog">
    <button class="cfm__btn">취소</button>
    <button class="cfm__btn cfm__btn--main" value="ok" autofocus>확인</button>
  </form>
</dialog>
<p class="cfm__result" role="status"></p>`,
  css: `.cfm__open { padding: 9px 18px; font: inherit; font-size: 14px; color: #fff; background: #2563eb; border: 0; border-radius: 6px; cursor: pointer; }
.cfm { width: 320px; max-width: calc(100% - 32px); margin: auto; padding: 24px; color: #18181b; background: #fff; border: 0; border-radius: 12px; box-sizing: border-box; }
.cfm::backdrop { background: rgba(24, 24, 27, 0.45); }
.cfm__title { margin: 0 0 8px; font-size: 18px; }
.cfm__text { margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #52525b; }
.cfm__actions { display: flex; justify-content: flex-end; gap: 8px; margin: 0; }
.cfm__btn { padding: 9px 16px; font: inherit; font-size: 14px; color: #18181b; background: #fff; border: 1px solid #d4d4d8; border-radius: 6px; cursor: pointer; }
.cfm__btn--main { color: #fff; background: #2563eb; border-color: #2563eb; }
.cfm__result { min-height: 20px; margin: 10px 0 0; font-size: 13px; color: #52525b; }`,
  js: `// 확인을 누르면 true, 취소하거나 Esc를 누르면 false를 돌려준다
function openConfirm(title, text) {
  const modal = document.querySelector('.cfm');
  modal.querySelector('.cfm__title').textContent = title;
  modal.querySelector('.cfm__text').textContent = text;
  modal.returnValue = '';
  modal.showModal();
  return new Promise((resolve) => {
    modal.addEventListener('close', () => resolve(modal.returnValue === 'ok'), { once: true });
  });
}

document.querySelector('.cfm__open').addEventListener('click', async () => {
  const ok = await openConfirm('주문을 진행할까요?', '결제 금액은 32,000원입니다.');
  document.querySelector('.cfm__result').textContent = ok ? '주문했습니다.' : '취소했습니다.';
});`,
});

COMPONENTS.push({
  id: 'alert-modal', num: 35, name: 'Alert Modal', nameKo: '알림 모달', cat: 'overlay',
  def: '꼭 읽어야 하는 내용을 알리고 확인만 받는 모달',
  desc: '흐름을 멈추므로 놓치면 안 되는 결과나 안내에만 쓴다. 가벼운 결과는 토스트로 알린다.',
  html: `<button class="alt__open">비밀번호 변경</button>
<dialog class="alt" role="alertdialog" aria-labelledby="alt-title" aria-describedby="alt-text">
  <div class="alt__icon" aria-hidden="true">✓</div>
  <h3 class="alt__title" id="alt-title"></h3>
  <p class="alt__text" id="alt-text"></p>
  <form class="alt__actions" method="dialog">
    <button class="alt__btn alt__btn--main" autofocus>확인</button>
  </form>
</dialog>`,
  css: `.alt__open { padding: 9px 18px; font: inherit; font-size: 14px; color: #fff; background: #2563eb; border: 0; border-radius: 6px; cursor: pointer; }
.alt { width: 320px; max-width: calc(100% - 32px); margin: auto; padding: 24px; color: #18181b; background: #fff; border: 0; border-radius: 12px; text-align: center; box-sizing: border-box; }
.alt::backdrop { background: rgba(24, 24, 27, 0.45); }
.alt__icon { width: 44px; height: 44px; margin: 0 auto 14px; font-size: 20px; line-height: 44px; color: #15803d; background: #dcfce7; border-radius: 50%; }
.alt__title { margin: 0 0 8px; font-size: 18px; }
.alt__text { margin: 0 0 20px; font-size: 14px; line-height: 1.6; color: #52525b; }
.alt__actions { margin: 0; }
.alt__btn { width: 100%; padding: 9px 16px; font: inherit; font-size: 14px; color: #18181b; background: #fff; border: 1px solid #d4d4d8; border-radius: 6px; cursor: pointer; }
.alt__btn--main { color: #fff; background: #2563eb; border-color: #2563eb; }`,
  js: `function openAlert(title, text) {
  const modal = document.querySelector('.alt');
  modal.querySelector('.alt__title').textContent = title;
  modal.querySelector('.alt__text').textContent = text;
  modal.showModal();
}

document.querySelector('.alt__open').addEventListener('click', () => {
  openAlert('비밀번호를 변경했습니다', '다음 로그인부터 새 비밀번호를 사용해 주세요.');
});`,
});

COMPONENTS.push({
  id: 'toast', num: 36, name: 'Toast', nameKo: '토스트', cat: 'overlay',
  def: '화면 구석에 잠깐 나타났다가 스스로 사라지는 알림',
  desc: '저장 완료처럼 확인만 하면 되는 결과를 작업 흐름을 막지 않고 알릴 때 쓴다. 사용자의 선택이 필요하면 스낵바나 확인 모달을 쓴다.',
  html: `<button class="toast-btn">저장</button>
<div class="toast-area" role="status"></div>`,
  css: `.toast-btn { padding: 9px 18px; font: inherit; color: #fff; background: #2563eb; border: 0; border-radius: 6px; cursor: pointer; }
.toast-area { position: fixed; top: 16px; right: 16px; display: grid; gap: 8px; }
.toast { padding: 12px 18px; font-size: 14px; color: #fff; background: #18181b; border-radius: 8px; animation: toast-in 200ms ease; }
@keyframes toast-in { from { opacity: 0; transform: translateY(-8px); } }`,
  js: `function showToast(message) {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.textContent = message;
  document.querySelector('.toast-area').append(toast);
  setTimeout(() => toast.remove(), 3000);
}
document.querySelector('.toast-btn').addEventListener('click', () => showToast('저장되었습니다.'));`,
});

COMPONENTS.push({
  id: 'snackbar', num: 37, name: 'Snackbar', nameKo: '스낵바', cat: 'overlay',
  def: '화면 아래에 잠깐 떠서 결과와 함께 동작 하나를 제공하는 알림',
  desc: '삭제 후 ‘실행 취소’처럼 바로 이어서 할 일이 있을 때 쓴다. 알리기만 하면 되는 경우에는 토스트를 쓴다.',
  html: `<button class="snack-btn">메시지 삭제</button>
<div class="snack-area" role="status"></div>`,
  css: `.snack-btn { padding: 9px 18px; font: inherit; font-size: 14px; color: #18181b; background: #fff; border: 1px solid #d4d4d8; border-radius: 6px; cursor: pointer; }
.snack-btn:disabled { opacity: 0.4; cursor: not-allowed; }
.snack-area { position: fixed; z-index: 100; bottom: 16px; left: 16px; right: 16px; display: flex; justify-content: center; pointer-events: none; }
.snack { display: flex; align-items: center; gap: 20px; padding: 10px 10px 10px 18px; font-size: 14px; color: #fff; background: #27272a; border-radius: 8px; pointer-events: auto; animation: snack-in 200ms ease; }
.snack__action { padding: 6px 10px; font: inherit; font-weight: 700; color: #93c5fd; background: none; border: 0; border-radius: 4px; cursor: pointer; }
.snack__action:hover { background: rgba(255, 255, 255, 0.1); }
@keyframes snack-in { from { opacity: 0; transform: translateY(12px); } }`,
  js: `// 한 번에 하나만 보여주고, 새 스낵바가 뜨면 이전 것을 대신한다
function showSnackbar(message, actionLabel, onAction) {
  const snack = document.createElement('div');
  snack.className = 'snack';
  const action = document.createElement('button');
  action.className = 'snack__action';
  action.textContent = actionLabel;
  action.addEventListener('click', () => {
    snack.remove();
    onAction();
  });
  snack.append(message, action);
  document.querySelector('.snack-area').replaceChildren(snack);
  setTimeout(() => snack.remove(), 6000);
}

document.querySelector('.snack-btn').addEventListener('click', (e) => {
  const button = e.currentTarget;
  button.disabled = true;
  showSnackbar('메시지를 삭제했습니다.', '실행 취소', () => {
    button.disabled = false;
    button.focus();
  });
});`,
});

COMPONENTS.push({
  id: 'bottom-sheet', num: 38, name: 'Bottom Sheet', nameKo: '바텀 시트', cat: 'overlay',
  def: '화면 아래에서 올라오는 패널',
  desc: '모바일에서 공유, 정렬, 옵션 선택처럼 엄지로 고르는 목록에 알맞다. 바깥을 누르거나 Esc를 누르면 닫힌다.',
  html: `<button class="sheet__open">공유하기</button>
<dialog class="sheet" aria-labelledby="sheet-title">
  <form class="sheet__box" method="dialog">
    <div class="sheet__head">
      <h3 class="sheet__title" id="sheet-title">공유하기</h3>
      <button class="sheet__close" aria-label="닫기">×</button>
    </div>
    <button class="sheet__item" value="link">링크 복사</button>
    <button class="sheet__item" value="message">메시지로 보내기</button>
    <button class="sheet__item" value="mail">이메일로 보내기</button>
  </form>
</dialog>`,
  css: `.sheet__open { padding: 9px 18px; font: inherit; font-size: 14px; color: #fff; background: #2563eb; border: 0; border-radius: 6px; cursor: pointer; }
.sheet { width: 100%; max-width: 480px; max-height: 80vh; margin: auto auto 0; padding: 0; color: #18181b; background: #fff; border: 0; border-radius: 16px 16px 0 0; box-sizing: border-box; }
.sheet[open] { animation: sheet-in 220ms ease; }
.sheet::backdrop { background: rgba(24, 24, 27, 0.45); }
.sheet__box { margin: 0; padding: 16px 20px 24px; }
.sheet__head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 8px; }
.sheet__title { margin: 0; font-size: 17px; }
.sheet__close { width: 36px; height: 36px; padding: 0; font-size: 22px; line-height: 1; color: #52525b; background: none; border: 0; border-radius: 50%; cursor: pointer; }
.sheet__item { display: block; width: 100%; padding: 13px 12px; font: inherit; font-size: 15px; text-align: left; color: #18181b; background: none; border: 0; border-radius: 8px; cursor: pointer; }
.sheet__item:hover, .sheet__close:hover { background: #f4f4f5; }
@keyframes sheet-in { from { transform: translateY(100%); } }`,
  js: `document.querySelectorAll('.sheet__open').forEach((button) => {
  const sheet = button.nextElementSibling;
  button.addEventListener('click', () => {
    sheet.returnValue = '';
    sheet.showModal();
  });
  // 바깥(배경)을 누르면 닫는다
  sheet.addEventListener('click', (e) => {
    if (e.target === sheet) sheet.close();
  });
  sheet.addEventListener('close', () => {
    // sheet.returnValue로 고른 항목(link, message, mail)을 처리한다. 그냥 닫으면 빈 문자열이다
  });
});`,
});
