window.COMPONENTS ??= [];

COMPONENTS.push({
  id: 'accordion', num: 1, name: 'Accordion', nameKo: '아코디언', cat: 'container',
  def: '제목을 누르면 내용이 펼쳐지거나 접히는 컴포넌트',
  desc: '좁은 공간에 많은 정보를 단계적으로 보여줄 때 쓴다. FAQ, 상품 상세, 설정 화면에서 흔하다.',
  html: `<div class="acc">
  <h3 class="acc__title">
    <button class="acc__head" aria-expanded="false" aria-controls="acc-1">배송은 얼마나 걸리나요?</button>
  </h3>
  <div class="acc__body" id="acc-1" hidden>주문 후 영업일 기준 2~3일 이내 도착합니다.</div>
  <h3 class="acc__title">
    <button class="acc__head" aria-expanded="false" aria-controls="acc-2">교환·반품이 가능한가요?</button>
  </h3>
  <div class="acc__body" id="acc-2" hidden>수령 후 7일 이내 미사용 상품에 한해 가능합니다.</div>
</div>`,
  css: `.acc { width: 320px; max-width: 100%; border: 1px solid #d4d4d8; border-radius: 6px; overflow: hidden; }
.acc__title { margin: 0; }
.acc__head {
  display: flex; justify-content: space-between; width: 100%; padding: 14px 16px;
  font: inherit; font-size: 15px; text-align: left; color: #18181b;
  background: #fff; border: 0; cursor: pointer;
}
.acc__head::after { content: "+"; color: #2563eb; }
.acc__head[aria-expanded="true"] { background: #f4f4f5; }
.acc__head[aria-expanded="true"]::after { content: "−"; }
.acc__body { padding: 14px 16px; font-size: 14px; color: #52525b; }`,
  js: `document.querySelectorAll('.acc__head').forEach((head) => {
  head.addEventListener('click', () => {
    const open = head.getAttribute('aria-expanded') === 'true';
    head.setAttribute('aria-expanded', String(!open));
    document.getElementById(head.getAttribute('aria-controls')).hidden = open;
  });
});`,
});

COMPONENTS.push({
  id: 'card', num: 5, name: 'Card', nameKo: '카드', cat: 'container',
  def: '관련 있는 정보를 하나의 상자에 묶은 모듈',
  desc: '이미지, 제목, 설명, 버튼을 담아 상세 내용으로 들어가는 입구가 된다. 상품이나 글 목록에서 여러 항목을 나란히 보여줄 때 쓴다.',
  html: `<article class="card">
  <div class="card__media">이미지 영역</div>
  <div class="card__body">
    <span class="card__tag">신규</span>
    <h3 class="card__title">클로드 코드 마스터</h3>
    <p class="card__text">AI Agent 기반 개발 방법론을 처음부터 끝까지.</p>
    <button class="card__cta">자세히 보기</button>
  </div>
</article>`,
  css: `.card {
  width: 260px; max-width: 100%; border: 1px solid #e4e4e7; border-radius: 8px;
  overflow: hidden; background: #fff;
}
.card__media {
  height: 120px; background: #f4f4f5; display: flex; align-items: center;
  justify-content: center; color: #a1a1aa; font-size: 13px;
}
.card__body { padding: 16px; }
.card__tag { font-size: 11px; color: #2563EB; font-weight: 600; letter-spacing: 0.02em; }
.card__title { margin: 6px 0; font-size: 17px; color: #18181b; }
.card__text { margin: 0 0 14px; font-size: 14px; color: #52525b; line-height: 1.5; }
.card__cta {
  font-size: 13px; padding: 8px 14px; background: #2563EB; color: #fff;
  border: 0; border-radius: 6px; cursor: pointer;
}`,
  js: '',
});

