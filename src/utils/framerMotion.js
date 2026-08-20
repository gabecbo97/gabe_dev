/* =============================================================================
   ANIMAÇÕES DE ENTRADA — tradução fiel do Framer para GSAP
   Fonte: window.__framer__appearAnimationsContent do site publicado.

   O ACHADO: não são springs. O Hanzo inteiro usa UMA receita só —
   tween de 1s com cubic-bezier(0.44, 0, 0.56, 1). Zero variação de easing
   ou duração nos 13 elementos animados. O que muda é só o transform inicial
   e o delay (três valores: 0, 0.6s, 1s).

   Isso simplifica muito a portabilidade: um CustomEase e um helper resolvem
   o site todo.
   ============================================================================= */

import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { CustomEase } from "gsap/CustomEase"

gsap.registerPlugin(ScrollTrigger, CustomEase)

/* O easing exato do Framer. cubic-bezier(0.44, 0, 0.56, 1) é um ease-in-out
   simétrico — mais suave na saída que o power2.inOut do GSAP, por isso vale
   registrar o bezier real em vez de aproximar. */
export const HANZO_EASE = CustomEase.create("hanzo", "M0,0 C0.44,0 0.56,1 1,1")

export const HANZO_DURATION = 1
export const HANZO_DELAYS = { none: 0, short: 0.6, long: 1 }

/* -----------------------------------------------------------------------------
   As 13 receitas medidas, agrupadas pelo transform inicial.
   opacity parte de 0.001 (não 0) — é o truque do Framer para o elemento
   continuar participando do layout e não causar reflow ao aparecer.
   -------------------------------------------------------------------------- */
export const PRESETS = {
  // fade puro, sem deslocamento
  fade:       { from: { opacity: 0.001 } },

  // sobe 48px (entra de baixo)
  riseUp:     { from: { opacity: 0.001, y: 48 } },

  // desce 48px (entra de cima)
  dropDown:   { from: { opacity: 0.001, y: -48 } },

  // entra de bem abaixo — usado no bloco grande do fim da página
  riseFar:    { from: { opacity: 0.001, y: 128 } },

  // slideshow: entra girado e PARA em -2deg (não volta a zero)
  slideshow:  { from: { opacity: 0.001, y: -43, x: -9, rotate: -13 },
                to:   { rotate: -2 } },

  // ticker: espelho do slideshow, para em +2deg
  ticker:     { from: { opacity: 0.001, y: -18, x: 12, rotate: 6 },
                to:   { rotate: 2 } },
}

/* -----------------------------------------------------------------------------
   Helper principal.

   appear(el, "riseUp", { delay: 0.6 })            → dispara no scroll
   appear(el, "fade", { delay: 1, onLoad: true })  → dispara no load (hero)
   -------------------------------------------------------------------------- */
export function appear(target, preset = "fade", options = {}) {
  const recipe = PRESETS[preset] || PRESETS.fade
  const { delay = 0, onLoad = false, start = "top 85%", stagger = 0 } = options

  if (!target) return null

  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  const to = {
    opacity: 1,
    y: 0,
    x: 0,
    rotate: 0,
    ...(recipe.to || {}),
  }

  if (reduce) {
    // Sem movimento: entrega o estado final direto.
    gsap.set(target, to)
    return null
  }

  gsap.set(target, recipe.from)

  return gsap.to(target, {
    ...to,
    duration: HANZO_DURATION,
    ease: HANZO_EASE,
    delay,
    stagger,
    force3D: true,
    ...(onLoad
      ? {}
      : {
          scrollTrigger: {
            trigger: target,
            start,
            once: true,
          },
        }),
  })
}

/* -----------------------------------------------------------------------------
   Timeline do hero — reproduz a sequência de load do Hanzo.

   No original o slideshow e o ticker entram em delay 0, e o conteúdo de texto
   entra depois (0.6s e 1s). Chame uma vez no componente do hero.
   -------------------------------------------------------------------------- */
