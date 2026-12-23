window.COMPONENTS ??= [];

COMPONENTS.push({
  id: 'bento-menu', num: 2, name: 'Bento Menu', nameKo: '벤토 메뉴', cat: 'nav',
  def: '격자로 배열한 항목을 한 번에 펼쳐 보여주는 메뉴',
  desc: '도시락 칸을 닮은 아이콘을 쓴다. 구글 앱 실행기처럼 여러 서비스나 앱으로 이동할 때 알맞다.',
  html: `<div class="bento">
  <button class="bento__btn" aria-label="앱 메뉴" aria-expanded="false">
    <span></span><span></span><span></span>
    <span></span><span></span><span></span>
    <span></span><span></span><span></span>
  </button>
  <div class="bento__grid" hidden>
    <a class="bento__item" href="#">메일</a>
    <a class="bento__item" href="#">캘린더</a>
    <a class="bento__item" href="#">드라이브</a>
    <a class="bento__item" href="#">문서</a>
    <a class="bento__item" href="#">시트</a>
    <a class="bento__item" href="#">슬라이드</a>
  </div>
</div>`,
  css: `.bento { position: relative; display: inline-block; }
.bento__btn {
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
  width: 44px; height: 44px; padding: 11px; background: #fff;
  border: 1px solid #d4d4d8; border-radius: 8px; cursor: pointer; box-sizing: border-box;
}
.bento__btn span { background: #3f3f46; border-radius: 1px; }
.bento__grid {
  position: absolute; z-index: 10; top: calc(100% + 8px); left: 50%; transform: translateX(-50%);
  display: grid; grid-template-columns: repeat(3, 1fr); gap: 4px;
  width: 240px; padding: 12px; background: #fff; box-sizing: border-box;
  border: 1px solid #d4d4d8; border-radius: 8px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.bento__grid[hidden] { display: none; }
.bento__item { padding: 16px 4px; font-size: 13px; text-align: center; color: #18181b; text-decoration: none; border-radius: 6px; }
.bento__item:hover { background: #f4f4f5; }`,
  js: `document.querySelectorAll('.bento').forEach((root) => {
  const button = root.querySelector('.bento__btn');
  const menu = root.querySelector('.bento__grid');
  const toggle = (open) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => toggle(menu.hidden));
  menu.addEventListener('click', () => toggle(false));
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) toggle(false);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      toggle(false);
      button.focus();
    }
  });
});`,
});

COMPONENTS.push({
  id: 'breadcrumb', num: 3, name: 'Breadcrumb', nameKo: '브레드크럼', cat: 'nav',
  def: '현재 위치를 상위 단계부터 순서대로 보여주는 경로',
  desc: '계층이 깊은 쇼핑몰이나 문서 사이트에서 상위 페이지로 쉽게 돌아가게 한다. 마지막 항목은 현재 페이지라 링크를 걸지 않는다.',
  html: `<nav class="bc" aria-label="현재 위치">
  <ol>
    <li><a href="#">홈</a></li>
    <li><a href="#">전자기기</a></li>
    <li><a href="#">노트북</a></li>
    <li aria-current="page">게이밍 노트북</li>
  </ol>
</nav>`,
  css: `.bc ol { list-style: none; display: flex; flex-wrap: wrap; gap: 4px; padding: 0; margin: 0; font-size: 14px; }
.bc li { display: flex; align-items: center; color: #71717a; }
.bc li + li::before { content: "/"; margin: 0 8px; color: #d4d4d8; }
.bc a { color: #2563EB; text-decoration: none; }
.bc a:hover { text-decoration: underline; }
.bc [aria-current="page"] { color: #18181b; font-weight: 600; }`,
  js: '',
});

