window.COMPONENTS ??= [];

COMPONENTS.push({
  id: 'button', num: 4, name: 'Button', nameKo: '버튼', cat: 'input',
  def: '누르면 특정 동작을 실행하는 가장 기본적인 요소',
  desc: '중요도에 따라 모양을 나누고, 한 화면에서 가장 강조하는 버튼은 하나만 둔다. 다른 페이지로 이동할 때는 버튼 대신 링크를 쓴다.',
  html: `<div class="btn-row">
  <button class="btn btn--primary">저장</button>
  <button class="btn btn--secondary">취소</button>
  <button class="btn btn--ghost">더 보기</button>
  <button class="btn btn--primary" disabled>비활성</button>
</div>`,
  css: `.btn-row { display: flex; gap: 10px; flex-wrap: wrap; align-items: center; }
.btn {
  font-family: inherit; font-size: 14px; padding: 9px 18px; border-radius: 6px; cursor: pointer;
  border: 1px solid transparent; transition: background-color 120ms, color 120ms;
}
.btn--primary { background: #2563EB; color: #fff; }
.btn--primary:hover { background: #1d4ed8; }
.btn--secondary { background: #fff; color: #18181b; border-color: #d4d4d8; }
.btn--secondary:hover { background: #f4f4f5; }
.btn--ghost { background: transparent; color: #2563EB; }
.btn--ghost:hover { background: #eff6ff; }
.btn:disabled { opacity: 0.5; cursor: not-allowed; }`,
  js: '',
});

COMPONENTS.push({
  id: 'checkbox', num: 7, name: 'Checkbox', nameKo: '체크박스', cat: 'input',
  def: '목록에서 여러 항목을 함께 고를 수 있는 네모 상자',
  desc: '각 항목을 따로 켜고 끈다. 하나만 골라야 하면 라디오 버튼을, 설정을 바로 적용하면 토글을 쓴다.',
  html: `<fieldset class="cbx">
  <legend>관심 분야 (복수 선택)</legend>
  <label><input type="checkbox" checked> 프론트엔드</label>
  <label><input type="checkbox"> 백엔드</label>
  <label><input type="checkbox" checked> AI / 머신러닝</label>
  <label><input type="checkbox"> 데브옵스</label>
</fieldset>`,
  css: `.cbx { border: 1px solid #e4e4e7; border-radius: 8px; padding: 16px; }
.cbx legend { font-size: 13px; color: #71717a; padding: 0 6px; }
.cbx label { display: flex; align-items: center; gap: 10px; padding: 7px 0; font-size: 15px; color: #18181b; cursor: pointer; }
.cbx input { width: 17px; height: 17px; accent-color: #2563EB; cursor: pointer; }`,
  js: '',
});

COMPONENTS.push({
  id: 'dropdown', num: 10, name: 'Dropdown', nameKo: '드롭다운', cat: 'input',
  def: '누르면 목록이 펼쳐지고 그중 하나를 고르는 요소',
  desc: '선택지가 많을 때 공간을 아낀다. 선택지가 다섯 개 이하라면 한눈에 보이는 라디오 버튼이 나을 수 있다.',
  html: `<label class="dd">
  <span>국가 선택</span>
  <select>
    <option>대한민국</option>
    <option>미국</option>
    <option>일본</option>
    <option>독일</option>
  </select>
</label>`,
  css: `.dd { display: block; width: 220px; max-width: 100%; font-size: 14px; }
.dd span { display: block; margin-bottom: 6px; color: #71717a; }
.dd select {
  width: 100%; box-sizing: border-box; padding: 10px 12px; font-size: 15px; color: #18181b;
  border: 1px solid #d4d4d8; border-radius: 6px; background: #fff; cursor: pointer;
  appearance: none;
  background-image: url("data:image/svg+xml,%3Csvg width='12' height='8' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M1 1l5 5 5-5' stroke='%2371717a' stroke-width='1.5' fill='none'/%3E%3C/svg%3E");
  background-repeat: no-repeat; background-position: right 12px center;
}`,
  js: '',
});

