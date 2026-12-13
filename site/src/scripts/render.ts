// ページを開いたときに、docs のファイルを読み込んで描く。
// Markdown は markdown-it、mermaid の図は mermaid、latex のブロックは MathJax。
// sara のブロックと .typ のページは、ビルドのときに Typst で SVG にしてあるので、それを読むだけ。
// 重い部品は、そのページで要るときだけ読む。
import MarkdownIt from 'markdown-it';

const REPO = 'https://github.com/sara-panna/sara-notation/blob/main';

type Ctx = { base: string; src: string; lang: string };

export async function renderPage(main: HTMLElement) {
  const ctx: Ctx = {
    base: main.dataset.base ?? '',
    src: (main.dataset.src ?? '').replace(/^.*?\/docs\//, ''),
    lang: document.documentElement.lang,
  };
  const loading = main.querySelector('.loading');
  try {
    const res = await fetch(main.dataset.src!);
    if (!res.ok) throw new Error(`${res.status}`);
    const text = await res.text();
    if (main.dataset.kind === 'typst') {
      const index = await pagesJson(ctx);
      const svgs: string[] = index.pages.find((p: any) => p.src === ctx.src)?.svgs ?? [];
      const box = document.createElement('div');
      box.className = 'typst-page';
      if (svgs.length) {
        for (const f of svgs) box.append(figure(`${ctx.base}/docs/${f}`, ''));
      } else {
        box.innerHTML = '<pre></pre>';
        box.querySelector('pre')!.textContent = text;
      }
      main.querySelector('.loading')?.replaceWith(box);
      return;
    }
    const article = document.createElement('article');
    article.innerHTML = markdown().render(text);
    fixLinks(article, ctx);
    main.replaceChildren(article);
    if (location.hash) document.getElementById(decodeURIComponent(location.hash.slice(1)))?.scrollIntoView();
    await Promise.all([drawMermaid(article), drawLatex(article)]);
    await drawSaraBlocks(article, ctx);
  } catch (e) {
    loading?.replaceWith(Object.assign(document.createElement('p'), {
      className: 'error',
      textContent: (ctx.lang === 'ja' ? 'ページを読み込めませんでした: ' : 'Could not load this page: ') + String(e),
    }));
  }
}

// ---- Markdown ----

function markdown() {
  const md = new MarkdownIt({ html: true, linkify: false, typographer: false });
  const seen = new Map<string, number>();
  md.renderer.rules.heading_open = (tokens, i, opts, _env, self) => {
    const text = tokens[i + 1].children?.map((t) => t.content).join('') ?? '';
    let id = githubSlug(text);
    const n = seen.get(id) ?? 0;
    seen.set(id, n + 1);
    if (n) id = `${id}-${n}`;
    tokens[i].attrSet('id', id);
    return self.renderToken(tokens, i, opts);
  };
  md.renderer.rules.fence = (tokens, i) => {
    const t = tokens[i];
    const lang = t.info.trim().split(/\s+/)[0] ?? '';
    const code = md.utils.escapeHtml(t.content);
    if (lang === 'mermaid') return `<div class="mermaid-box" data-src="${md.utils.escapeHtml(t.content)}"><pre><code>${code}</code></pre></div>\n`;
    if (lang === 'latex' || lang === 'tex') return `<div class="latex-box" data-src="${md.utils.escapeHtml(t.content)}"><pre><code>${code}</code></pre></div>\n`;
    if (lang === 'sara' || lang === '') return `<div class="sara-box" data-lang="${lang}" data-src="${md.utils.escapeHtml(t.content)}"><pre><code>${code}</code></pre></div>\n`;
    return `<pre><code class="language-${md.utils.escapeHtml(lang)}">${code}</code></pre>\n`;
  };
  return md;
}

// GitHub と同じ見出しの id(小文字、記号を外す、空白を - に)
function githubSlug(text: string) {
  return text.trim().toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\p{Pc}\- ]/gu, '')
    .replace(/ /g, '-');
}

// docs の中への相対リンクはこのサイトのページへ、docs の外は GitHub へ
function fixLinks(root: HTMLElement, ctx: Ctx) {
  const here = new URL(`https://x/docs/${ctx.src}`);
  for (const a of root.querySelectorAll<HTMLAnchorElement>('a[href]')) {
    const href = a.getAttribute('href')!;
    if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith('#') || href.startsWith('//')) continue;
    const u = new URL(href, here);
    if (!u.pathname.startsWith('/docs/')) { a.href = REPO + u.pathname + u.hash; continue; }
    const rel = decodeURIComponent(u.pathname.slice('/docs/'.length));
    if (/\.(md|typ)$/.test(rel)) {
      const slug = rel.replace(/\.(md|typ)$/, '').replace(/(^|\/)index$/, '$1');
      a.href = `${ctx.base}/${slug}${slug === '' || slug.endsWith('/') ? '' : '/'}${u.hash}`;
    } else {
      a.href = `${ctx.base}/docs/${rel}${u.hash}`;
    }
  }
  for (const img of root.querySelectorAll<HTMLImageElement>('img[src]')) {
    const src = img.getAttribute('src')!;
    if (/^[a-z][a-z0-9+.-]*:/i.test(src) || src.startsWith('/')) continue;
    const u = new URL(src, here);
    img.src = u.pathname.startsWith('/docs/') ? `${ctx.base}${u.pathname}` : `${REPO.replace('/blob/', '/raw/')}${u.pathname}`;
    img.loading = 'lazy';
  }
}