COMPONENTS.push({
  id: 'doner-menu', num: 9, name: 'Döner Menu', nameKo: '되너 메뉴', cat: 'nav',
  def: '길이가 점점 짧아지는 세 줄 아이콘으로 여는 메뉴',
  desc: '햄버거 메뉴의 변형으로, 보통 정렬이나 필터 옵션 묶음을 뜻한다. 상품 목록이나 표 위에 둔다.',
  html: `<div class="doner">
  <button class="doner__btn" aria-label="정렬 및 필터" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
  <fieldset class="doner__panel" hidden>
    <legend class="doner__title">정렬</legend>
    <label class="doner__option"><input type="radio" name="doner-sort" checked> 최신순</label>
    <label class="doner__option"><input type="radio" name="doner-sort"> 인기순</label>
    <label class="doner__option"><input type="radio" name="doner-sort"> 가격순</label>
  </fieldset>
</div>`,
  css: `.doner { position: relative; display: inline-block; }
.doner__btn {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
  width: 44px; height: 44px; padding: 0; background: #fff;
  border: 1px solid #d4d4d8; border-radius: 8px; cursor: pointer;
}
.doner__btn span { width: 20px; height: 2px; background: #3f3f46; border-radius: 1px; }
.doner__btn span:nth-child(2) { width: 14px; }
.doner__btn span:nth-child(3) { width: 8px; }
.doner__panel {
  position: absolute; z-index: 10; top: calc(100% + 8px); left: 50%; transform: translateX(-50%);
  width: 180px; margin: 0; padding: 14px; background: #fff; box-sizing: border-box;
  border: 1px solid #d4d4d8; border-radius: 8px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.doner__title { float: left; width: 100%; margin-bottom: 6px; padding: 0; font-size: 12px; color: #71717a; }
.doner__option { display: flex; clear: both; align-items: center; gap: 8px; padding: 5px 0; font-size: 14px; color: #18181b; cursor: pointer; }`,
  js: `document.querySelectorAll('.doner').forEach((root) => {
  const button = root.querySelector('.doner__btn');
  const menu = root.querySelector('.doner__panel');
  const toggle = (open) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => toggle(menu.hidden));
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) toggle(false);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      toggle(false);
      button.focus();
    }
  });
});`,
});

COMPONENTS.push({
  id: 'hamburger-menu', num: 13, name: 'Hamburger Menu', nameKo: '햄버거 메뉴', cat: 'nav',
  def: '길이가 같은 세 줄 아이콘으로 여는 내비게이션 메뉴',
  desc: '화면이 좁은 모바일에서 메뉴를 숨겨 둘 때 쓴다. 숨긴 메뉴는 눈에 덜 띄므로 핵심 메뉴는 밖에 두는 편이 좋다.',
  html: `<div class="ham">
  <button class="ham__btn" aria-label="메뉴" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
  <nav class="ham__menu" aria-label="주 메뉴" hidden>
    <a class="ham__link" href="#">홈</a>
    <a class="ham__link" href="#">강의</a>
    <a class="ham__link" href="#">블로그</a>
    <a class="ham__link" href="#">문의</a>
  </nav>
</div>`,
  css: `.ham { position: relative; display: inline-block; }
.ham__btn {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 5px;
  width: 44px; height: 44px; padding: 0; background: #fff;
  border: 1px solid #d4d4d8; border-radius: 8px; cursor: pointer;
}
.ham__btn span { width: 20px; height: 2px; background: #3f3f46; border-radius: 1px; transition: transform 120ms, opacity 120ms; }
.ham__btn[aria-expanded="true"] span:nth-child(1) { transform: translateY(7px) rotate(45deg); }
.ham__btn[aria-expanded="true"] span:nth-child(2) { opacity: 0; }
.ham__btn[aria-expanded="true"] span:nth-child(3) { transform: translateY(-7px) rotate(-45deg); }
.ham__menu {
  position: absolute; z-index: 10; top: calc(100% + 8px); left: 0; width: 160px; overflow: hidden;
  background: #fff; border: 1px solid #d4d4d8; border-radius: 8px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.ham__link { display: block; padding: 9px 14px; font-size: 14px; color: #18181b; text-decoration: none; }
.ham__link:hover { background: #f4f4f5; }`,
  js: `document.querySelectorAll('.ham').forEach((root) => {
  const button = root.querySelector('.ham__btn');
  const menu = root.querySelector('.ham__menu');
  const toggle = (open) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => toggle(menu.hidden));
  menu.addEventListener('click', () => toggle(false));
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) toggle(false);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      toggle(false);
      button.focus();
    }
  });
});`,
});

COMPONENTS.push({
  id: 'kebab-menu', num: 16, name: 'Kebab Menu', nameKo: '케밥 메뉴', cat: 'nav',
  def: '세로로 놓인 점 세 개로 여는 메뉴',
  desc: '카드나 목록의 한 항목에 적용할 편집, 공유, 삭제 같은 추가 동작을 모아 둔다.',
  html: `<div class="keb">
  <button class="keb__btn" aria-label="더보기" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
  <div class="keb__menu" hidden>
    <button class="keb__item">편집</button>
    <button class="keb__item">공유</button>
    <button class="keb__item">삭제</button>
  </div>
</div>`,
  css: `.keb { position: relative; display: inline-block; }
.keb__btn {
  display: flex; flex-direction: column; align-items: center; justify-content: center; gap: 4px;
  width: 40px; height: 40px; padding: 0; background: #fff;
  border: 1px solid #d4d4d8; border-radius: 8px; cursor: pointer;
}
.keb__btn span { width: 4px; height: 4px; background: #3f3f46; border-radius: 50%; }
.keb__menu {
  position: absolute; z-index: 10; top: calc(100% + 6px); left: 0; width: 130px; overflow: hidden;
  background: #fff; border: 1px solid #d4d4d8; border-radius: 8px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.keb__item { display: block; width: 100%; padding: 10px 14px; font: inherit; font-size: 14px; text-align: left; color: #18181b; background: none; border: 0; cursor: pointer; }
.keb__item:hover { background: #f4f4f5; }`,
  js: `document.querySelectorAll('.keb').forEach((root) => {
  const button = root.querySelector('.keb__btn');
  const menu = root.querySelector('.keb__menu');
  const toggle = (open) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => toggle(menu.hidden));
  menu.addEventListener('click', () => toggle(false));
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) toggle(false);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      toggle(false);
      button.focus();
    }
  });
});`,
});

