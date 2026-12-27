// index.html の機械的な検査 (ビルドなしの1ファイル構成なので、これが唯一の自動チェック)
// 1. インラインの <script> の構文  2. 外部 URL が CSP の許可先だけか  3. debugger / console.log の残り  4. CRLF の混入
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const file = join(dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
const html = readFileSync(file, 'utf8');
let ng = 0;
const fail = (m) => { console.log('✖ ' + m); ng++; };
const ok = (m) => console.log('✔ ' + m);

// 1. 構文
const scripts = [...html.matchAll(/<script(?:\s[^>]*)?>([\s\S]*?)<\/script>/g)];
scripts.forEach((m, i) => {
  const line = html.slice(0, m.index).split('\n').length;
  try { new vm.Script(m[1], { filename: `index.html#script${i + 1}`, lineOffset: line - 1 }); ok(`script ${i + 1} (${line} 行〜) の構文`); }
  catch (e) { fail(`script ${i + 1} の構文エラー: ${e.message}\n    ${(e.stack || '').split('\n').slice(0, 2).join(' / ')}`); }
});
if (!scripts.length) fail('<script> が見つからない');

// 2. 外部 URL (CSP の許可先 + 名前空間 + 自サイトの公開 URL)
const allowed = ['http://www.w3.org/2000/svg', 'https://fonts.googleapis.com', 'https://fonts.gstatic.com',
  'https://holidays-jp.github.io', 'https://api.open-meteo.com', 'https://open-meteo.com/', 'https://sunonex.github.io/calendar00/'];
const urls = new Set(html.match(/https?:\/\/[^\s"'`)<>\\]+/g) || []);
const stray = [...urls].filter((u) => !allowed.some((a) => u.startsWith(a)));
stray.length ? fail('許可先にない URL: ' + stray.join(', ')) : ok(`外部 URL は許可先のみ (${urls.size} 種)`);

// 3. 消し忘れ
html.split('\n').forEach((l, i) => { if (/\bdebugger\b|console\.log\(/.test(l)) fail(`${i + 1} 行: ${l.trim().slice(0, 80)}`); });

// 4. .editorconfig は LF (git は eol=lf で正規化するので、警告だけ)
if (html.includes('\r')) console.log('△ 作業ツリーの index.html が CRLF (git は LF に正規化するので害はない)');

console.log(ng ? `\n${ng} 件の問題` : '\n問題なし');
process.exit(ng ? 1 : 0);
