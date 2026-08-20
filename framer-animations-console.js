/* =========================================================================
   EXTRATOR #2 — SÓ AS ANIMAÇÕES
   O primeiro script pegou tudo menos o payload de entrada (appear animations),
   que o Framer guarda em <script type="framer/appear-animations">.
   É ali que estão os springs, durations, delays e stagger reais.

   COMO USAR: mesma coisa — abra o site, Cmd+Option+J, cole, Enter.
   Baixa "framer-animations.json". Jogue na pasta gabe_oliveira/.
   ========================================================================= */

(async () => {
  const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
  const out = { meta: { url: location.href, at: new Date().toISOString() } };

  // ---- 1. O payload oficial de appear animations ----
  const appearEl = document.querySelector('[id*="appearAnimationsContent"], script[type="framer/appear-animations"]')
    || window.__framer__appearAnimationsContent;
  let appearRaw = null;
  try {
    if (window.__framer__appearAnimationsContent && window.__framer__appearAnimationsContent.text) {
      appearRaw = window.__framer__appearAnimationsContent.text;
    } else if (appearEl && appearEl.textContent) {
      appearRaw = appearEl.textContent;
    }
  } catch (e) {}
  out.appearAnimationsRaw = appearRaw;
  try { out.appearAnimations = JSON.parse(appearRaw); } catch (e) { out.appearParseError = String(e); }

  // ---- 2. Breakpoints ativos do Framer ----
  try { out.framerBreakpoints = JSON.parse(window.__framer__breakpoints.text); } catch (e) {}

  // ---- 3. Todo script com JSON de config do Framer ----
  out.framerScriptTags = [...document.querySelectorAll('script')]
    .filter((s) => (s.type || '').includes('framer') || /__framer__/.test(s.id || ''))
    .map((s) => ({ id: s.id, type: s.type, length: s.textContent.length, text: s.textContent.slice(0, 60000) }));

  // ---- 4. Marquee / ticker: mede a velocidade real ----
  const tickers = [];
  document.querySelectorAll('[data-framer-name*="ticker" i], [class*="ticker" i], [data-framer-name*="slideshow" i]').forEach((el) => {
    const inner = el.querySelector('*');
    const t0 = inner ? getComputedStyle(inner).transform : null;
    tickers.push({ name: el.getAttribute('data-framer-name'), el: el.className.toString().slice(0, 80), t0 });
  });
  await sleep(1000);
  document.querySelectorAll('[data-framer-name*="ticker" i], [class*="ticker" i], [data-framer-name*="slideshow" i]').forEach((el, i) => {
    const inner = el.querySelector('*');
    if (tickers[i]) tickers[i].t1_after1s = inner ? getComputedStyle(inner).transform : null;
  });
  out.tickers = tickers;

  // ---- 5. Estados de hover: mede antes/depois em cada link e botão ----
  const hovers = [];
  const targets = [...document.querySelectorAll('a, button, [data-framer-component-type="Link"]')]
    .filter((el) => !el.closest('#__framer-badge-container') && !/framer\.com/i.test(el.getAttribute('href') || ''))
    .slice(0, 25);
  for (const el of targets) {
    const before = getComputedStyle(el);
    const snap = (cs) => ({
      color: cs.color, bg: cs.backgroundColor, transform: cs.transform,
      opacity: cs.opacity, borderColor: cs.borderColor, textDecoration: cs.textDecorationLine,
      transition: cs.transition, filter: cs.filter, scale: cs.scale,
    });
    const b = snap(before);
    el.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true }));
    el.dispatchEvent(new MouseEvent('mouseover', { bubbles: true }));
    el.dispatchEvent(new MouseEvent('mouseenter', { bubbles: true }));
    await sleep(420);
    const a = snap(getComputedStyle(el));
    el.dispatchEvent(new MouseEvent('mouseout', { bubbles: true }));
    el.dispatchEvent(new MouseEvent('mouseleave', { bubbles: true }));
    await sleep(120);
    if (JSON.stringify(a) !== JSON.stringify(b)) {
      hovers.push({ text: (el.innerText || '').trim().slice(0, 50), name: el.getAttribute('data-framer-name'), before: b, hover: a });
    }
  }
  out.hoverStates = hovers;

  // ---- 6. Regras :hover encontradas no CSS ----
  const hoverRules = [];
  for (const sheet of document.styleSheets) {
    let rules; try { rules = sheet.cssRules; } catch (e) { continue; }
    if (!rules) continue;
    const walk = (rs) => { for (const r of rs) {
      if (r.selectorText && /:hover|:focus|:active/.test(r.selectorText) && !/framer\.com/.test(r.cssText)) hoverRules.push(r.cssText.slice(0, 400));
      if (r.cssRules) walk(r.cssRules);
    }};
    walk(rules);
  }
  out.hoverCssRules = hoverRules.slice(0, 200);

  const blob = new Blob([JSON.stringify(out, null, 2)], { type: 'application/json' });
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'framer-animations.json';
  a.click();

  console.log('%c✅ PRONTO', 'font-size:16px;font-weight:bold;color:#0a0');
  console.log('appearAnimations:', out.appearAnimations ? 'OK' : 'NÃO ENCONTRADO',
              '| hovers detectados:', out.hoverStates.length,
              '| scripts framer:', out.framerScriptTags.length,
              '| tickers:', out.tickers.length);
  return out;
})();