COMPONENTS.push({
  id: 'meatballs-menu', num: 18, name: 'Meatballs Menu', nameKo: '미트볼 메뉴', cat: 'nav',
  def: '가로로 놓인 점 세 개로 여는 메뉴',
  desc: '숨은 옵션이 더 있다는 뜻이다. 역할은 케밥 메뉴와 같고 방향만 다르며, 표의 행이나 도구 모음 끝에 자주 둔다.',
  html: `<div class="meat">
  <button class="meat__btn" aria-label="옵션" aria-expanded="false">
    <span></span><span></span><span></span>
  </button>
  <div class="meat__menu" hidden>
    <button class="meat__item">이름 변경</button>
    <button class="meat__item">복제</button>
    <button class="meat__item">보관</button>
  </div>
</div>`,
  css: `.meat { position: relative; display: inline-block; }
.meat__btn {
  display: flex; align-items: center; justify-content: center; gap: 4px;
  width: 44px; height: 36px; padding: 0; background: #fff;
  border: 1px solid #d4d4d8; border-radius: 8px; cursor: pointer;
}
.meat__btn span { width: 4px; height: 4px; background: #3f3f46; border-radius: 50%; }
.meat__menu {
  position: absolute; z-index: 10; top: calc(100% + 6px); left: 0; width: 140px; overflow: hidden;
  background: #fff; border: 1px solid #d4d4d8; border-radius: 8px; box-shadow: 0 8px 24px rgba(0, 0, 0, 0.1);
}
.meat__item { display: block; width: 100%; padding: 10px 14px; font: inherit; font-size: 14px; text-align: left; color: #18181b; background: none; border: 0; cursor: pointer; }
.meat__item:hover { background: #f4f4f5; }`,
  js: `document.querySelectorAll('.meat').forEach((root) => {
  const button = root.querySelector('.meat__btn');
  const menu = root.querySelector('.meat__menu');
  const toggle = (open) => {
    menu.hidden = !open;
    button.setAttribute('aria-expanded', String(open));
  };
  button.addEventListener('click', () => toggle(menu.hidden));
  menu.addEventListener('click', () => toggle(false));
  document.addEventListener('click', (e) => {
    if (!root.contains(e.target)) toggle(false);
  });
  root.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !menu.hidden) {
      toggle(false);
      button.focus();
    }
  });
});`,
});

COMPONENTS.push({
  id: 'pagination', num: 21, name: 'Pagination', nameKo: '페이지네이션', cat: 'nav',
  def: '많은 콘텐츠를 여러 페이지로 나눠 이동하는 요소',
  desc: '현재 위치와 전체 분량을 알 수 있어 검색 결과나 게시판에 알맞다. 보통 목록 아래에 둔다.',
  html: `<nav class="pg" aria-label="페이지">
  <button class="pg__btn" data-step="-1">이전</button>
  <button class="pg__btn pg__num" aria-current="page">1</button>
  <button class="pg__btn pg__num">2</button>
  <button class="pg__btn pg__num">3</button>
  <button class="pg__btn pg__num">4</button>
  <button class="pg__btn" data-step="1">다음</button>
</nav>`,
  css: `.pg { display: flex; flex-wrap: wrap; gap: 6px; }
.pg__btn { min-width: 38px; height: 38px; padding: 0 10px; font: inherit; font-size: 14px; color: #18181b; background: #fff; border: 1px solid #d4d4d8; border-radius: 6px; cursor: pointer; }
.pg__btn:hover:enabled { border-color: #2563eb; }
.pg__btn[aria-current="page"] { color: #fff; background: #2563eb; border-color: #2563eb; }
.pg__btn:disabled { opacity: 0.4; cursor: not-allowed; }`,
  js: `document.querySelectorAll('.pg').forEach((root) => {
  const pages = [...root.querySelectorAll('.pg__num')];
  const steps = [...root.querySelectorAll('[data-step]')];
  let current = 0;

  function go(index) {
    current = index;
    pages.forEach((page, i) => {
      if (i === current) page.setAttribute('aria-current', 'page');
      else page.removeAttribute('aria-current');
    });
    steps.forEach((button) => { button.disabled = !pages[current + Number(button.dataset.step)]; });
    // 여기에서 해당 페이지의 목록을 불러온다
  }
  pages.forEach((page, i) => page.addEventListener('click', () => go(i)));
  steps.forEach((button) => button.addEventListener('click', () => go(current + Number(button.dataset.step))));
  go(0);
});`,
});

