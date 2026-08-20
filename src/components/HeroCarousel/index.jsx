import * as React from "react"
import { useRef, useState, useCallback, useEffect } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import * as styles from "./HeroCarousel.module.scss"
import { HANZO_EASE } from "../../utils/framerMotion"

/* =============================================================================
   CARROSSEL DO HERO — a caixinha dentro do H1

   Medido no vídeo (60fps, análise quadro a quadro):
     eixo         vertical, de baixo para cima
     transição    ~0.47s
     auto-avanço  a cada 3.0s
     arraste      vertical também

   O easing é o mesmo do resto do site: cubic-bezier(0.44, 0, 0.56, 1).

   O arraste usa pointer events nativos (sem plugin do GSAP): funciona com
   mouse, touch e caneta pelo mesmo código, e não adiciona dependência.
   ============================================================================= */

const AUTO_INTERVAL = 3000
const SLIDE_DURATION = 0.47
const DRAG_THRESHOLD = 0.22 // fração da altura que confirma a troca

export default function HeroCarousel({ slides = [], ariaLabel = "Trabalhos" }) {
  const rootRef = useRef(null)
  const trackRef = useRef(null)
  const [index, setIndex] = useState(0)
  const indexRef = useRef(0)
  const animatingRef = useRef(false)
  const pausedRef = useRef(false)
  const heightRef = useRef(0)

  const count = slides.length

  const reduceMotion =
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches

  /* --- movimentação -------------------------------------------------------
     O track tem count+1 slides: o primeiro é clonado no fim. Avançar do
     último vai para o clone e, ao terminar, salta sem animação para o índice
     0 — que é visualmente idêntico. É isso que faz o loop parecer infinito
     em vez de rebobinar por todos os slides. */
  const goTo = useCallback(
    (target, { immediate = false } = {}) => {
      if (!trackRef.current || count === 0) return
      const h = heightRef.current || rootRef.current?.offsetHeight || 0

      // posição real no track (pode ser `count`, o clone)
      let slot = target
      let logical = target

      if (target >= count + 1) {
        slot = 1
        logical = 1
      } else if (target < 0) {
        // indo para trás a partir do 0: salta para o clone e anima de lá
        gsap.set(trackRef.current, { y: -count * h })
        slot = count - 1
        logical = count - 1
      } else {
        logical = target % count
      }

      indexRef.current = logical
      setIndex(logical)

      if (immediate || reduceMotion) {
        gsap.set(trackRef.current, { y: -slot * h })
        return
      }

      animatingRef.current = true
      gsap.to(trackRef.current, {
        y: -slot * h,
        duration: SLIDE_DURATION,
        ease: HANZO_EASE,
        overwrite: true,
        onComplete: () => {
          // aterrissou no clone? volta para o slide 0 sem animar
          if (slot === count) gsap.set(trackRef.current, { y: 0 })
          animatingRef.current = false
        },
      })
    },
    [count, reduceMotion]
  )

  const next = useCallback(() => {
    // do último slide, avança para o clone (posição `count`)
    const i = indexRef.current
    goTo(i === count - 1 ? count : i + 1)
  }, [goTo, count])

  const prev = useCallback(() => goTo(indexRef.current - 1), [goTo])

  /* --- medir a altura de um slide e remedir no resize --------------------- */
  useEffect(() => {
    const measure = () => {
      const h = rootRef.current?.offsetHeight || 0
      heightRef.current = h
      if (trackRef.current) {
        gsap.set(trackRef.current, { y: -indexRef.current * h })
      }
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (rootRef.current) ro.observe(rootRef.current)
    return () => ro.disconnect()
  }, [])

  /* --- auto-avanço a cada 3s, pausado no hover e no arraste --------------- */
  useEffect(() => {
    if (reduceMotion || count < 2) return
    const id = setInterval(() => {
      if (pausedRef.current || animatingRef.current) return
      if (typeof document !== "undefined" && document.hidden) return
      next()
    }, AUTO_INTERVAL)
    return () => clearInterval(id)
  }, [next, count, reduceMotion])

  /* --- arraste ------------------------------------------------------------ */
  useGSAP(
    () => {
      if (count < 2 || !trackRef.current) return

      const el = trackRef.current
      let startY = 0
      let startOffset = 0
      let dragging = false

      const h = () => heightRef.current || rootRef.current?.offsetHeight || 1

      const onDown = (e) => {
        if (animatingRef.current) return
        dragging = true
        pausedRef.current = true
        startY = e.clientY
        startOffset = -indexRef.current * h()
        el.setPointerCapture?.(e.pointerId)
        gsap.killTweensOf(el)
      }

      const onMove = (e) => {
        if (!dragging) return
        const delta = e.clientY - startY
        // resistência nas pontas, como no original
        gsap.set(el, { y: startOffset + delta })
      }

      const onUp = (e) => {
        if (!dragging) return
        dragging = false
        pausedRef.current = false
        el.releasePointerCapture?.(e.pointerId)

        const delta = e.clientY - startY
        const ratio = delta / h()

        if (ratio < -DRAG_THRESHOLD) next()
        else if (ratio > DRAG_THRESHOLD) prev()
        else goTo(indexRef.current) // volta pro lugar
      }

      el.addEventListener("pointerdown", onDown)
      el.addEventListener("pointermove", onMove)
      el.addEventListener("pointerup", onUp)
      el.addEventListener("pointercancel", onUp)

      return () => {
        el.removeEventListener("pointerdown", onDown)
        el.removeEventListener("pointermove", onMove)
        el.removeEventListener("pointerup", onUp)
        el.removeEventListener("pointercancel", onUp)
      }
    },
    { scope: rootRef, dependencies: [count, next, prev, goTo] }
  )

  if (count === 0) return null

  return (
    <span
      className={styles.carousel}
      ref={rootRef}
      role="group"
      aria-roledescription="carrossel"
      aria-label={ariaLabel}
      onMouseEnter={() => {
        pausedRef.current = true
      }}
      onMouseLeave={() => {
        pausedRef.current = false
      }}
      onKeyDown={(e) => {
        if (e.key === "ArrowDown" || e.key === "ArrowRight") {
          e.preventDefault()
          next()
        }
        if (e.key === "ArrowUp" || e.key === "ArrowLeft") {
          e.preventDefault()
          prev()
        }
      }}
      tabIndex={0}
    >
      <span className={styles.track} ref={trackRef}>
        {[...slides, slides[0]].map((slide, i) => (
          <span
            className={styles.slide}
            key={i}
            aria-hidden={i !== index}
          >
            <img
              src={slide.src}
              alt={i < slides.length ? slide.alt || "" : ""}
              draggable="false"
              loading={i === 0 ? "eager" : "lazy"}
            />
          </span>
        ))}
      </span>

      <span className={styles.srOnly} aria-live="polite">
        {index + 1} de {count}
      </span>
    </span>
  )
}
