const { chromium } = require('playwright');

// Where the letters actually sit inside a box, computed from the font's own
// metrics rather than from screenshots, so it can sweep the whole desk fast.
const PROBE = () => {
  const cv = document.createElement('canvas').getContext('2d');
  const cache = {};
  function metrics(font){
    if(cache[font]) return cache[font];
    cv.font = font;
    const m = cv.measureText('H');
    const d = cv.measureText('Hxy');
    return (cache[font] = {
      cap: m.actualBoundingBoxAscent,
      asc: d.fontBoundingBoxAscent,
      desc: d.fontBoundingBoxDescent
    });
  }
  const out = [];
  document.querySelectorAll('body *').forEach(e => {
    const r = e.getBoundingClientRect();
    if (r.width < 4 || r.height < 4) return;
    // only elements whose own text is a direct child
    const txt = [...e.childNodes].filter(n => n.nodeType === 3 && n.textContent.trim()).map(n=>n.textContent.trim()).join(' ');
    if (!txt) return;
    const p = e.parentElement; if (!p) return;
    const ps = getComputedStyle(p);
    const centred = (ps.display === 'flex' || ps.display === 'inline-flex' || ps.display === 'grid')
                    && /center/.test(ps.alignItems);
    // a sibling that is not text: an icon, a dot, an image
    const sib = [...p.children].filter(c => c !== e)
      .some(c => c.tagName === 'SVG' || c.tagName === 'svg' || c.tagName === 'IMG' ||
                 /\bdot\b|\bico\b|\bicon\b/.test(c.className.baseVal || c.className || ''));
    if (!(centred && sib)) return;
    const cs = getComputedStyle(e);
    const font = cs.fontStyle+' '+cs.fontWeight+' '+cs.fontSize+' '+cs.fontFamily;
    const M = metrics(font);
    const lh = parseFloat(cs.lineHeight) || (parseFloat(cs.fontSize) * 1.2);
    const half = (lh - (M.asc + M.desc)) / 2;
    // Absolute position of the letters, so any nudge already applied is counted.
    const capCentre = r.top + half + M.asc - M.cap / 2;
    const pr = p.getBoundingClientRect();
    const off = +(capCentre - (pr.top + pr.bottom) / 2).toFixed(2);  // minus = rides high
    if (Math.abs(off) >= 0.6) out.push({
      txt: txt.slice(0, 28), sel: e.tagName.toLowerCase() +
        (e.id ? '#'+e.id : '') + (typeof e.className === 'string' && e.className ? '.'+e.className.trim().split(/\s+/).join('.') : ''),
      parent: p.tagName.toLowerCase() + (p.id ? '#'+p.id : '') +
        (typeof p.className === 'string' && p.className ? '.'+p.className.trim().split(/\s+/)[0] : ''),
      off
    });
  });
  return out;
};

(async () => {
  const b = await chromium.launch();
  const views = ['today','flatplan','corrections','checklist','schedule'];
  for (const [f,label] of [['index.html','MAIN'],['special-edition/index.html','SPECIAL EDITION']]) {
    const ctx = await b.newContext({viewport:{width:1300,height:1000}});
    const p = await ctx.newPage();
    await p.route('**://*.gstatic.com/**', r=>r.abort());
    await p.goto('file:///home/claude/repo/cof-magazine-desk/'+f);
    await p.waitForTimeout(2600);
    await p.evaluate(()=>{ const c=document.getElementById('syncChip');
      if(c){ c.className='chip live'; c.classList.remove('hide');
        document.getElementById('syncChipT').textContent='Live, shared'; } });
    const seen = new Map();
    for (const v of views) {
      await p.locator('#nv-'+v).click().catch(()=>{});
      await p.waitForTimeout(450);
      (await p.evaluate(PROBE)).forEach(r => seen.set(r.sel+'|'+r.txt, r));
    }
    console.log('\n=== '+label+' ===');
    const rows=[...seen.values()].sort((a,b)=>Math.abs(b.off)-Math.abs(a.off));
    if(!rows.length) console.log('  nothing off by 0.6px or more');
    rows.forEach(r=>console.log(`  ${String(r.off).padStart(6)}px  ${r.txt.padEnd(30)} ${r.sel}  in ${r.parent}`));
    await ctx.close();
  }
  await b.close();
})();
