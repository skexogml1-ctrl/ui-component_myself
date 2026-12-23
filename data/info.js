window.COMPONENTS ??= [];

COMPONENTS.push({
  id: 'comment', num: 8, name: 'Comment', nameKo: '댓글', cat: 'info',
  def: '사용자가 남긴 의견을 시간순으로 보여주는 요소',
  desc: '작성자, 작성 시각, 내용을 함께 보여준다. 블로그, 소셜 미디어, 협업 도구에서 쓴다.',
  html: `<ul class="cmt">
  <li class="cmt__item">
    <div class="cmt__avatar">김</div>
    <div class="cmt__body">
      <div class="cmt__meta"><strong>김개발</strong> <span>2시간 전</span></div>
      <p>강의 너무 알차네요. 다음 편 기대합니다!</p>
    </div>
  </li>
  <li class="cmt__item">
    <div class="cmt__avatar">박</div>
    <div class="cmt__body">
      <div class="cmt__meta"><strong>박코딩</strong> <span>방금</span></div>
      <p>OAuth 예제 덕분에 막혔던 부분 해결했어요.</p>
    </div>
  </li>
</ul>`,
  css: `.cmt { list-style: none; padding: 0; margin: 0; width: 300px; max-width: 100%; }
.cmt__item { display: flex; gap: 12px; padding: 12px 0; border-bottom: 1px solid #f4f4f5; }
.cmt__avatar {
  width: 36px; height: 36px; border-radius: 50%; background: #2563EB; color: #fff;
  display: flex; align-items: center; justify-content: center; font-size: 14px; flex-shrink: 0;
}
.cmt__meta { font-size: 13px; color: #71717a; margin-bottom: 4px; }
.cmt__meta strong { color: #18181b; margin-right: 6px; }
.cmt__body p { margin: 0; font-size: 14px; color: #3f3f46; line-height: 1.5; }`,
  js: '',
});

COMPONENTS.push({
  id: 'feed', num: 11, name: 'Feed', nameKo: '피드', cat: 'info',
  def: '사용자 활동이나 새 글을 시간순으로 이어서 보여주는 영역',
  desc: '글, 이미지, 영상 등 여러 종류의 콘텐츠가 섞인다. 소셜 미디어의 첫 화면이 대표적이다.',
  html: `<div class="feed">
  <article class="feed__post">
    <header><strong>brewnet</strong> <span>· 1시간</span></header>
    <p>클로드 코드 강의 1편이 공개됐습니다.</p>
    <footer><button>♥ 24</button><button>↩ 답글</button></footer>
  </article>
  <article class="feed__post">
    <header><strong>run-ai.kr</strong> <span>· 3시간</span></header>
    <p>SDD 방법론 정리 노트를 올렸어요.</p>
    <footer><button>♥ 51</button><button>↩ 답글</button></footer>
  </article>
</div>`,
  css: `.feed { width: 300px; max-width: 100%; }
.feed__post { padding: 14px 0; border-bottom: 1px solid #f4f4f5; }
.feed__post header { font-size: 14px; color: #71717a; margin-bottom: 6px; }
.feed__post header strong { color: #18181b; }
.feed__post p { margin: 0 0 10px; font-size: 15px; color: #27272a; line-height: 1.5; }
.feed__post footer { display: flex; gap: 16px; }
.feed__post button { background: 0; border: 0; color: #71717a; font-size: 13px; cursor: pointer; padding: 0; }
.feed__post button:hover { color: #2563EB; }`,
  js: '',
});

COMPONENTS.push({
  id: 'icon', num: 14, name: 'Icon', nameKo: '아이콘', cat: 'info',
  def: '의미를 전달하거나 동작을 실행하는 작은 그림',
  desc: 'SVG로 만들면 확대해도 선명하다. 글자 없이 아이콘만 쓰는 버튼에는 aria-label로 이름을 붙인다.',
  html: `<div class="icons">
  <button class="icon" aria-label="홈">
    <svg viewBox="0 0 24 24" width="22" height="22"><path d="M3 11l9-8 9 8M5 10v10h5v-6h4v6h5V10" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
  </button>
  <button class="icon" aria-label="검색">
    <svg viewBox="0 0 24 24" width="22" height="22"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M20 20l-3.5-3.5" stroke="currentColor" stroke-width="1.6"/></svg>
  </button>
  <button class="icon" aria-label="설정">
    <svg viewBox="0 0 24 24" width="22" height="22"><circle cx="12" cy="12" r="3.2" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M19 5l-2 2M7 17l-2 2" stroke="currentColor" stroke-width="1.6"/></svg>
  </button>
</div>`,
  css: `.icons { display: flex; gap: 10px; }
.icon {
  display: flex; align-items: center; justify-content: center;
  width: 44px; height: 44px; color: #3f3f46; background: #fff;
  border: 1px solid #e4e4e7; border-radius: 8px; cursor: pointer;
}
.icon:hover { color: #2563EB; background: #eff6ff; }`,
  js: '',
});

