// ビルドのとき、scripts/prepare.mjs が作った public/pages.json と、写した docs を読む。
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Page = {
  slug: string; src: string; kind: 'markdown' | 'typst';
  title: string; headings: string[]; lang: 'ja' | 'en';
  svgs?: string[];
};
export type Group = { title: string | null; pages: Page[] };

const pub = join(process.cwd(), 'public');

export function loadIndex(): { pages: Page[]; sara: string[] } {
  return JSON.parse(readFileSync(join(pub, 'pages.json'), 'utf8'));
}
export const loadPages = () => loadIndex().pages;
export const readDoc = (src: string) => readFileSync(join(pub, 'docs', src), 'utf8');

// 目次は、入口のページ(index.md)の <!-- nav --> と <!-- /nav --> のあいだから作る。
// そこの ### 見出しがカテゴリ、その下のリンクがページで、書いてある順がそのまま目次と「次へ」の順になる。
// 目次に書いていないページは、最後の「その他」に名前順で並べる。
export function groups(pages: Page[], lang: 'ja' | 'en'): Group[] {
  const mine = pages.filter((p) => p.lang === lang);
  const prefix = lang === 'en' ? 'en/' : '';
  const home = mine.find((p) => p.slug === prefix);
  const out: Group[] = home ? [{ title: null, pages: [home] }] : [];
  const used = new Set<Page>(home ? [home] : []);
  if (home) {
    const text = readDoc(home.src);
    const nav = text.match(/<!--\s*nav\b[\s\S]*?-->([\s\S]*?)<!--\s*\/nav\s*-->/)?.[1] ?? '';
    let cur: Group | null = null;
    for (const line of nav.split('\n')) {
      const h = line.match(/^###\s+(.+)$/);
      if (h) { cur = { title: h[1].trim(), pages: [] }; out.push(cur); continue; }
      for (const m of line.matchAll(/\]\(([^)#]+)\.(?:md|typ)\)/g)) {
        if (m[1].startsWith('..')) continue;
        const page = mine.find((p) => p.slug === prefix + m[1].replace(/^\.\//, ''));
        if (!page || used.has(page)) continue;
        if (!cur) { cur = { title: null, pages: [] }; out.push(cur); }
        cur.pages.push(page);
        used.add(page);
      }
    }
  }
  const rest = mine.filter((p) => !used.has(p)).sort((a, b) => a.slug.localeCompare(b.slug));
  if (rest.length) out.push({ title: lang === 'ja' ? 'その他' : 'Other', pages: rest });
  return out.filter((g) => g.pages.length);
}

export const href = (base: string, p: Page) => `${base}/${p.slug}${p.slug === '' || p.slug.endsWith('/') ? '' : '/'}`;
