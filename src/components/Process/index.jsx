import * as React from "react"
import { useRef } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import * as styles from "./Process.module.scss"
import { HANZO_EASE, appear } from "../../utils/framerMotion"

const steps = [
  {
    n: "1",
    title: "Conversamos",
    text: "Você me conta o que precisa. Entendo o objetivo, o prazo e o orçamento antes de qualquer proposta.",
  },
  {
    n: "2",
    title: "Eu proponho",
    text: "Volto com escopo, referências e um caminho claro. Sem surpresa depois — o que combinamos é o que entrego.",
  },
  {
    n: "3",
    title: "Entrego",
    text: "Produção com revisões inclusas. Você acompanha o processo e recebe os arquivos prontos para uso.",
  },
]

export default function Process() {
  const rootRef = useRef(null)
  const cardRefs = useRef([])
  const setCardRef = (el) => {
    if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el)
  }

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const cards = cardRefs.current
      if (!cards.length) return

      // Cada card tem sua inclinação de repouso, como no original —
      // eles não ficam alinhados, ficam "jogados" na mesa.
      const rest = [-3.5, 1.5, -2]

      if (reduce) {
        cards.forEach((c, i) => gsap.set(c, { opacity: 1, y: 0, rotate: rest[i] || 0 }))
        return
      }

      cards.forEach((card, i) => {
        gsap.set(card, { opacity: 0.001, y: 56, rotate: (rest[i] || 0) - 6 })
        gsap.to(card, {
          opacity: 1,
          y: 0,
          rotate: rest[i] || 0,
          duration: 1,
          ease: HANZO_EASE,
          delay: i * 0.12,
          scrollTrigger: { trigger: rootRef.current, start: "top 78%", once: true },
        })
      })
    },
    { scope: rootRef }
  )

  return (
    <section className={styles.process} ref={rootRef} aria-labelledby="process-title">
      <div className={styles.inner}>
        <span className={styles.label}>Como funciona</span>
        <h2 className={styles.title} id="process-title">
          Do primeiro contato à entrega
        </h2>

        <ol className={styles.cards}>
          {steps.map((step, i) => (
            <li className={styles.card} key={step.n} ref={setCardRef}>
              <span className={styles.number} aria-hidden="true">
                {step.n}
              </span>
              <div className={styles.cardBody}>
                <h3 className={styles.cardTitle}>{step.title}</h3>
                <p className={styles.cardText}>{step.text}</p>
              </div>

              {i < steps.length - 1 && (
                <svg
                  className={styles.connector}
                  viewBox="0 0 120 40"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 30 C 30 4, 62 4, 90 22 C 100 28, 108 22, 114 12"
                    stroke="var(--accent)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeDasharray="3 5"
                  />
                  <circle cx="114" cy="12" r="2.5" fill="var(--accent)" />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
