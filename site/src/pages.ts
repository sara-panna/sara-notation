// ビルドのとき、scripts/prepare.mjs が作った public/pages.json を読む。
// ページの中身はここでは読まず、ブラウザが開いたときに読み込む。
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

export type Page = {
  slug: string; src: string; kind: 'markdown' | 'typst';
  title: string; headings: string[]; lang: 'ja' | 'en';
};

export function loadPages(): Page[] {
  const raw = readFileSync(join(process.cwd(), 'public', 'pages.json'), 'utf8');
  return JSON.parse(raw).pages as Page[];
}

// 索引(index.md)の表の順に並べ、表にないページはあとに名前順で足す
export function ordered(pages: Page[], lang: 'ja' | 'en'): Page[] {
  const mine = pages.filter((p) => p.lang === lang);
  const home = mine.find((p) => p.slug === (lang === 'en' ? 'en/' : ''));
  const order: string[] = [];
  if (home) {
    const text = readFileSync(join(process.cwd(), 'public', 'docs', home.src), 'utf8');
    for (const m of text.matchAll(/\]\(([^)#]+)\.(?:md|typ)\)/g)) {
      const slug = (lang === 'en' ? 'en/' : '') + m[1].replace(/^\.\//, '');
      if (!order.includes(slug)) order.push(slug);
    }
  }
  const rank = (p: Page) => (p === home ? -1 : order.indexOf(p.slug) >= 0 ? order.indexOf(p.slug) : 1000);
  return mine.sort((a, b) => rank(a) - rank(b) || a.slug.localeCompare(b.slug));
}
