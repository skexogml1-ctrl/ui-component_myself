#!/usr/bin/env bash
# SessionEnd 훅: 이 폴더의 Claude Code 세션에서 사용자가 입력한 프롬프트만 prompt.md에 추가한다.
# 이미 기록한 항목은 prompt.md 안의 <!-- p:ID --> 표시로 구분하므로 여러 번 실행해도 겹치지 않는다.
# 직접 실행: echo '{"transcript_path":"<세션 기록>.jsonl"}' | bash extract-my-prompts.sh [출력 파일]
set -euo pipefail
OUT="${1:-$(dirname "$0")/../../prompt.md}"

node -e '
const fs = require("fs"), path = require("path");
const out = process.argv[1];
const dir = path.dirname(JSON.parse(fs.readFileSync(0, "utf8")).transcript_path);

// shortcut: 알려진 형식의 비밀 값만 가린다. 다른 형식을 쓰게 되면 여기에 추가한다.
const mask = (s) => s
  .replace(/-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?(-----END [A-Z ]*PRIVATE KEY-----|$)/g, "[삭제됨]")
  .replace(/\b(sk-[\w-]{16,}|gh[pousr]_\w{20,}|github_pat_\w{20,}|AKIA[A-Z0-9]{16}|AIza[\w-]{30,}|xox[a-z]-[\w-]{10,}|eyJ[\w-]+\.[\w-]+\.[\w-]+)/g, "[삭제됨]")
  .replace(/(:\/\/[^\s:\/@]+:)[^\s@\/]+@/g, "$1[삭제됨]@")
  .replace(/(Bearer\s+)[\w.~+\/=-]{8,}/gi, "$1[삭제됨]")
  .replace(/((?:password|passwd|pwd|secret|token|api[_-]?key|비밀번호|비번|암호|토큰|API\s*키)["\u0027]?(?:\s*[:=]\s*|(?:은|는|이|가)\s+))["\u0027]?[!-~]{4,}/gi, "$1[삭제됨]");

const textOf = (content) => {
  const blocks = typeof content === "string" ? [content]
    : (content || []).filter((b) => b.type === "text").map((b) => b.text);
  const raw = blocks.join("\n");
  const cmd = raw.match(/<command-name>(.*?)<\/command-name>/);
  if (cmd) {
    const args = (raw.match(/<command-args>([\s\S]*?)<\/command-args>/) || [])[1] || "";
    return "`" + cmd[1] + "`" + (args.trim() ? " " + args.trim() : "");
  }
  return raw.replace(/<(ide_\w+|system-reminder)>[\s\S]*?<\/\1>/g, "").replace(/\r\n?/g, "\n").trim();
};

const found = [];
for (const f of fs.readdirSync(dir).filter((f) => f.endsWith(".jsonl"))) {
  for (const line of fs.readFileSync(path.join(dir, f), "utf8").split("\n")) {
    let r;
    try { r = JSON.parse(line); } catch { continue; } // 빈 줄이나 쓰는 중인 마지막 줄
    if (r.isMeta || r.isSidechain) continue;
    const q = r.type === "attachment" && r.attachment?.type === "queued_command" ? r.attachment : null; // 작업 중에 보낸 메시지
    if (!q && r.type !== "user") continue;
    if ((q?.origin || r.origin)?.kind !== "human") continue;
    const text = textOf(q ? q.prompt : r.message.content);
    if (text) found.push({ id: (r.promptId && !q ? r.promptId : r.uuid).slice(0, 13), at: new Date(r.timestamp), text: mask(text) });
  }
}
found.sort((a, b) => a.at - b.at);

const old = fs.existsSync(out) ? fs.readFileSync(out, "utf8") : "";
const seen = new Set([...old.matchAll(/<!-- p:(.*?) -->/g)].flatMap((m) => m[1].split(" ")));
let num = Math.max(0, ...[...old.matchAll(/^(\d+)\. /gm)].map((m) => +m[1]));
let day = [...old.matchAll(/^## (\d{4}-\d\d-\d\d)/gm)].pop()?.[1];
let add = "";
for (const { id, at, text } of found) {
  if (seen.has(id)) continue;
  seen.add(id);
  const d = [at.getFullYear(), at.getMonth() + 1, at.getDate()].map((n) => String(n).padStart(2, "0")).join("-");
  if (d !== day) { add += `\n## ${d}\n\n`; day = d; }
  const head = `${++num}. `, pad = " ".repeat(head.length);
  add += head + text.split("\n").map((l, i) => (i && l ? pad + l : l)).join("\n") + `\n${pad}<!-- p:${id} -->\n`;
}
if (add) fs.appendFileSync(out, (!old ? "# 프롬프트 기록\n" : old.endsWith("\n") ? "" : "\n") + add);
' "$OUT"
