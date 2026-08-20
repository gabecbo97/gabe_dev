/* =========================================================================
   EXTRATOR DE REFERÊNCIAS DO FRAMER
   -------------------------------------------------------------------------
   COMO USAR:
   1. Abra https://dazzled-reassurance-302860.framer.app/ no Chrome
   2. Cmd+Option+J  (abre o Console do DevTools)
   3. Cole TODO este arquivo e aperte Enter
   4. Aguarde ~20s (ele rola a página inteira para disparar as animações)
   5. Um arquivo "framer-extract.json" será baixado automaticamente
   6. Coloque esse arquivo dentro da pasta gabe_oliveira/ e me avise
   ========================================================================= */

(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  // Seletores do badge de propaganda do Framer — ignorados em toda a extração
  const BADGE_RE = /made in framer|remix for free|framer\.com|__framer-badge|framer-badge/i;
  const isBadge = (el) => {
    if (!el || !el.closest) return false;
    if (el.closest('#__framer-badge-container, [class*="framer-badge"], a[href*="framer.com/?via"], a[href*="framer.com/join"]')) return true;
    const t = (el.innerText || '').trim().toLowerCase();
    if (t && t.length < 60 && BADGE_RE.test(t)) return true;
    const href = el.getAttribute && el.getAttribute('href');
    if (href && /framer\.com/i.test(href)) return true;
    return false;
  };

  // ---- rola a página inteira para forçar lazy-load e scroll animations ----
  console.log('[1/9] Rolando a página para disparar animações...');
  const H = document.body.scrollHeight;
  for (let y = 0; y < H; y += window.innerHeight * 0.7) {
    window.scrollTo(0, y);
    await sleep(280);
  }
  window.scrollTo(0, H);
  await sleep(1200);
  window.scrollTo(0, 0);
  await sleep(900);

  const out = {
    meta: {
      url: location.href,
      title: document.title,
      extractedAt: new Date().toISOString(),
      viewport: { w: innerWidth, h: innerHeight, dpr: devicePixelRatio },
      documentHeight: H,
    },
  };

  const eachSheet = (fn) => {
    for (const sheet of document.styleSheets) {
      let rules;
      try { rules = sheet.cssRules; } catch (e) { continue; }
      if (rules) fn(rules, sheet);
    }
  };
  const walk = (rules, fn) => {
    for (const r of rules) {
      fn(r);
      if (r.cssRules) walk(r.cssRules, fn);
    }
  };

  // ---- 1. CSS bruto completo ----
  console.log('[2/9] Coletando CSS bruto...');
  const cssChunks = [];
  eachSheet((rules, sheet) => {
    cssChunks.push(`/* ===== ${sheet.href || 'inline <style>'} ===== */`);
    for (const r of rules) cssChunks.push(r.cssText);
  });
  out.rawCss = cssChunks.join('\n');

  // ---- 2. Variáveis CSS (design tokens) ----
  console.log('[3/9] Extraindo variáveis CSS...');
  const vars = {};
  eachSheet((rules) => walk(rules, (r) => {
    if (!r.style) return;
    for (const prop of r.style) {
      if (prop.startsWith('--')) {
        vars[prop] = vars[prop] || {};
        vars[prop][r.selectorText || '@'] = r.style.getPropertyValue(prop).trim();
      }
    }
  }));
  out.cssVariables = vars;

  // ---- 3. Breakpoints reais ----
  console.log('[4/9] Extraindo breakpoints...');
  const mq = new Set();
  eachSheet((rules) => walk(rules, (r) => {
    if (r.conditionText) mq.add(r.conditionText);
  }));
  out.breakpoints = [...mq];

  // ---- 4. Fontes ----
  console.log('[5/9] Extraindo fontes...');
  const faces = [];
  eachSheet((rules) => walk(rules, (r) => {
    if (r.constructor.name === 'CSSFontFaceRule') {
      faces.push({
        family: r.style.getPropertyValue('font-family'),
        weight: r.style.getPropertyValue('font-weight'),
        style: r.style.getPropertyValue('font-style'),
        display: r.style.getPropertyValue('font-display'),
        src: r.style.getPropertyValue('src'),
        unicodeRange: r.style.getPropertyValue('unicode-range'),
      });
    }
  }));
  out.fontFaces = faces;

  // ---- 5. Censo de cores / tipografia / espaçamento ----
  console.log('[6/9] Censo de cores, tipografia e espaçamento...');
  const colors = {}, bgs = {}, borders = {}, type = {}, radii = {}, shadows = {}, gaps = {}, pads = {};
  const bump = (o, k) => {
    if (!k) return;
    if (k === 'none' || k === 'rgba(0, 0, 0, 0)' || k === '0px' || k === 'normal' || k === 'auto') return;
    o[k] = (o[k] || 0) + 1;
  };
  document.querySelectorAll('*').forEach((el) => {
    if (isBadge(el)) return;
    const r = el.getBoundingClientRect();
    if (!r.width && !r.height) return;
    const cs = getComputedStyle(el);
    const hasText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (hasText) {
      bump(colors, cs.color);
      bump(type, JSON.stringify({
        family: cs.fontFamily.split(',')[0].replace(/["']/g, ''),
        size: cs.fontSize,
        weight: cs.fontWeight,
        lineHeight: cs.lineHeight,
        letterSpacing: cs.letterSpacing,
        transform: cs.textTransform,
      }));
    }
    bump(bgs, cs.backgroundColor);
    if (cs.backgroundImage !== 'none' && cs.backgroundImage.includes('gradient')) bump(bgs, cs.backgroundImage);
    bump(borders, `${cs.borderWidth} ${cs.borderStyle} ${cs.borderColor}`);
    bump(radii, cs.borderRadius);
    bump(shadows, cs.boxShadow);
    if (/flex|grid/.test(cs.display)) bump(gaps, `${cs.display} | gap:${cs.gap} | justify:${cs.justifyContent} | align:${cs.alignItems}`);
    bump(pads, cs.padding);
  });
  const sorted = (o, n = 60) => Object.entries(o).sort((a, b) => b[1] - a[1]).slice(0, n).map(([v, c]) => ({ value: v, count: c }));
  out.census = {
    textColors: sorted(colors),
    backgrounds: sorted(bgs),
    borders: sorted(borders),
    typeStyles: sorted(type, 80).map((x) => ({ ...x, value: JSON.parse(x.value) })),
    radii: sorted(radii),
    shadows: sorted(shadows),
    flexGrid: sorted(gaps),
    paddings: sorted(pads),
  };

  // ---- 6. Estrutura seção por seção ----
  console.log('[7/9] Mapeando seções...');
  const secs = [];
  const seen = new Set();
  document.querySelectorAll('[data-framer-name], section, main > div, body > div > div').forEach((el) => {
    if (isBadge(el)) return;
    const r = el.getBoundingClientRect();
    const top = Math.round(r.top + scrollY);
    if (r.height < 60 || r.width < 100) return;
    const key = `${el.getAttribute('data-framer-name')}|${top}|${Math.round(r.height)}`;
    if (seen.has(key)) return;
    seen.add(key);
    const cs = getComputedStyle(el);
    secs.push({
      framerName: el.getAttribute('data-framer-name'),
      tag: el.tagName.toLowerCase(),
      id: el.id || null,
      classes: (el.className && el.className.baseVal !== undefined ? el.className.baseVal : el.className || '').toString().slice(0, 200),
      top, width: Math.round(r.width), height: Math.round(r.height),
      display: cs.display, flexDirection: cs.flexDirection, gap: cs.gap,
      padding: cs.padding, margin: cs.margin,
      background: cs.backgroundColor, backgroundImage: cs.backgroundImage.slice(0, 200),
      maxWidth: cs.maxWidth, position: cs.position, overflow: cs.overflow,
      textPreview: (el.innerText || '').trim().slice(0, 200).replace(/\s*\n+\s*/g, ' / '),
    });
  });
  out.sections = secs.sort((a, b) => a.top - b.top);

  // ---- 7. Animações e transições ----
  console.log('[8/9] Extraindo animações...');
  const trans = {}, anims = {}, transf = {}, wc = {}, filters = {};
  document.querySelectorAll('*').forEach((el) => {
    if (isBadge(el)) return;
    const cs = getComputedStyle(el);
    if (cs.transition && cs.transition !== 'all 0s ease 0s') bump(trans, cs.transition);
    bump(anims, cs.animation);
    if (cs.transform !== 'none' && cs.transform !== 'matrix(1, 0, 0, 1, 0, 0)') bump(transf, cs.transform);
    bump(wc, cs.willChange);
    bump(filters, cs.filter);
  });
  const kf = [];
  eachSheet((rules) => walk(rules, (r) => {
    if (r.constructor.name === 'CSSKeyframesRule') kf.push(r.cssText);
  }));
  out.animations = {
    transitions: sorted(trans, 40),
    cssAnimations: sorted(anims, 40),
    transforms: sorted(transf, 40),
    willChange: sorted(wc, 20),
    filters: sorted(filters, 20),
    keyframes: kf,
  };

  // Elementos com atributos do Framer Motion
  const motion = [];
  document.querySelectorAll('[data-framer-appear-id], [data-framer-component-type], [data-framer-cursor]').forEach((el) => {
    if (isBadge(el)) return;
    const cs = getComputedStyle(el);
    motion.push({
      appearId: el.getAttribute('data-framer-appear-id'),
      componentType: el.getAttribute('data-framer-component-type'),
      name: el.getAttribute('data-framer-name'),
      transition: cs.transition,
      transform: cs.transform,
      opacity: cs.opacity,
    });
  });
  out.framerMotion = motion.slice(0, 300);

  // Scripts inline do Framer que carregam config de animação
  const appearAnim = [];
  document.querySelectorAll('script').forEach((s) => {
    const t = s.textContent || '';
    if (/appearAnimation|framerAppear|transition:|__framer/i.test(t)) appearAnim.push(t.slice(0, 4000));
  });
  out.framerInlineScripts = appearAnim.slice(0, 20);

  // ---- 8. Texto e imagens ----
  console.log('[9/9] Coletando copy e imagens...');
  const badgeEls = document.querySelectorAll('#__framer-badge-container, [class*="framer-badge"], a[href*="framer.com"]');
  badgeEls.forEach((e) => e.setAttribute('data-skip-copy', '1'));
  out.copy = document.body.innerText;
  out.images = [...document.querySelectorAll('img')].filter((i) => !isBadge(i)).map((i) => ({
    src: i.currentSrc || i.src,
    srcset: (i.srcset || '').slice(0, 400),
    alt: i.alt,
    w: i.naturalWidth, h: i.naturalHeight,
    displayW: Math.round(i.getBoundingClientRect().width),
    objectFit: getComputedStyle(i).objectFit,
    radius: getComputedStyle(i).borderRadius,
  }));
  out.badgeElementsFound = badgeEls.length;

  // ---- download ----
  const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'framer-extract.json';
  a.click();

  console.log('%c✅ PRONTO', 'font-size:16px;font-weight:bold;color:#0a0');
  console.log('Seções:', out.sections.length, '| Breakpoints:', out.breakpoints.length,
              '| Fontes:', out.fontFaces.length, '| Vars CSS:', Object.keys(out.cssVariables).length,
              '| Badge ignorado:', out.badgeElementsFound, 'elementos');
  console.log('Arquivo baixado: framer-extract.json');
  return out;
})();
