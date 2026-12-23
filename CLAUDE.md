# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

A portfolio/demo site for learning frontend UI components: the elements, their terminology, and copy-paste code to reuse in later projects. The site itself has not been built yet. There is no root `index.html`; everything so far is reference material in `docs/resource/`. UI copy, code comments and docs are in Korean (`<html lang="ko">`).

## Commands

There is no build, package manager, linter or test suite. Every page is a standalone HTML file with inline CSS and JS: open it directly in a browser to run it. Some pages load Google Fonts, and `ui-component.html` also needs the Tailwind and Lucide CDNs, so it does not render correctly offline.

## Reference pages (`docs/resource/`)

Three pages implement the same 32 UI elements (from CareerFoundry's "32 UI Elements" glossary). Each is a JS data array plus a render function, so adding or changing a component means editing its array entry, not the page markup. Their schemas and preview mechanisms differ, so entries cannot be copied between them unchanged:

| Page | Entry shape | How the preview runs |
|---|---|---|
| `component-portfolio.html` | `{ n, name, ko, cat, desc, html, css, js }` in `ELEMENTS` + `ELEMENTS_2`, merged into `DATA` | Isolated in an iframe via `srcdoc` (`buildSrcdoc`) that includes the entry's `css` and `js` |
| `ui-components-32-catalog.html` | `{ id, num, name, nameKo, cat, desc, usecase, feature, html, css, js }` in `components` | All 32 are injected into one document and `js` strings run via `new Function`. Class names and selectors must be unique across components. The `css` string is only displayed, so the same rules must also exist in the page's `<style>` |
| `ui-component.html` | `{ id, name, desc, html, css, script }` in `components` | Tailwind classes; one component at a time in `#render-target`. `script` is a real function, and its source is shown through `toString()` |

- `cat` is one of `input`, `nav`, `info`, `container`.
- `html`/`css`/`js` are template literals inside an inline `<script>`: write a closing script tag as `<\/script>`.
- `ui-elements-demo.html` is a byte-for-byte duplicate of `component-portfolio.html`.

The other pages cover single topics: `alert-ui-showcase.html` (10 alert patterns in a `demos` map of `{ title, desc, url, render, code }`, where `code` is a separate hand-written snippet), `label-chip-system.html` (chip and priority badge tokens, mostly static markup), `colorpicker.html` and `color-personal-card.html` (palettes).

## Deployment

The intended target is GitHub Pages; nothing is configured yet. `docs/resource/GITHUB_PAGES_GUIDE.md` covers the web UI setup and `docs/resource/TROUBLE_SHOOTING.md` the GitHub Actions workflow and known failures. Both were written for other repositories, so replace names such as `ui-kit-playground.html`, `test` and `claude-code-expert/ui-component`.

- The recommended approach is an Actions workflow that copies only the site files into `_site`. Any new site file must be added to that copy step or it will not be published.
- Deploying from a branch serves the whole selected folder publicly, including internal notes.

`docs/resource/HANDOFF_TEMPLATE.md` is the template for session handoff notes; items are marked ✅ only with evidence (command, `file:line` or test result).

## Session log

For every user request, before ending the turn:

- Append the request verbatim to `prompt.md`, under the current date and with the next number. Replace any secret or credential with `[삭제됨]`.
- Add a row with the same number to `progress.md` (in Korean) saying what was done and the result, and update its "남은 일" list.

Both are internal notes: keep them out of the published site.
