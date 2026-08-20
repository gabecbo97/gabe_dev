import * as React from "react"
import { useRef } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import * as styles from "./Projects.module.scss"
import { HANZO_EASE } from "../../utils/framerMotion"

import img1 from "../../assets/customers/abdala.jpg"
import img2 from "../../assets/customers/graci.jpg"
import img3 from "../../assets/customers/triple.jpg"
import img4 from "../../assets/customers/aiqon-cast.png"

/* As tags têm três tipos, como você pediu: Web, Video e Code.
   Trocar imagem, título e tags aqui é tudo que precisa para atualizar. */
const projects = [
  {
    title: "Contrassenso Comum",
    summary: "Identidade e edição para o canal — vinhetas, cortes e capas.",
    image: img1,
    tags: ["Video", "Design"],
  },
  {
    title: "Graci Rebouças",
    summary: "Direção e edição de conteúdo para redes sociais.",
    image: img2,
    tags: ["Video"],
  },
  {
    title: "Triple Ivy",
    summary: "Site institucional e sistema de marca.",
    image: img3,
    tags: ["Web", "Code"],
  },
  {
    title: "Aiqon Cast",
    summary: "Abertura, identidade visual e cortes do podcast.",
    image: img4,
    tags: ["Video", "Design"],
  },
]

export default function Projects() {
  const rootRef = useRef(null)
  const cardRefs = useRef([])
  const setCardRef = (el) => {
    if (el && !cardRefs.current.includes(el)) cardRefs.current.push(el)
  }

  useGSAP(
    () => {
      const cards = cardRefs.current
      if (!cards.length) return
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (reduce) {
        gsap.set(cards, { opacity: 1, y: 0 })
        return
      }

      cards.forEach((card, i) => {
        gsap.set(card, { opacity: 0.001, y: 56 })
        gsap.to(card, {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: HANZO_EASE,
          delay: (i % 2) * 0.1,
          scrollTrigger: { trigger: card, start: "top 88%", once: true },
        })
      })
    },
    { scope: rootRef }
  )

  return (
    <section className={styles.projects} ref={rootRef} aria-labelledby="projects-title">
      <div className={styles.inner}>
        <span className={styles.label}>Projetos</span>
        <h2 className={styles.title} id="projects-title">
          Trabalhos recentes
        </h2>

        <div className={styles.grid}>
          {projects.map((p) => (
            <article className={styles.card} key={p.title} ref={setCardRef}>
              <a className={styles.media} href="/" aria-label={p.title}>
                <img src={p.image} alt="" loading="lazy" />
              </a>

              <div className={styles.meta}>
                <div className={styles.metaText}>
                  <h3 className={styles.cardTitle}>{p.title}</h3>
                  <p className={styles.cardSummary}>{p.summary}</p>
                </div>

                <ul className={styles.tags}>
                  {p.tags.map((t) => (
                    <li className={styles.tag} key={t} data-kind={t.toLowerCase()}>
                      {t}
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