COMPONENTS.push({
  id: 'form', num: 12, name: 'Form', nameKo: '폼', cat: 'input',
  def: '관련 있는 입력 항목을 모아 한 번에 제출하는 묶음',
  desc: '회원가입, 주문, 문의처럼 데이터를 받을 때 쓴다. 꼭 필요한 항목만 두고, 잘못 입력하면 그 자리에서 알려준다.',
  html: `<form class="form">
  <h3 class="form__title">문의하기</h3>
  <label class="form__label">이름
    <input class="form__input" type="text" name="name" autocomplete="name" required>
  </label>
  <label class="form__label">이메일
    <input class="form__input" type="email" name="email" autocomplete="email" placeholder="you@example.com" required>
  </label>
  <label class="form__label">메시지
    <textarea class="form__input" name="message" rows="2" required></textarea>
  </label>
  <button class="form__submit" type="submit">보내기</button>
  <p class="form__status" role="status"></p>
</form>`,
  css: `.form { width: 280px; max-width: 100%; }
.form__title { margin: 0 0 12px; font-size: 17px; color: #18181b; }
.form__label { display: block; margin-bottom: 10px; font-size: 13px; color: #52525b; }
.form__input {
  display: block; width: 100%; margin-top: 4px; padding: 8px 11px; box-sizing: border-box;
  font: inherit; font-size: 14px; color: #18181b; border: 1px solid #d4d4d8; border-radius: 6px; resize: vertical;
}
.form__input:focus { outline: 2px solid #2563eb; outline-offset: -1px; border-color: transparent; }
.form__submit { width: 100%; padding: 10px; font: inherit; font-size: 14px; color: #fff; background: #2563eb; border: 0; border-radius: 6px; cursor: pointer; }
.form__status { min-height: 20px; margin: 8px 0 0; font-size: 13px; color: #15803d; }`,
  js: `document.querySelectorAll('.form').forEach((form) => {
  // 필수 입력과 이메일 형식은 브라우저가 검사하고, 통과했을 때만 실행된다
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // 여기에서 new FormData(form)을 서버로 보낸다
    form.reset();
    form.querySelector('.form__status').textContent = '문의가 접수되었습니다.';
  });
});`,
});

COMPONENTS.push({
  id: 'input-field', num: 15, name: 'Input Field', nameKo: '입력 필드', cat: 'input',
  def: '사용자가 글자를 직접 입력하는 칸',
  desc: '라벨은 항상 보이게 두고, 입력 형식은 도움말로 알려준다. 예시 문구(placeholder)는 라벨을 대신할 수 없다.',
  html: `<div class="inp">
  <label for="inp-name">이름</label>
  <input id="inp-name" type="text" aria-describedby="inp-hint" placeholder="이름을 입력하세요">
  <p class="inp__hint" id="inp-hint">실명을 입력해 주세요.</p>
</div>`,
  css: `.inp { width: 240px; max-width: 100%; }
.inp label { display: block; margin-bottom: 6px; font-size: 13px; color: #52525b; }
.inp input {
  width: 100%; padding: 10px 12px; font-size: 15px; color: #18181b;
  border: 1px solid #d4d4d8; border-radius: 6px; box-sizing: border-box;
}
.inp input:focus { outline: 2px solid #2563EB; outline-offset: -1px; border-color: transparent; }
.inp__hint { margin: 6px 0 0; font-size: 12px; color: #71717a; }`,
  js: '',
});

COMPONENTS.push({
  id: 'picker', num: 22, name: 'Picker', nameKo: '피커', cat: 'input',
  def: '날짜나 시간을 골라서 입력하는 요소',
  desc: '직접 입력할 때보다 형식이 일정해 오류가 적다. 브라우저 기본 피커를 쓰므로 모양은 기기마다 다르다.',
  html: `<div class="pick">
  <label>날짜<input type="date" value="2026-04-01"></label>
  <label>시간<input type="time" value="14:30"></label>
</div>`,
  css: `.pick { display: flex; flex-wrap: wrap; gap: 14px; }
.pick label { display: block; font-size: 13px; color: #52525b; }
.pick input {
  display: block; margin-top: 6px; padding: 9px 11px; font-size: 14px;
  color: #18181b; border: 1px solid #d4d4d8; border-radius: 6px; font-family: inherit;
}
.pick input:focus { outline: 2px solid #2563EB; outline-offset: -1px; border-color: transparent; }`,
  js: '',
});

