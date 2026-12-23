# CLAUDE.md

이 파일은 Claude Code(claude.ai/code)가 이 저장소의 코드를 다룰 때 따라야 할 지침이다. **이 파일은 반드시 한국어로 작성한다.**

## 프로젝트

UI 컴포넌트를 골라 미리 보고, 코드를 복사해 자기 사이트에 붙여넣는 카탈로그 페이지다. 두 묶음을 담는다.

- **UI 요소 32가지:** [CareerFoundry 용어집](https://careerfoundry.com/en/blog/ui-design/ui-element-glossary/)의 1~32번. 이름과 번호는 원문 순서를 따른다. 카테고리 배정은 원문에 없으므로 `docs/resource/component-portfolio.html`의 `cat` 값을 따른다.
- **공통 레이어(33번부터):** 경고 모달 33, 확인 모달 34, 알림 모달 35, 토스트 36, 스낵바 37, 바텀 시트 38. 추가 후보는 상단 배너, 드로어, 인라인 알림이다.

화면 요구사항은 다음과 같다.

- 왼쪽 목록에서 항목을 누르면 오른쪽에 컴포넌트명, 정의, 설명이 나오고 그 아래에 미리보기 / HTML / CSS / JS 탭이 나온다. JS가 없는 컴포넌트는 JS 탭을 숨긴다.
- 코드 탭마다 코드 하이라이트와 복사 버튼이 있다.

UI 요소 32개와 공통 레이어 6개가 모두 들어 있다. 진행 상황은 `progress.md`를 본다.

## 명령

빌드와 패키지 설치가 없다. `index.html`을 브라우저로 바로 열어 실행한다.

```bash
node --test                                    # 데이터 검사 전체
node --test --test-name-pattern="accordion"    # 컴포넌트 하나만 검사
```

## 구조

- `data/<카테고리>.js`: 컴포넌트 데이터. 각 파일이 전역 배열 `COMPONENTS`에 `push`한다. **컴포넌트를 추가할 때는 여기만 고친다.** 목록과 화면은 자동으로 만들어진다.
- `assets/app.js`: 목록, 상세 화면, 탭, 복사, 미리보기를 렌더링한다. 선택한 항목은 URL 해시(`#accordion`)로 관리한다.
- `test/data.test.js`: 필수 필드, 중복 `id`/`num`, JS 문법, `index.html` 연결 여부를 검사한다.

`file://`로 열어도 동작해야 하므로 ES 모듈과 `fetch`를 쓰지 않고 일반 `<script>`로 불러온다. 새 데이터 파일은 `index.html`에서 `assets/app.js`보다 앞에 연결한다.

항목 형식은 `{ id, num, name, nameKo, cat, def, desc, html, css, js }`이다. `def`는 한 줄 정의, `desc`는 쓰임새 설명, `cat`은 `input`/`nav`/`info`/`container`/`overlay` 중 하나이며, JS가 없으면 `js: ''`로 둔다.

### 컴포넌트 코드 작성 규칙

- `html` + `css` + `js`만 복사해도 동작해야 한다. Tailwind, Lucide 같은 외부 라이브러리와 카탈로그 페이지의 스타일에 의존하지 않는다.
- 붙여넣는 사이트와 충돌하지 않도록 클래스명에 컴포넌트별 접두사(`acc__head`)를 쓰고, 태그 선택자나 `body`에 직접 스타일을 주지 않는다.
- 미리보기는 `sandbox="allow-scripts allow-forms"` iframe의 `srcdoc`에서 실행된다. `alert()`/`confirm()`과 `localStorage`는 동작하지 않는다. `position: fixed` 레이어는 iframe 안에 머문다.
- `js`의 최상위에는 `const`/`let`을 두지 않는다. 여러 컴포넌트를 한 페이지에 붙여넣으면 이름이 충돌한다. `querySelectorAll('.접두사').forEach((root) => { … })`로 감싸거나 고유한 이름의 함수만 둔다.
- 모달과 시트는 `<dialog>`와 `showModal()`을 쓴다. 포커스 가두기와 Esc 닫기를 브라우저가 처리한다.
- `js`에 닫는 script 태그 문자열을 넣지 않는다. 미리보기가 깨진다.

## 참고 자료 (`docs/resource/`)

사이트 코드가 아니라 옮겨 쓸 원본이다. 직접 수정하지 않는다. 형식이 서로 달라 그대로 복사할 수 없고 위 항목 형식에 맞춰 옮겨야 한다.

| 파일 | 쓰임 |
|---|---|
| `component-portfolio.html` | **주 원본.** 32개 요소의 순수 HTML/CSS/JS. 이 프로젝트의 화면 구조와 iframe 미리보기도 여기서 왔다 (`ko` → `nameKo`, `n` → `num`) |
| `ui-components-32-catalog.html` | 같은 32개의 다른 구현. `usecase`, `feature`는 `desc`를 쓸 때 참고 |
| `ui-component.html` | Tailwind와 Lucide 기반이라 코드는 옮기지 않고 동작과 디자인만 참고. 20번이 Notification이 아닌 Badge다 |
| `alert-ui-showcase.html` | 공통 레이어의 원본. `code` 필드는 실제 구현이 아닌 예시이므로 `render`/`fire`와 `<style>`을 참고 |
| `label-chip-system.html` | Tag의 칩, 배지 디자인 |
| `colorpicker.html`, `color-personal-card.html` | 색상 팔레트 |

`component-portfolio.html`의 Bento Menu와 Modal 등은 `hidden` 속성을 준 요소에 `display: grid`나 `flex`를 지정해 숨김이 풀린다. 옮길 때 `[hidden] { display: none; }` 규칙을 해당 클래스에 추가한다. `ui-elements-demo.html`은 이 파일과 바이트 단위로 같은 중복 파일이다.

## 배포

목표는 GitHub Pages이며 아직 아무것도 설정하지 않았다. 웹 화면 설정은 `docs/resource/GITHUB_PAGES_GUIDE.md`, GitHub Actions 워크플로와 알려진 오류는 `docs/resource/TROUBLE_SHOOTING.md`를 참고한다. 두 문서는 다른 저장소를 기준으로 쓰였으므로 `ui-kit-playground.html`, `test`, `claude-code-expert/ui-component` 같은 이름은 바꿔서 적용한다.

- 권장 방식은 사이트 파일(`index.html`, `assets/`, `data/`)만 `_site`로 복사하는 Actions 워크플로다. 새 사이트 파일이나 폴더는 이 복사 단계에 추가해야 게시된다.
- 브랜치에서 직접 배포하면 내부 메모를 포함해 선택한 폴더 전체가 공개된다.

세션을 넘길 때는 `/handoff` 스킬(`.claude/skills/handoff/SKILL.md`)로 `.handoff.md`를 만든다. 이 파일도 게시하는 사이트에 포함하지 않는다. `docs/resource/HANDOFF_TEMPLATE.md`는 그 원본 양식이다. ✅는 증거(명령, `파일:라인`, 테스트 결과)가 있는 항목에만 표시한다.

## 작업 기록

사용자 요청마다 턴을 끝내기 전에 `progress.md`에 다음 번호로 한 일과 결과를 한국어로 추가하고, "남은 일" 목록을 갱신한다.

`prompt.md`는 아래 훅이 기록하므로 직접 추가하지 않는다. 훅은 질문까지 모두 기록하므로 12번부터는 두 파일의 번호가 다를 수 있다.

두 파일은 내부 기록이므로 게시하는 사이트에 포함하지 않는다.

## 프롬프트 기록 훅

`.claude/settings.local.json`의 `SessionEnd` 훅이 세션 종료 시 `.claude/hooks/extract-my-prompts.sh`를 실행한다. 이 스크립트는 이 폴더의 Claude Code 세션에서 사용자가 직접 입력한 프롬프트만 뽑아 `prompt.md`에 추가한다. `bash`와 `node`가 필요하다.

- `prompt.md`의 `<!-- p:ID -->` 주석은 중복 기록을 막는 표시다. 지우면 해당 프롬프트가 다시 기록된다.
- 알려진 형식의 비밀번호와 키는 `[삭제됨]`으로 바뀐다. 모든 형식을 잡지는 못하므로 커밋 전에 `prompt.md`를 확인한다.
- `settings.local.json`은 개인/머신 전용이라 커밋하지 않는다. 이 컴퓨터에서는 사용자 전역 gitignore가 제외하며, 저장소에는 `.gitignore`가 없다. 다른 컴퓨터에서는 훅을 다시 등록해야 한다.
