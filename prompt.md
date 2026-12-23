# 프롬프트 기록

사용자가 입력한 명령을 원문 그대로 시간순으로 기록한다.

<!-- p:5de5075a-faf2 1ed35a52-ce0b 3cd8664d-2749 ffcae10f-ca3a d4dc7483-70c7 f58ae521-074c 5e82e6df-55fe f4ec3f21-ad00 d2f91a6f-3b6f 96d2ed82-d35b aa7635d7-4e8d 19bd5418-dc98 e83ca2f2-cce2 b2af336a-2bcd 7d4e7e0f-c5d4 -->

## 2026-12-23

1. `/init`
2. CLAUDE.md랑 docs폴더 모두 커밋해줘.
3. 내가 명령하는 모든 사항들을 prompt.md로 저장해주고, 이후 진행단계를 모두 요약정리하는 md파일을 만들어줘
4. 적절한 커밋 메시지를 추천해줘
5. CLAUDE.md는 반드시 한국어로 써줘
6. https://careerfoundry.com/en/blog/ui-design/ui-element-glossary/ 를 기반으로 32가지 UI 컴포넌트와 컴포넌트의 미리보기, HTML, CSS, Javascript(있을경우) 코드 영역에 해당 코드들이 로드되어야 하고, 코드 하이라이트 기본적인 기능들이 적용되어야 해. 각 소스마다 복사하기 버튼을 통해 해당 요소를 복사해서 내 사이트에 붙여넣기 하는 컴포넌트 페이지를 만드는거야.

   촤측에는 UI 요소 리스트와 UX에 필요한 기본적인 공통 모달(경고, 확인, 알림, 토스트, 스낵바, 바텀 시트 등 사이트에 꼭 필요한 알림등 레이어 처리 관련 컴포넌트)들을 포함해서 해당 리스트를 누르면 우측 메인 컨텐츠 영역에 클릭한 컴포넌트 명 - 정의와 설명이 나오고 하단에는 미리보기 html, css, js 탭들이 나와서 각각의 기능을 수항하면 돼

   참고해야 할 리소스는 @docs/resource/component-portfolio.html 구조를 비롯해서 @docs/resource/ui-component.html @docs/resource/ui-components-32-catalog.html 이고 @docs/resource/label-chip-system.html @docs/resource/alert-ui-showcase.html 이고 @docs/resource/ 에 참고할 자료들들을 업로드 해놨어.

   이를 바탕으로 /init 을 실행해서 기본적인 CLAUDE.md를 비롯한 초기화 작업 진행하고 CLAUDE.md는 한글로 작성해
7. 미리보기와 html,css,js탭에 구분이 잘 안돼. 각각의 탭을 구분할수 있도록 시인성을 높여줘
8. UI 요소 나머지 31개와 공통 레이어 5개를 모두 채워줘
9. `/fewer-permission-prompts`
10. CLAUDE.md에 이 내용을 추가해줘
    프롬프트 기록 훅
    .claude/settings.local.json에 Stop 훅이 걸려 있어, 세션 종료 시 extract-my-prompts.sh가 이 폴더의 Claude Code 세션에서 사용자가 입력한 프롬프트만 뽑아 Prompt.md에 append한다. settings.local.json은 개인/머신 전용이라 .gitignore 처리돼 있다(커밋되지 않음).
