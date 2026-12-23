window.COMPONENTS ??= [];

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
