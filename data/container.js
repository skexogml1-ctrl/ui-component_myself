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