COMPONENTS.push({
  id: 'radio-buttons', num: 24, name: 'Radio Buttons', nameKo: '라디오 버튼', cat: 'input',
  def: '여러 선택지 중 하나만 고르는 동그란 버튼',
  desc: '하나를 고르면 이전 선택은 풀린다. 같은 묶음은 name 값을 똑같이 맞춰야 한다.',
  html: `<fieldset class="rad">
  <legend>결제 수단 (하나만 선택)</legend>
  <label><input type="radio" name="rad-pay" checked> 신용카드</label>
  <label><input type="radio" name="rad-pay"> 계좌이체</label>
  <label><input type="radio" name="rad-pay"> 간편결제</label>
</fieldset>`,
  css: `.rad { border: 1px solid #e4e4e7; border-radius: 8px; padding: 16px; }
.rad legend { font-size: 13px; color: #71717a; padding: 0 6px; }
.rad label { display: flex; align-items: center; gap: 10px; padding: 7px 0; font-size: 15px; color: #18181b; cursor: pointer; }
.rad input { width: 17px; height: 17px; accent-color: #2563EB; cursor: pointer; }`,
  js: '',
});

COMPONENTS.push({
  id: 'search-field', num: 25, name: 'Search Field', nameKo: '검색 필드', cat: 'input',
  def: '돋보기 아이콘과 함께 원하는 내용을 찾는 입력 칸',
  desc: '콘텐츠가 많은 사이트에서는 찾기 쉬운 상단에 둔다.',
  html: `<form class="srch" role="search">
  <div class="srch__box">
    <svg class="srch__icon" viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="M20 20l-4-4M18 11a7 7 0 1 1-14 0 7 7 0 0 1 14 0z" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>
    <input class="srch__input" type="search" name="q" aria-label="강의 검색" placeholder="강의 검색" required>
    <button class="srch__btn" type="submit">검색</button>
  </div>
  <p class="srch__result" role="status"></p>
</form>`,
  css: `.srch { width: 320px; max-width: 100%; }
.srch__box { display: flex; align-items: center; gap: 8px; padding: 6px 6px 6px 12px; background: #fff; border: 1px solid #d4d4d8; border-radius: 8px; }
.srch__box:focus-within { outline: 2px solid #2563eb; outline-offset: -1px; }
.srch__icon { flex-shrink: 0; color: #71717a; }
.srch__input { flex: 1; min-width: 0; font: inherit; font-size: 15px; color: #18181b; background: none; border: 0; outline: 0; }
.srch__btn { padding: 7px 14px; font: inherit; font-size: 13px; color: #fff; background: #2563eb; border: 0; border-radius: 6px; cursor: pointer; }
.srch__result { min-height: 20px; margin: 8px 0 0; font-size: 13px; color: #52525b; }`,
  js: `document.querySelectorAll('.srch').forEach((form) => {
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    // 여기에서 실제 검색을 실행한다
    const query = form.querySelector('.srch__input').value;
    form.querySelector('.srch__result').textContent = '‘' + query + '’ 검색 결과가 여기에 표시됩니다.';
  });
});`,
});

COMPONENTS.push({
  id: 'slider-controls', num: 27, name: 'Slider Controls', nameKo: '슬라이더', cat: 'input',
  def: '손잡이를 끌어 값을 고르는 요소',
  desc: '음량, 밝기, 가격대처럼 대략적인 값을 조절할 때 쓴다. 정확한 숫자가 필요하면 입력 칸이나 스테퍼를 쓴다.',
  html: `<label class="sld">
  <span class="sld__label">볼륨</span>
  <input class="sld__range" type="range" min="0" max="100" value="40">
  <output class="sld__value">40</output>
</label>`,
  css: `.sld { display: flex; align-items: center; gap: 12px; width: 300px; max-width: 100%; font-size: 14px; color: #18181b; }
.sld__label { flex-shrink: 0; }
.sld__range { flex: 1; min-width: 0; accent-color: #2563eb; cursor: pointer; }
.sld__value { width: 28px; text-align: right; font-variant-numeric: tabular-nums; }`,
  js: `document.querySelectorAll('.sld').forEach((root) => {
  root.querySelector('.sld__range').addEventListener('input', (e) => {
    root.querySelector('.sld__value').textContent = e.target.value;
  });
});`,
});

