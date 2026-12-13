// 本文はビルドのときに HTML になっている(src/build/render.ts)。
// ここでは、ページを開いたあとに、ブラウザでしか描けないものだけを描く。
// mermaid の図は mermaid、latex のブロックは MathJax。どちらも、そのページで要るときだけ読む。
// ページの移動は ClientRouter が本文だけを差し替えるので、移動のたびに astro:page-load で描き直す。

export async function enhance(root: HTMLElement) {
  await Promise.all([drawMermaid(root), drawLatex(root)]);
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