COMPONENTS.push({
  id: 'loader', num: 17, name: 'Loader', nameKo: '로더', cat: 'info',
  def: '작업이 진행 중이니 기다려 달라고 알리는 표시',
  desc: '짧은 작업에는 스피너를, 콘텐츠를 불러올 때는 들어올 모양을 미리 보여주는 스켈레톤을 쓴다.',
  html: `<div class="ldr">
  <div class="ldr__spin" role="status" aria-label="불러오는 중"></div>
  <div class="ldr__skel" aria-hidden="true">
    <span class="ldr__line" style="width:80%"></span>
    <span class="ldr__line" style="width:60%"></span>
    <span class="ldr__line" style="width:90%"></span>
  </div>
</div>`,
  css: `.ldr { display: flex; align-items: center; gap: 24px; }
.ldr__spin {
  width: 32px; height: 32px; border: 3px solid #e4e4e7; border-top-color: #2563EB;
  border-radius: 50%; animation: ldr-rot 700ms linear infinite;
}
@keyframes ldr-rot { to { transform: rotate(360deg); } }
.ldr__skel { display: flex; flex-direction: column; gap: 8px; width: 180px; }
.ldr__line { height: 12px; border-radius: 4px; background: #e4e4e7; animation: ldr-pulse 1.2s ease-in-out infinite; }
@keyframes ldr-pulse { 0%,100% { opacity: 1; } 50% { opacity: 0.45; } }`,
  js: '',
});

COMPONENTS.push({
  id: 'notification', num: 20, name: 'Notification', nameKo: '알림', cat: 'info',
  def: '새 소식, 성공, 오류 등을 알리는 표시',
  desc: '읽지 않은 개수를 보여주는 배지와 결과를 알리는 메시지가 대표적이다. 색에만 의존하지 말고 글로도 상태를 알린다.',
  html: `<div class="noti">
  <button class="noti__bell" aria-label="읽지 않은 알림 3개">
    <svg viewBox="0 0 24 24" width="22" height="22"><path d="M6 9a6 6 0 0112 0c0 5 2 6 2 6H4s2-1 2-6" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 19a2 2 0 004 0" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
    <span class="noti__dot">3</span>
  </button>
  <div class="noti__toast noti__toast--ok">저장되었습니다.</div>
  <div class="noti__toast noti__toast--err">네트워크 오류가 발생했습니다.</div>
</div>`,
  css: `.noti { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.noti__bell { position: relative; width: 44px; height: 44px; background: #fff; border: 1px solid #e4e4e7; border-radius: 8px; color: #3f3f46; cursor: pointer; }
.noti__dot {
  position: absolute; top: 6px; right: 6px; min-width: 16px; height: 16px;
  padding: 0 4px; background: #dc2626; color: #fff; font-size: 10px; line-height: 16px;
  border-radius: 8px; box-sizing: border-box;
}
.noti__toast { padding: 11px 14px; font-size: 13px; border-radius: 6px; border: 1px solid; }
.noti__toast--ok { background: #f0fdf4; color: #166534; border-color: #bbf7d0; }
.noti__toast--err { background: #fef2f2; color: #991b1b; border-color: #fecaca; }`,
  js: '',
});