COMPONENTS.push({
  id: 'carousel', num: 6, name: 'Carousel', nameKo: '캐러셀', cat: 'container',
  def: '같은 자리에서 여러 콘텐츠를 좌우로 넘겨 보는 요소',
  desc: '좁은 공간에 이미지나 배너 여러 개를 담을 때 쓴다. 뒤쪽 내용은 놓치기 쉬우므로 꼭 봐야 하는 정보는 넣지 않는다.',
  html: `<div class="car" role="group" aria-label="추천 콘텐츠">
  <div class="car__track">
    <div class="car__slide" style="background: #2563eb">슬라이드 1</div>
    <div class="car__slide" style="background: #0e7490">슬라이드 2</div>
    <div class="car__slide" style="background: #7c3aed">슬라이드 3</div>
  </div>
  <button class="car__nav car__nav--prev" aria-label="이전 슬라이드">‹</button>
  <button class="car__nav car__nav--next" aria-label="다음 슬라이드">›</button>
  <div class="car__dots"></div>
</div>`,
  css: `.car { position: relative; width: 320px; max-width: 100%; overflow: hidden; border-radius: 8px; }
.car__track { display: flex; transition: transform 200ms ease; }
.car__slide { flex: 0 0 100%; display: flex; align-items: center; justify-content: center; height: 170px; font-size: 18px; color: #fff; }
.car__nav {
  position: absolute; top: 50%; transform: translateY(-50%); width: 34px; height: 34px; padding: 0;
  font-size: 20px; line-height: 1; color: #18181b; background: rgba(255, 255, 255, 0.9);
  border: 0; border-radius: 50%; cursor: pointer;
}
.car__nav--prev { left: 8px; }
.car__nav--next { right: 8px; }
.car__dots { position: absolute; bottom: 10px; left: 0; right: 0; display: flex; justify-content: center; gap: 8px; }
.car__dot { width: 10px; height: 10px; padding: 0; background: rgba(255, 255, 255, 0.5); border: 0; border-radius: 50%; cursor: pointer; }
.car__dot[aria-current="true"] { background: #fff; }`,
  js: `document.querySelectorAll('.car').forEach((root) => {
  const track = root.querySelector('.car__track');
  const count = track.children.length;
  let current = 0;

  const dots = Array.from({ length: count }, (_, i) => {
    const dot = document.createElement('button');
    dot.className = 'car__dot';
    dot.setAttribute('aria-label', (i + 1) + '번 슬라이드');
    dot.addEventListener('click', () => go(i));
    return dot;
  });
  root.querySelector('.car__dots').append(...dots);

  function go(index) {
    current = (index + count) % count;
    track.style.transform = 'translateX(' + -current * 100 + '%)';
    dots.forEach((dot, i) => dot.setAttribute('aria-current', String(i === current)));
    // 보이지 않는 슬라이드의 링크나 버튼에 포커스가 가지 않게 한다
    [...track.children].forEach((slide, i) => { slide.inert = i !== current; });
  }
  root.querySelector('.car__nav--prev').addEventListener('click', () => go(current - 1));
  root.querySelector('.car__nav--next').addEventListener('click', () => go(current + 1));
  go(0);
});`,
});

COMPONENTS.push({
  id: 'modal', num: 19, name: 'Modal', nameKo: '모달', cat: 'container',
  def: '페이지 위에 떠서 먼저 처리해야 하는 작은 창',
  desc: '짧은 입력이나 편집을 화면 이동 없이 끝낼 때 쓴다. 닫기 전에는 뒤쪽 화면을 조작할 수 없으므로 꼭 필요할 때만 띄운다.',
  html: `<button class="modal__open">프로필 편집</button>
<dialog class="modal" aria-labelledby="modal-title">
  <form class="modal__box" method="dialog">
    <h3 class="modal__title" id="modal-title">프로필 편집</h3>
    <label class="modal__label">닉네임
      <input class="modal__input" type="text" value="김개발">
    </label>
    <div class="modal__actions">
      <button class="modal__btn" type="button" data-close>취소</button>
      <button class="modal__btn modal__btn--main">저장</button>
    </div>
  </form>
</dialog>`,
  css: `.modal__open { padding: 9px 18px; font: inherit; font-size: 14px; color: #fff; background: #2563eb; border: 0; border-radius: 6px; cursor: pointer; }
.modal { width: 320px; max-width: calc(100% - 32px); margin: auto; padding: 0; color: #18181b; background: #fff; border: 0; border-radius: 12px; box-sizing: border-box; }
.modal::backdrop { background: rgba(24, 24, 27, 0.45); }
.modal__title { margin: 0 0 8px; font-size: 18px; }
.modal__box { margin: 0; padding: 24px; }
.modal__label { display: block; margin: 12px 0 20px; font-size: 13px; color: #52525b; }
.modal__input { display: block; width: 100%; margin-top: 6px; padding: 9px 11px; font: inherit; font-size: 14px; border: 1px solid #d4d4d8; border-radius: 6px; box-sizing: border-box; }
.modal__actions { display: flex; justify-content: flex-end; gap: 8px; margin: 0; }
.modal__btn { padding: 9px 16px; font: inherit; font-size: 14px; color: #18181b; background: #fff; border: 1px solid #d4d4d8; border-radius: 6px; cursor: pointer; }
.modal__btn--main { color: #fff; background: #2563eb; border-color: #2563eb; }`,
  js: `// <dialog>가 포커스 가두기와 Esc 닫기를 처리한다
document.querySelectorAll('.modal__open').forEach((button) => {
  const modal = button.nextElementSibling;
  button.addEventListener('click', () => modal.showModal());
  modal.querySelector('[data-close]').addEventListener('click', () => modal.close());
  // 바깥(배경)을 누르면 닫는다
  modal.addEventListener('click', (e) => {
    if (e.target === modal) modal.close();
  });
});`,
});