COMPONENTS.push({
  id: 'sidebar', num: 26, name: 'Sidebar', nameKo: '사이드바', cat: 'nav',
  def: '페이지 옆에 메뉴나 정보를 세로로 모아 둔 영역',
  desc: '관리자 화면이나 문서처럼 메뉴가 많고 자주 오가는 곳에 알맞다. 현재 메뉴는 분명하게 표시한다.',
  html: `<div class="sb">
  <nav class="sb__nav" aria-label="관리 메뉴">
    <a class="sb__link" href="#" aria-current="page">대시보드</a>
    <a class="sb__link" href="#">강의 목록</a>
    <a class="sb__link" href="#">수강생</a>
    <a class="sb__link" href="#">설정</a>
  </nav>
  <div class="sb__main">대시보드 화면</div>
</div>`,
  css: `.sb { display: flex; width: 420px; max-width: 100%; height: 220px; overflow: hidden; border: 1px solid #e4e4e7; border-radius: 8px; }
.sb__nav { flex: 0 0 140px; padding: 10px; background: #fafafa; border-right: 1px solid #e4e4e7; box-sizing: border-box; }
.sb__link { display: block; margin-bottom: 2px; padding: 9px 12px; font-size: 14px; color: #3f3f46; text-decoration: none; border-radius: 6px; }
.sb__link:hover { background: #f0f0f1; }
.sb__link[aria-current="page"] { color: #fff; background: #2563eb; }
.sb__main { flex: 1; padding: 20px; font-size: 14px; color: #52525b; }`,
  js: `document.querySelectorAll('.sb').forEach((root) => {
  const links = root.querySelectorAll('.sb__link');
  links.forEach((link) => {
    // 데모용: 실제 페이지로 이동하는 링크라면 이 스크립트는 필요 없다
    link.addEventListener('click', (e) => {
      e.preventDefault();
      links.forEach((other) => other.removeAttribute('aria-current'));
      link.setAttribute('aria-current', 'page');
      root.querySelector('.sb__main').textContent = link.textContent + ' 화면';
    });
  });
});`,
});

COMPONENTS.push({
  id: 'tab-bar', num: 30, name: 'Tab Bar', nameKo: '탭 바', cat: 'nav',
  def: '앱의 주요 화면을 오가는 하단 메뉴 막대',
  desc: '모바일 앱에서 엄지로 누르기 쉬운 화면 아래에 둔다. 항목은 3~5개가 알맞다.',
  html: `<div class="tabbar">
  <div class="tabbar__view">홈 화면</div>
  <nav class="tabbar__nav" aria-label="주요 화면">
    <button class="tabbar__btn" aria-current="page">홈</button>
    <button class="tabbar__btn">검색</button>
    <button class="tabbar__btn">알림</button>
    <button class="tabbar__btn">내 정보</button>
  </nav>
</div>`,
  css: `.tabbar { width: 300px; max-width: 100%; overflow: hidden; border: 1px solid #e4e4e7; border-radius: 12px; }
.tabbar__view { display: flex; align-items: center; justify-content: center; height: 160px; font-size: 14px; color: #52525b; }
.tabbar__nav { display: flex; border-top: 1px solid #e4e4e7; }
.tabbar__btn { flex: 1; padding: 13px 0; font: inherit; font-size: 13px; color: #52525b; background: #fafafa; border: 0; cursor: pointer; }
.tabbar__btn:focus-visible { outline-offset: -2px; }
.tabbar__btn[aria-current="page"] { font-weight: 700; color: #2563eb; background: #fff; box-shadow: inset 0 2px #2563eb; }`,
  js: `document.querySelectorAll('.tabbar').forEach((root) => {
  const buttons = root.querySelectorAll('.tabbar__btn');
  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      buttons.forEach((other) => other.removeAttribute('aria-current'));
      button.setAttribute('aria-current', 'page');
      root.querySelector('.tabbar__view').textContent = button.textContent + ' 화면';
    });
  });
});`,
});
