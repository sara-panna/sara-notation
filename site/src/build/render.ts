// ビルドのときに、docs のページを HTML にする(静的ページ)。
// ページを開いた時点で本文がそろっているので、JavaScript なしでも、LLM や検索でも読める。
// sara のブロックと .typ のページは、ビルドのときに Typst で描いた SVG を <img> で置き、
// もとの文字も同じ場所に残す(画面では隠し、読み上げやテキストとしては読める)。
// mermaid と latex のブロックは文字のまま出し、ブラウザで絵にする(scripts/enhance.ts)。
import MarkdownIt from 'markdown-it';
import { createHash } from 'node:crypto';

const REPO = 'https://github.com/sara-panna/sara-notation/blob/main';

export type Ctx = {
  base: string;          // '/sara-notation'
  src: string;           // docs の中のパス(例: 'en/why.md')
  lang: 'ja' | 'en';
  drawn: Set<string>;    // Typst で描けた sara ブロックのハッシュ
};

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// scripts/prepare.mjs の blockHash と同じ
export const blockHash = (body: string) => createHash('sha256').update(body, 'utf8').digest('hex').slice(0, 16);

// GitHub と同じ見出しの id(小文字、記号を外す、空白を - に)
export function githubSlug(text: string) {
  return text.trim().toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
    .replace(/ /g, '-');
}

const isAbsolute = (href: string) => /^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('//');

// docs の中への相対リンクはこのサイトのページへ、docs の外は GitHub へ
export function pageHref(href: string, ctx: Ctx) {
  if (isAbsolute(href) || href.startsWith('#')) return href;
  const u = new URL(href, `https://x/docs/${ctx.src}`);
  if (!u.pathname.startsWith('/docs/')) return REPO + u.pathname + u.hash;
  const rel = decodeURIComponent(u.pathname.slice('/docs/'.length));
  if (/\.(md|typ)$/.test(rel)) {
    const slug = rel.replace(/\.(md|typ)$/, '').replace(/(^|\/)index$/, '$1');
    return `${ctx.base}/${slug}${slug === '' || slug.endsWith('/') ? '' : '/'}${u.hash}`;
  }
  return `${ctx.base}/docs/${rel}${u.hash}`;
}

function imageSrc(src: string, ctx: Ctx) {
  if (isAbsolute(src) || src.startsWith('/')) return src;
  const u = new URL(src, `https://x/docs/${ctx.src}`);
  return u.pathname.startsWith('/docs/') ? `${ctx.base}${u.pathname}` : `${REPO.replace('/blob/', '/raw/')}${u.pathname}`;
}

// 絵と、そのもとの文字。絵は画面に、文字は読み上げとテキストに
export function figureWithText(svg: string, text: string, label: string) {
  return `<div class="typst-figure"><img src="${esc(svg)}" alt="" decoding="async" loading="lazy" /></div>`
    + `<pre class="figure-text" aria-label="${esc(label)}"><code>${esc(text)}</code></pre>`;
}

export function renderMarkdown(text: string, ctx: Ctx) {
  const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
  const seen = new Map<string, number>();
  md.renderer.rules.heading_open = (tokens, i, opts, _env, self) => {
    const t = tokens[i + 1].children?.map((c) => c.content).join('') ?? '';
    let id = githubSlug(t);
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n) id = `${id}-${n}`;
    tokens[i].attrSet('id', id);
    return self.renderToken(tokens, i, opts);
  };
  md.renderer.rules.link_open = (tokens, i, opts, _env, self) => {
    const href = tokens[i].attrGet('href');
    if (href) tokens[i].attrSet('href', pageHref(href, ctx));
    return self.renderToken(tokens, i, opts);
  };
  const image = md.renderer.rules.image!;
  md.renderer.rules.image = (tokens, i, opts, env, self) => {
    const src = tokens[i].attrGet('src');
    if (src) tokens[i].attrSet('src', imageSrc(src, ctx));
    tokens[i].attrSet('loading', 'lazy');
    return image(tokens, i, opts, env, self);
  };
  md.renderer.rules.fence = (tokens, i) => {
    const t = tokens[i];
    const lang = t.info.trim().split(/\s+/)[0] ?? '';
    const code = esc(t.content);
    if (lang === 'mermaid') return `<div class="mermaid-box" data-src="${code}"><pre><code>${code}</code></pre></div>\n`;
    if (lang === 'latex' || lang === 'tex') return `<div class="latex-box" data-src="${code}"><pre><code>${code}</code></pre></div>\n`;
    if (lang === 'sara' || lang === '') {
      const h = blockHash(t.content);
      if (ctx.drawn.has(h)) {
        const label = ctx.lang === 'ja' ? 'この図の文字' : 'Text of this figure';
        return `<div class="sara-box" data-lang="${lang}">${figureWithText(`${ctx.base}/typst/${h}.svg`, t.content, label)}</div>\n`;
      }
      return `<div class="sara-box" data-lang="${lang}"><pre><code>${code}</code></pre></div>\n`;
    }
    return `<pre><code class="language-${esc(lang)}">${code}</code></pre>\n`;
  };
  return md.render(text);
}

// .typ のページ: 描けた SVG を並べ、もとの Typst ソースも残す
export function renderTypst(text: string, svgs: string[], ctx: Ctx) {
  const label = ctx.lang === 'ja' ? 'このページの Typst ソース' : 'Typst source of this page';
  if (!svgs.length) return `<div class="typst-page"><pre><code>${esc(text)}</code></pre></div>`;
  const imgs = svgs.map((f) => `<div class="typst-figure"><img src="${esc(`${ctx.base}/docs/${f}`)}" alt="" decoding="async" loading="lazy" /></div>`).join('');
  return `<div class="typst-page">${imgs}<pre class="figure-text" aria-label="${esc(label)}"><code>${esc(text)}</code></pre></div>`;
}