export function heroTimeline({ slideshow, ticker, heading, body, cta }) {
  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (reduce) {
    ;[slideshow, ticker, heading, body, cta].forEach((el) => {
      if (el) gsap.set(el, { opacity: 1, x: 0, y: 0, rotate: 0 })
    })
    if (slideshow) gsap.set(slideshow, { rotate: -2 })
    if (ticker) gsap.set(ticker, { rotate: 2 })
    return null
  }

  const tl = gsap.timeline({ defaults: { duration: HANZO_DURATION, ease: HANZO_EASE, force3D: true } })

  if (slideshow) {
    gsap.set(slideshow, PRESETS.slideshow.from)
    tl.to(slideshow, { opacity: 1, x: 0, y: 0, rotate: -2 }, 0)
  }

  if (ticker) {
    gsap.set(ticker, PRESETS.ticker.from)
    tl.to(ticker, { opacity: 1, x: 0, y: 0, rotate: 2 }, 0)
  }

  // delay 0.6s no original
  if (heading) {
    gsap.set(heading, PRESETS.fade.from)
    tl.to(heading, { opacity: 1 }, HANZO_DELAYS.short)
  }

  // delay 1s no original
  if (body) {
    gsap.set(body, PRESETS.dropDown.from)
    tl.to(body, { opacity: 1, y: 0 }, HANZO_DELAYS.long)
  }

  if (cta) {
    gsap.set(cta, PRESETS.fade.from)
    tl.to(cta, { opacity: 1 }, HANZO_DELAYS.long)
  }

  return tl
}

/* -----------------------------------------------------------------------------
   Conveniência: anima uma lista com stagger.
   O Hanzo não usa stagger real (cada elemento tem seu delay fixo), mas para
   listas geradas em loop isso reproduz o mesmo efeito visual.
   -------------------------------------------------------------------------- */
export function appearList(targets, preset = "riseUp", options = {}) {
  return appear(targets, preset, { stagger: 0.08, ...options })
}

/* -----------------------------------------------------------------------------
   REVEAL POR CARACTERE — a entrada do hero.

   Medido no vídeo do site original: cada letra vai de cinza claro para a cor
   final, com stagger de ~0.045s. Não há translate; é cor + opacidade.
   -------------------------------------------------------------------------- */
export const CHAR_STAGGER = 0.045
export const CHAR_DURATION = 0.5

export function revealChars(chars, options = {}) {
  if (!chars || chars.length === 0) return null
  const {
    delay = 0,
    stagger = CHAR_STAGGER,
    from = "rgba(20, 17, 15, 0.12)",
    to = null, // null = herda a cor do CSS
    onLoad = true,
    start = "top 85%",
  } = options

  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  if (reduce) {
    gsap.set(chars, { opacity: 1, clearProps: "color" })
    return null
  }

  // GSAP não interpola para "inherit" — é preciso ler a cor final computada
  // ANTES de sobrescrever, e animar até esse valor concreto.
  const list = Array.isArray(chars) ? chars : Array.from(chars)
  const finalColor =
    to ||
    (typeof window !== "undefined" && list[0]
      ? window.getComputedStyle(list[0]).color
      : "#14110f")

  gsap.set(list, { opacity: 1, color: from })

  const tween = {
    color: finalColor,
    duration: CHAR_DURATION,
    ease: HANZO_EASE,
    stagger,
    delay,
    clearProps: "color",
  }

  if (!onLoad) {
    tween.scrollTrigger = { trigger: list[0], start, once: true }
  }

  return gsap.to(list, tween)
}

/* -----------------------------------------------------------------------------
   FLUTUAÇÃO SUTIL — os cards dentro do frame do Showcase.

   No original os cards derivam de leve conforme o scroll, em velocidades
   diferentes, dando profundidade sem chamar atenção. `depth` controla quanto
   cada camada anda: valores pequenos (0.04–0.12) são o ponto certo.
   -------------------------------------------------------------------------- */
export function floatOnScroll(target, { depth = 0.08, trigger, scrub = 1.4 } = {}) {
  if (!target) return null

  const reduce =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  if (reduce) return null

  return gsap.to(target, {
    yPercent: -depth * 100,
    ease: "none",
    force3D: true,
    scrollTrigger: {
      trigger: trigger || target,
      start: "top bottom",
      end: "bottom top",
      scrub,
    },
  })
}