// ---- mermaid ----

async function drawMermaid(root: HTMLElement) {
  const boxes = [...root.querySelectorAll<HTMLElement>('.mermaid-box')];
  if (!boxes.length) return;
  try {
    const { default: mermaid } = await import('mermaid');
    const dark = matchMedia('(prefers-color-scheme: dark)').matches;
    mermaid.initialize({
      startOnLoad: false, theme: dark ? 'dark' : 'neutral', securityLevel: 'strict',
      themeVariables: { fontSize: '16px' },
      // 横に長い図は縮めずに横へ流す(縮めると字が小さくなる)
      timeline: { useMaxWidth: false },
    });
    let n = 0;
    for (const box of boxes) {
      try {
        const { svg } = await mermaid.render(`mermaid-${n++}`, box.dataset.src!);
        box.innerHTML = svg;
      } catch { /* 描けなければ文字のまま */ }
    }
  } catch { /* 読み込めなければ文字のまま */ }
}

// ---- LaTeX(MathJax) ----

async function drawLatex(root: HTMLElement) {
  const boxes = [...root.querySelectorAll<HTMLElement>('.latex-box')];
  if (!boxes.length) return;
  try {
    const mj = await loadMathJax();
    for (const box of boxes) {
      const src = box.dataset.src!;
      try {
        const node = await mj.tex2svgPromise(unwrapMath(src), { display: true });
        const fig = document.createElement('div');
        fig.className = 'latex-figure';
        fig.append(node);
        const details = document.createElement('details');
        details.innerHTML = `<summary>${document.documentElement.lang === 'ja' ? 'LaTeX のソース' : 'LaTeX source'}</summary>`;
        details.append(box.querySelector('pre')!);
        box.replaceChildren(fig, details);
      } catch { /* 描けなければ文字のまま */ }
    }
  } catch { /* 読み込めなければ文字のまま */ }
}

// \[ … \] や $$ … $$ で包んであれば外す
function unwrapMath(src: string) {
  const s = src.trim();
  const m = s.match(/^\\\[([\s\S]*)\\\]$/) ?? s.match(/^\$\$([\s\S]*)\$\$$/);
  return (m ? m[1] : s).trim();
}

let mathjax: Promise<any> | undefined;
function loadMathJax(): Promise<any> {
  mathjax ??= (async () => {
    const { default: url } = await import('mathjax/es5/tex-svg.js?url');
    (window as any).MathJax = {
      tex: { packages: { '[+]': ['ams'] } },
      svg: { fontCache: 'local' },
      startup: { typeset: false },
    };
    await new Promise<void>((ok, ng) => {
      const s = document.createElement('script');
      s.src = url; s.async = true; s.onload = () => ok(); s.onerror = () => ng(new Error('MathJax'));
      document.head.append(s);
    });
    const MJ = (window as any).MathJax;
    await MJ.startup.promise;
    // MathJax の CSS を入れる。入れないと、読み上げ用の MathML がそのまま見えて図が2つ出る
    document.head.append(MJ.svgStylesheet());
    return MJ;
  })();
  return mathjax;
}

// ---- sara と Typst ----

async function drawSaraBlocks(root: HTMLElement, ctx: Ctx) {
  const boxes = [...root.querySelectorAll<HTMLElement>('.sara-box')];
  if (!boxes.length) return;
  let drawn: Set<string>;
  try {
    drawn = new Set((await pagesJson(ctx)).sara as string[]);
  } catch { return; }
  for (const box of boxes) {
    const h = await hash(box.dataset.src!);
    if (drawn.has(h)) box.replaceChildren(figure(`${ctx.base}/typst/${h}.svg`, box.dataset.src!));
  }
}

let index: Promise<any> | undefined;
function pagesJson(ctx: Ctx) {
  index ??= fetch(`${ctx.base}/pages.json`).then((r) => r.json());
  return index;
}

async function hash(text: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('').slice(0, 16);
}

// 絵は <img> で置く(SVG どうしの id がぶつからないように)。代わりの文字は sara のソース
function figure(src: string, alt: string) {
  const fig = document.createElement('div');
  fig.className = 'typst-figure';
  const img = document.createElement('img');
  img.src = src;
  img.alt = alt;
  img.decoding = 'async';
  fig.append(img);
  return fig;
}
