const CATEGORIES = {
  input: '입력 컨트롤',
  nav: '내비게이션',
  info: '정보 표시',
  container: '컨테이너',
  overlay: '공통 레이어',
};
const LANGS = { html: 'xml', css: 'css', js: 'javascript' };

const side = document.getElementById('side');
const navList = document.getElementById('navList');
const detail = document.getElementById('detail');
const menuToggle = document.getElementById('menuToggle');

function el(tag, props, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}

function setMenu(open) {
  side.classList.toggle('is-open', open);
  menuToggle.setAttribute('aria-expanded', open);
}

function buildPreview(c) {
  const base = '*{box-sizing:border-box}body{margin:0;padding:28px;min-height:100vh;display:flex;align-items:center;justify-content:center;font-family:"Noto Sans KR","Malgun Gothic",sans-serif}body>div{min-width:0}';
  const frame = el('iframe', { title: c.nameKo + ' 미리보기' });
  frame.setAttribute('sandbox', 'allow-scripts allow-forms');
  frame.srcdoc = `<!DOCTYPE html><html lang="ko"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><style>${base}${c.css}</style><body><div>${c.html}</div><script>${c.js}</script></body></html>`;
  return el('div', { className: 'panel' }, frame);
}

function buildCode(source, lang) {
  const code = el('code', { className: 'language-' + LANGS[lang], textContent: source });
  // CDN을 불러오지 못해도 코드는 일반 텍스트로 보인다
  if (window.hljs) hljs.highlightElement(code);
  const copy = el('button', { className: 'copy', textContent: '복사' });
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(source);
      copy.textContent = '복사됨 ✓';
    } catch {
      copy.textContent = '복사 실패';
    }
    setTimeout(() => { copy.textContent = '복사'; }, 1200);
  });
  return el('div', { className: 'panel' }, copy, el('pre', {}, code));
}

function show() {
  const c = COMPONENTS.find((x) => '#' + x.id === location.hash) || COMPONENTS[0];
  navList.querySelectorAll('a').forEach((a) => {
    if (a.hash === '#' + c.id) a.setAttribute('aria-current', 'page');
    else a.removeAttribute('aria-current');
  });

  const panels = { 미리보기: buildPreview(c) };
  for (const lang of ['html', 'css', 'js']) {
    if (c[lang]) panels[lang.toUpperCase()] = buildCode(c[lang], lang);
  }
  const tabs = el('div', { className: 'tabs' });
  const select = (name) => {
    for (const tab of tabs.children) tab.setAttribute('aria-pressed', tab.textContent === name);
    for (const key in panels) panels[key].hidden = key !== name;
  };
  for (const name in panels) {
    const tab = el('button', { textContent: name });
    tab.addEventListener('click', () => select(name));
    tabs.append(tab);
  }
  select('미리보기');

  detail.replaceChildren(
    el('h2', {}, c.name + ' ', el('small', { textContent: c.nameKo })),
    el('p', { className: 'definition', textContent: c.def }),
    el('p', { className: 'desc', textContent: c.desc }),
    tabs,
    ...Object.values(panels),
  );
  detail.scrollTop = 0;
  setMenu(false);
}

COMPONENTS.sort((a, b) => a.num - b.num);
for (const cat in CATEGORIES) {
  const items = COMPONENTS.filter((c) => c.cat === cat);
  if (!items.length) continue;
  navList.append(
    el('h2', { textContent: `${CATEGORIES[cat]} (${items.length})` }),
    ...items.map((c) => el('a', { href: '#' + c.id }, c.name, el('span', { textContent: c.nameKo }))),
  );
}
menuToggle.addEventListener('click', () => setMenu(!side.classList.contains('is-open')));
window.addEventListener('hashchange', show);
show();
