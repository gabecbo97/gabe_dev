import * as React from "react"
import { useRef } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import * as styles from "./Testimonials.module.scss"
import { HANZO_EASE } from "../../utils/framerMotion"

const quotes = [
  {
    text: "O Gabriel entendeu a ideia antes de eu conseguir explicar direito. Entregou um vídeo que ficou melhor do que eu tinha imaginado.",
    name: "Graci Rebouças",
    role: "Criadora de conteúdo",
  },
  {
    text: "Trabalho rápido e sem drama. Passei o briefing, recebi no prazo e as revisões foram tranquilas. Já é o terceiro projeto juntos.",
    name: "Lucas De Lucca",
    role: "Atleta e criador",
  },
]

export default function Testimonials() {
  const rootRef = useRef(null)
  const itemRefs = useRef([])
  const setItemRef = (el) => {
    if (el && !itemRefs.current.includes(el)) itemRefs.current.push(el)
  }

  useGSAP(
    () => {
      const items = itemRefs.current
      if (!items.length) return
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (reduce) {
        gsap.set(items, { opacity: 1, y: 0 })
        return
      }

      gsap.set(items, { opacity: 0.001, y: 48 })
      gsap.to(items, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: HANZO_EASE,
        stagger: 0.14,
        scrollTrigger: { trigger: rootRef.current, start: "top 80%", once: true },
      })
    },
    { scope: rootRef }
  )

  return (
    <section className={styles.testimonials} ref={rootRef} aria-label="Depoimentos">
      <div className={styles.inner}>
        {quotes.map((q, i) => (
          <figure
            className={`${styles.item} ${i % 2 === 1 ? styles.itemOffset : ""}`}
            key={q.name}
            ref={setItemRef}
          >
            <span className={styles.mark} aria-hidden="true">
              &rdquo;
            </span>

            <blockquote className={styles.quote}>{q.text}</blockquote>

            <figcaption className={styles.author}>
              <span className={styles.avatar} aria-hidden="true">
                {q.name.charAt(0)}
              </span>
              <span className={styles.authorText}>
                <span className={styles.authorName}>{q.name}</span>
                <span className={styles.authorRole}>{q.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
