/* =============================================================================
   SCROLL MAIS LENTO

   No vídeo o scroll do original tem inércia — a página continua deslizando
   depois que a roda para, e chega ao repouso com suavidade. Isso não é o
   scroll nativo; é interpolação (lerp) entre a posição real e a desejada.

   Implementado sem dependência externa: um único rAF interpolando
   window.scrollY. Se `prefers-reduced-motion` estiver ligado, não faz nada
   e o scroll nativo assume.

   ATENÇÃO: só ative isto OU o ScrollSmoother do GSAP, nunca os dois.
   ============================================================================= */

const DEFAULTS = {
  // quanto menor, mais lento/pesado. 0.085 é o ponto que bate com o vídeo.
  lerp: 0.085,
  // multiplicador do delta da roda. <1 deixa cada "tique" andar menos.
  wheelMultiplier: 0.85,
  // abaixo disso, encosta no alvo e para (evita rAF eterno)
  epsilon: 0.35,
}

export function initSmoothScroll(options = {}) {
  if (typeof window === "undefined") return () => {}

  const cfg = { ...DEFAULTS, ...options }

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return () => {}
  }

  // Em touch o scroll nativo já tem inércia própria e boa — interferir piora.
  const isTouch = window.matchMedia("(pointer: coarse)").matches
  if (isTouch) return () => {}

  let target = window.scrollY
  let current = window.scrollY
  let rafId = null
  let running = false

  const maxScroll = () =>
    Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

  const clamp = (v) => Math.max(0, Math.min(v, maxScroll()))

  const tick = () => {
    const diff = target - current
    if (Math.abs(diff) < cfg.epsilon) {
      current = target
      window.scrollTo(0, current)
      running = false
      rafId = null
      return
    }
    current += diff * cfg.lerp
    window.scrollTo(0, current)
    rafId = requestAnimationFrame(tick)
  }

  const start = () => {
    if (!running) {
      running = true
      rafId = requestAnimationFrame(tick)
    }
  }

  const onWheel = (e) => {
    // deixa passar zoom (ctrl+scroll) e scroll dentro de áreas roláveis
    if (e.ctrlKey) return
    let el = e.target
    while (el && el !== document.body) {
      if (el.scrollHeight > el.clientHeight + 2) {
        const style = getComputedStyle(el)
        if (/auto|scroll/.test(style.overflowY)) return
      }
      el = el.parentElement
    }

    e.preventDefault()
    target = clamp(target + e.deltaY * cfg.wheelMultiplier)
    start()
  }

  // teclado, âncoras e barra de rolagem: ressincroniza sem brigar
  const onScroll = () => {
    if (!running) {
      target = window.scrollY
      current = window.scrollY
    }
  }

  const onKey = (e) => {
    if (["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(e.key)) {
      target = window.scrollY
      current = window.scrollY
    }
  }

  const onResize = () => {
    target = clamp(target)
  }

  window.addEventListener("wheel", onWheel, { passive: false })
  window.addEventListener("scroll", onScroll, { passive: true })
  window.addEventListener("keydown", onKey)
  window.addEventListener("resize", onResize)

  return () => {
    if (rafId) cancelAnimationFrame(rafId)
    window.removeEventListener("wheel", onWheel)
    window.removeEventListener("scroll", onScroll)
    window.removeEventListener("keydown", onKey)
    window.removeEventListener("resize", onResize)
  }
}

export default initSmoothScroll
