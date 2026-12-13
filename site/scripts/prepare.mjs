// docs/ を public/docs/ に写し、sara のブロックを Typst ソースにする。
// ビルドのとき、Astro がここで写したファイルを読んで、各ページを静的な HTML にする。写した Markdown もそのまま配る。
//
// 使い方: node scripts/prepare.mjs [--sara2typst パス]
//   --sara2typst を渡すと、```sara のブロックと言語名なしのブロックを sara2typst に通し、
//   通ったものを public/typst/<hash>.typ に置く(scripts/draw.py が SVG にする)。通らなければ、ブラウザでは文字のまま出す。
//   渡さなければ、Typst の絵は作らない(Markdown だけで組める)。
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const site = join(here, '..');
const docs = join(site, '..', 'docs');
const pub = join(site, 'public');
const args = process.argv.slice(2);
const i = args.indexOf('--sara2typst');
const sara2typst = i >= 0 ? args[i + 1] : process.env.SARA2TYPST;

// 前回の出力を消してから作り直す
for (const d of ['docs', 'typst']) rmSync(join(pub, d), { recursive: true, force: true });
mkdirSync(join(pub, 'typst'), { recursive: true });

const walk = (d) => readdirSync(d).flatMap((n) => {
  const p = join(d, n);
  return statSync(p).isDirectory() ? walk(p) : [p];
});

// ``` の組を、字下げを合わせて正しく取る
const FENCE = /^([ \t]*)```([A-Za-z0-9-]*)[ \t]*\n([\s\S]*?)^\1```[ \t]*$/gm;
export const blockHash = (body) => createHash('sha256').update(body, 'utf8').digest('hex').slice(0, 16);

const pages = [];
const blocks = {};
const stats = { pages: 0, typstPages: 0, drawn: 0, kept: 0 };
const failures = [];
const work = mkdtempSync(join(tmpdir(), 'sara-'));

for (const file of walk(docs).sort()) {
  const rel = relative(docs, file).split('\\').join('/');
  if (rel.startsWith('_') || rel.includes('/_')) continue;
  const out = join(pub, 'docs', rel);
  mkdirSync(dirname(out), { recursive: true });
  cpSync(file, out);
  if (!/\.(md|typ)$/.test(rel)) continue;

  const text = readFileSync(file, 'utf8');
  const kind = rel.endsWith('.typ') ? 'typst' : 'markdown';
  const slug = rel.replace(/\.(md|typ)$/, '').replace(/(^|\/)index$/, '$1');
  const title = kind === 'markdown'
    ? (text.match(/^# (.+)$/m)?.[1] ?? slug)
    : (text.match(/^\/\/ title: (.+)$/m)?.[1] ?? slug);
  const headings = kind === 'markdown'
    ? [...text.matchAll(/^##\s+(.+)$/gm)].map((m) => m[1].trim())
    : [];
  pages.push({ slug, src: rel, kind, title, headings, lang: rel.startsWith('en/') ? 'en' : 'ja' });
  stats.pages++;
  if (kind === 'typst') { stats.typstPages++; continue; }

  if (!sara2typst) continue;
  for (const m of text.matchAll(FENCE)) {
    const [, ind, lang, raw] = m;
    // 字下げの中のブロックは、ブラウザの Markdown と同じく、閉じ括弧の字下げぶんを外して比べる
    const body = ind ? raw.split('\n').map((l) => (l.startsWith(ind) ? l.slice(ind.length) : l.trimStart())).join('\n') : raw;
    if (!(lang === 'sara' || (lang === '' && body.trim()))) continue;
    const h = blockHash(body);
    if (h in blocks) continue;
    const src = join(work, `${h}.sara`);
    const dst = join(pub, 'typst', `${h}.typ`);
    writeFileSync(src, body);
    try {
      execFileSync(sara2typst, [src, '-o', dst, '--page', 'auto'], { stdio: ['ignore', 'ignore', 'pipe'] });
      blocks[h] = true;
      stats.drawn++;
    } catch (e) {
      blocks[h] = false;
      stats.kept++;
      if (lang === 'sara') failures.push(`${rel}: ${String(e.stderr || e.message).trim().split('\n').pop()}`);
    }
  }
}
rmSync(work, { recursive: true, force: true });

// 描けたブロックだけを並べる(ブラウザは、ここにあるものだけ Typst を読みに行く)
const drawn = Object.keys(blocks).filter((h) => blocks[h]).sort();
writeFileSync(join(pub, 'pages.json'), JSON.stringify({ pages, sara: drawn }, null, 1));
console.error(JSON.stringify(stats));
for (const f of failures) console.error('warning:', f);
