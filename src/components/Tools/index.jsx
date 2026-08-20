import * as React from "react"
import { useRef, useState } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import * as styles from "./Tools.module.scss"
import { HANZO_EASE } from "../../utils/framerMotion"

/* Mesma estrutura do bloco de pricing do original — painel grande à esquerda,
   lista à direita — mas listando ferramentas em vez de preço.
   O toggle troca entre as duas frentes de trabalho. */
const groups = {
  criacao: {
    label: "Criação",
    headline: "Vídeo e Design",
    lead: "O que uso no dia a dia para produzir, editar e finalizar.",
    items: [
      "Adobe Premiere Pro",
      "After Effects",
      "DaVinci Resolve",
      "Photoshop",
      "Illustrator",
      "Figma",
    ],
  },
  dev: {
    label: "Desenvolvimento",
    headline: "Web e Código",
    lead: "A base técnica dos sites e sistemas que entrego.",
    items: [
      "React",
      "Gatsby",
      "JavaScript",
      "SCSS / CSS Modules",
      "GSAP",
      "Git e GitHub",
    ],
  },
}

export default function Tools() {
  const [active, setActive] = useState("criacao")
  const rootRef = useRef(null)
  const panelRef = useRef(null)
  const listRef = useRef(null)

  const group = groups[active]

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (!panelRef.current) return

      if (reduce) {
        gsap.set([panelRef.current, listRef.current], { opacity: 1, y: 0 })
        return
      }

      gsap.set([panelRef.current, listRef.current], { opacity: 0.001, y: 48 })
      gsap.to([panelRef.current, listRef.current], {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: HANZO_EASE,
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 78%", once: true },
      })
    },
    { scope: rootRef }
  )

  // Troca de grupo: refaz só a lista, sem reanimar o painel inteiro
  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      if (reduce || !listRef.current) return
      const rows = listRef.current.querySelectorAll(`.${styles.item}`)
      if (!rows.length) return
      gsap.fromTo(
        rows,
        { opacity: 0.001, y: 12 },
        { opacity: 1, y: 0, duration: 0.5, ease: HANZO_EASE, stagger: 0.04, overwrite: true }
      )
    },
    { scope: rootRef, dependencies: [active] }
  )

  return (
    <section className={styles.tools} ref={rootRef} aria-labelledby="tools-title">
      <div className={styles.inner}>
        <span className={styles.label}>Ferramentas</span>
        <h2 className={styles.title} id="tools-title">
          O que uso para trabalhar
        </h2>

        <div className={styles.panel} ref={panelRef}>
          <div className={styles.panelLeft}>
            <div className={styles.toggle} role="tablist" aria-label="Áreas">
              {Object.entries(groups).map(([key, g]) => (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={active === key}
                  className={`${styles.toggleButton} ${
                    active === key ? styles.toggleButtonActive : ""
                  }`}
                  onClick={() => setActive(key)}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <h3 className={styles.headline}>{group.headline}</h3>
            <p className={styles.lead}>{group.lead}</p>

            <a className={styles.cta} href="#contato">
              <span>Falar sobre um projeto</span>
              <span className={styles.ctaArrow} aria-hidden="true">
                →
              </span>
            </a>
          </div>

          <div className={styles.panelRight} ref={listRef}>
            <span className={styles.listTitle}>Stack</span>
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li className={styles.item} key={item}>
                  <span className={styles.check} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