COMPONENTS.push({
  id: 'progress-bar', num: 23, name: 'Progress Bar', nameKo: '진행 표시줄', cat: 'info',
  def: '여러 단계 중 어디까지 왔는지 보여주는 막대',
  desc: '결제, 회원가입, 설문처럼 순서가 있는 과정에서 남은 분량을 알려준다.',
  html: `<div class="prog">
  <div class="prog__bar" role="progressbar" aria-label="주문 진행" aria-valuemin="0" aria-valuemax="5" aria-valuenow="3">
    <div class="prog__fill" style="width: 60%"></div>
  </div>
  <p class="prog__label">3 / 5 단계</p>
  <button class="prog__btn">다음 단계</button>
</div>`,
  css: `.prog { width: 280px; max-width: 100%; }
.prog__bar { height: 8px; overflow: hidden; background: #e4e4e7; border-radius: 4px; }
.prog__fill { height: 100%; background: #2563eb; border-radius: 4px; transition: width 200ms ease; }
.prog__label { margin: 8px 0 12px; font-size: 13px; color: #52525b; }
.prog__btn { padding: 8px 16px; font: inherit; font-size: 14px; color: #18181b; background: #fff; border: 1px solid #d4d4d8; border-radius: 6px; cursor: pointer; }`,
  js: `document.querySelectorAll('.prog').forEach((root) => {
  const bar = root.querySelector('.prog__bar');
  const max = Number(bar.getAttribute('aria-valuemax'));

  function setStep(step) {
    bar.setAttribute('aria-valuenow', step);
    root.querySelector('.prog__fill').style.width = (step / max) * 100 + '%';
    root.querySelector('.prog__label').textContent = step + ' / ' + max + ' 단계';
  }
  // 데모: 마지막 단계 다음에는 처음으로 돌아간다
  root.querySelector('.prog__btn').addEventListener('click', () => {
    const step = Number(bar.getAttribute('aria-valuenow'));
    setStep(step === max ? 1 : step + 1);
  });
});`,
});

COMPONENTS.push({
  id: 'tag', num: 29, name: 'Tag', nameKo: '태그', cat: 'info',
  def: '콘텐츠를 분류하고 표시하는 짧은 라벨',
  desc: '같은 주제의 글이나 상품을 찾기 쉽게 한다. 사용자가 고른 필터처럼 지울 수 있는 태그에는 제거 버튼을 단다.',
  html: `<div class="tags">
  <span class="tag">#클로드코드</span>
  <span class="tag">#AI개발</span>
  <span class="tag tag--rm">#TDD <button aria-label="TDD 태그 제거">×</button></span>
  <span class="tag">#SDD</span>
</div>`,
  css: `.tags { display: flex; flex-wrap: wrap; gap: 8px; }
.tag {
  display: inline-flex; align-items: center; gap: 6px; padding: 5px 11px;
  font-size: 13px; color: #3730a3; background: #eef2ff; border-radius: 6px;
}
.tag--rm button { background: 0; border: 0; color: #6366f1; font-size: 15px; line-height: 1; cursor: pointer; padding: 0; }
.tag--rm button:hover { color: #312e81; }`,
  js: `document.querySelectorAll('.tag--rm button').forEach(function (b) {
  b.addEventListener('click', function () { b.closest('.tag').remove(); });
});`,
});

COMPONENTS.push({
  id: 'tooltip', num: 31, name: 'Tooltip', nameKo: '툴팁', cat: 'info',
  def: '요소에 마우스를 올리거나 포커스하면 뜨는 짧은 설명',
  desc: '아이콘이나 줄임말의 뜻을 보충한다. 터치 화면에서는 보기 어려우므로 꼭 알아야 하는 내용은 넣지 않는다.',
  html: `<div class="tip-demo">
  <span class="tip">
    <button class="tip__trigger" aria-describedby="tip-text">마우스를 올려 보세요</button>
    <span class="tip__bubble" id="tip-text" role="tooltip">이곳에 설명이 표시됩니다.</span>
  </span>
</div>`,
  css: `.tip-demo { padding: 30px 0; }
.tip { position: relative; display: inline-block; }
.tip__trigger { padding: 9px 16px; font-size: 14px; background: #fff; color: #18181b; border: 1px solid #d4d4d8; border-radius: 6px; cursor: help; }
.tip__bubble {
  position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%);
  white-space: nowrap; padding: 7px 11px; font-size: 12px; color: #fff;
  background: #18181b; border-radius: 6px; opacity: 0; pointer-events: none; transition: opacity 120ms;
}
.tip__bubble::after { content: ""; position: absolute; top: 100%; left: 50%; transform: translateX(-50%); border: 5px solid transparent; border-top-color: #18181b; }
.tip:hover .tip__bubble, .tip:focus-within .tip__bubble { opacity: 1; }`,
  js: '',
});
