const test = require('node:test');
const assert = require('node:assert');
const fs = require('node:fs');
const path = require('node:path');

const root = path.join(__dirname, '..');
const dir = path.join(root, 'data');
const files = fs.readdirSync(dir);
globalThis.window = globalThis;
for (const file of files) require(path.join(dir, file));

test('모든 data 파일이 index.html에 연결되어 있다', () => {
  const page = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
  for (const file of files) assert.ok(page.includes(`src="data/${file}"`), file);
});

test('id와 num이 겹치지 않는다', () => {
  for (const key of ['id', 'num']) {
    assert.strictEqual(new Set(COMPONENTS.map((c) => c[key])).size, COMPONENTS.length, key);
  }
});

test('UI 요소 32개와 공통 레이어 6개가 모두 있다', () => {
  const nums = COMPONENTS.map((c) => c.num).sort((a, b) => a - b);
  for (let n = 1; n <= 38; n++) assert.ok(nums.includes(n), n + '번 누락');
});

for (const c of COMPONENTS) {
  test(`${c.id}: 필드와 코드가 올바르다`, () => {
    for (const key of ['id', 'name', 'nameKo', 'def', 'desc', 'html', 'css']) assert.ok(c[key], key);
    assert.ok(Number.isInteger(c.num));
    assert.ok(['input', 'nav', 'info', 'container', 'overlay'].includes(c.cat), c.cat);
    assert.strictEqual(typeof c.js, 'string');
    assert.ok(!/<\/script/i.test(c.js), 'js에 닫는 script 태그가 있으면 미리보기가 깨진다');
    new Function(c.js);
  });
}