COMPONENTS.push({
  id: 'stepper', num: 28, name: 'Stepper', nameKo: '스테퍼', cat: 'input',
  def: '버튼을 눌러 값을 정해진 단위로 늘리고 줄이는 요소',
  desc: '상품 수량이나 인원수처럼 작은 숫자를 조절할 때 쓴다. 한계에 닿으면 버튼을 비활성화한다.',
  html: `<div class="stp" role="group" aria-label="수량" data-min="1" data-max="10">
  <button class="stp__btn" data-step="-1" aria-label="수량 줄이기">−</button>
  <output class="stp__value">1</output>
  <button class="stp__btn" data-step="1" aria-label="수량 늘리기">+</button>
</div>`,
  css: `.stp { display: inline-flex; align-items: center; overflow: hidden; background: #fff; border: 1px solid #d4d4d8; border-radius: 6px; }
.stp__btn { width: 42px; height: 42px; padding: 0; font-size: 18px; color: #18181b; background: none; border: 0; cursor: pointer; }
.stp__btn:hover:enabled { background: #f4f4f5; }
.stp__btn:disabled { opacity: 0.3; cursor: not-allowed; }
.stp__btn:focus-visible { outline-offset: -2px; }
.stp__value { min-width: 48px; font-size: 15px; line-height: 42px; text-align: center; color: #18181b; border: solid #e4e4e7; border-width: 0 1px; }`,
  js: `document.querySelectorAll('.stp').forEach((root) => {
  const output = root.querySelector('.stp__value');
  const [minus, plus] = root.querySelectorAll('.stp__btn');
  const min = Number(root.dataset.min);
  const max = Number(root.dataset.max);

  function set(value) {
    output.textContent = value;
    minus.disabled = value <= min;
    plus.disabled = value >= max;
  }
  [minus, plus].forEach((button) => {
    button.addEventListener('click', () => set(Number(output.textContent) + Number(button.dataset.step)));
  });
  set(Number(output.textContent));
});`,
});

COMPONENTS.push({
  id: 'toggle', num: 32, name: 'Toggle', nameKo: '토글', cat: 'input',
  def: '설정 하나를 바로 켜고 끄는 스위치',
  desc: '누르는 즉시 적용되는 설정에 쓴다. 저장 버튼을 눌러야 적용되는 항목이라면 체크박스를 쓴다.',
  html: `<div class="tgl">
  <span id="tgl-label">알림 받기</span>
  <button class="tgl__switch" role="switch" aria-checked="false" aria-labelledby="tgl-label">
    <span class="tgl__knob"></span>
  </button>
</div>`,
  css: `.tgl { display: flex; align-items: center; justify-content: space-between; width: 220px; max-width: 100%; font-size: 15px; color: #18181b; }
.tgl__switch { width: 46px; height: 26px; padding: 3px; background: #a1a1aa; border: 0; border-radius: 13px; cursor: pointer; transition: background-color 150ms; }
.tgl__switch[aria-checked="true"] { background: #2563eb; }
.tgl__knob { display: block; width: 20px; height: 20px; background: #fff; border-radius: 50%; transition: transform 150ms; }
.tgl__switch[aria-checked="true"] .tgl__knob { transform: translateX(20px); }`,
  js: `document.querySelectorAll('.tgl__switch').forEach((button) => {
  button.addEventListener('click', () => {
    const on = button.getAttribute('aria-checked') !== 'true';
    button.setAttribute('aria-checked', String(on));
    // 여기에서 바뀐 설정(on)을 저장한다
  });
});`,
});
