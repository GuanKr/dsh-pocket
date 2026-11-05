// strip-css-comments 安全性钉子（2026-11-05，自上游 v3.2.3
// tests/strip-css-comments.test.ts 移植改写）。
// 断言：
//   1) stripCssComments 只删真注释；引号字符串与 url() 里的 "/*" 原样保留。
//   2) 本仓样式模板剥注释前后规则列表一致（期望值用独立正则参考，避免自证）。
//   3) 所有 *_CSS 模板串不含 ${ 插值；bundle 启发式只处理 CSS 形状模板串。
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { stripCssComments, stripCssCommentsInBundle, stripEmittedCssModule } from '../scripts/strip-css-comments.mjs';

const here = dirname(fileURLToPath(import.meta.url));
const stylesDir = join(here, '..', 'client', 'mobile', 'upstream', 'styles');
const styleFiles = ['base.css.ts', 'layout.css.ts', 'compat.css.ts', 'misc.css.ts'];

const extractCss = (source) => {
  const m = source.match(/_CSS = `([\s\S]*)`/);
  assert.ok(m, 'template literal not found');
  return m[1];
};

/** 从 CSS 文本提出规则列表：剥注释 → 按花括号深度切段（含选择器与块体）。 */
const ruleList = (css) => {
  let depth = 0;
  const rules = [];
  let current = '';
  for (const ch of css) {
    current += ch;
    if (ch === '{') depth++;
    if (ch === '}') {
      depth--;
      if (depth === 0) {
        rules.push(current.replace(/\s+/g, ' ').trim());
        current = '';
      }
    }
  }
  if (current.trim()) rules.push(current.replace(/\s+/g, ' ').trim());
  return rules;
};

for (const file of styleFiles) {
  test(`stripCssComments keeps rules identical: ${file}`, () => {
    const css = extractCss(readFileSync(join(stylesDir, file), 'utf8'));
    const stripped = stripCssComments(css);
    // 期望值走独立的正则参考，不是再调用被测函数。本仓 CSS 的字符串/url 里
    // 没有 /*，所以该参考等价；将来若出现，扫描器会保留而正则会删，测试立刻红。
    assert.equal(
      ruleList(stripped).join('\n'),
      ruleList(css.replace(/\/\*[\s\S]*?\*\//g, '')).join('\n'),
      'rule list must not change beyond comment removal',
    );
    assert.ok(!stripped.includes('/*'), 'no comments survive');
    assert.ok(!css.includes('${'), 'styles module must stay interpolation-free');
  });
}

test('stripCssComments keeps /* inside strings and url(), removes real comments', () => {
  const literal = 'a{content:"/*keep*/";background:url(data:image/svg+xml,<svg>/*keep*/</svg>);color:red}';
  assert.equal(stripCssComments(literal), literal);
  assert.equal(stripCssComments('a{/* drop */color:red}'), 'a{color:red}');
});

test('stripCssCommentsInBundle only strips CSS-looking template literals', () => {
  const css = 'const css = `/* c */ @media (max-width:1px){.x{color:red}}`;';
  const out = stripCssCommentsInBundle(css);
  assert.ok(!out.includes('/* c */'), 'CSS template comment removed');
  assert.ok(out.includes('@media (max-width:1px){.x{color:red}}'));

  const plain = 'const text = `plain /* keep */ text`;';
  assert.equal(stripCssCommentsInBundle(plain), plain, 'non-CSS template untouched');

  const interpolated = 'const css = `/* c */ @media (min-width:${1}px){.x{}}`;';
  assert.equal(stripCssCommentsInBundle(interpolated), interpolated, 'interpolation skipped');
});

test('stripEmittedCssModule refuses interpolation', () => {
  assert.throws(
    () => stripEmittedCssModule('export const X_CSS = `a{b:${1}}`;'),
    /refusing to strip/,
  );
});

test('stripEmittedCssModule strips plain module', () => {
  const out = stripEmittedCssModule('export const X_CSS = `/* c */ a{b:c}`;');
  assert.equal(out, 'export const X_CSS = ` a{b:c}`;');
});
