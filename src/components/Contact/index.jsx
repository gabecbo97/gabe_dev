import * as React from "react"
import { useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import * as styles from "./Contact.module.scss"
import { HANZO_EASE } from "../../utils/framerMotion"

gsap.registerPlugin(useGSAP, ScrollTrigger)

/* Troque pelos seus. O número do WhatsApp vai no formato internacional,
   só dígitos: 55 + DDD + número. */
const WHATSAPP = "5511999999999"
const WHATSAPP_MSG = "Oi Gabriel! Vi seu site e queria falar sobre um projeto."
const LINKEDIN = "https://www.linkedin.com/in/seu-usuario/"

export default function ContactCTA() {
  const rootRef = useRef(null)
  const contentRef = useRef(null)
  const preheadRef = useRef(null)
  const titleRef = useRef(null)
  const bodyRef = useRef(null)
  const actionsRef = useRef(null)

  useGSAP(
    () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches
      const parts = [
        preheadRef.current,
        titleRef.current,
        bodyRef.current,
        actionsRef.current,
      ].filter(Boolean)

      if (reduce) {
        gsap.set([contentRef.current, ...parts], { opacity: 1, y: 0 })
        return
      }

      gsap.set(parts, { opacity: 0.001, y: 32 })
      gsap.to(parts, {
        opacity: 1,
        y: 0,
        duration: 1,
        ease: HANZO_EASE,
        stagger: 0.1,
        scrollTrigger: { trigger: rootRef.current, start: "top 70%", once: true },
      })
    },
    { scope: rootRef }
  )

  const waHref = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(WHATSAPP_MSG)}`

  return (
    <section
      className={styles.contactCtaSection}
      ref={rootRef}
      id="contato"
      aria-labelledby="contact-title"
    >
      <div className={styles.contactPanel}>
        <div className={styles.contactBg} aria-hidden="true" />

        <div className={styles.contactCenter} ref={contentRef}>
          <div className={styles.contactPrehead} ref={preheadRef}>
            <span className={styles.contactPreheadLine} />
            <span className={styles.contactPreheadText}>Disponível para projetos</span>
            <span className={styles.contactPreheadLine} />
          </div>

          <h2 className={styles.contactTitle} id="contact-title" ref={titleRef}>
            Vamos <span className={styles.contactTitleSoft}>conversar</span>
          </h2>

          <p className={styles.contactDescription} ref={bodyRef}>
            Me chama para falar sobre seu projeto — ou só para trocar ideia.
            Respondo rápido nos dois canais.
          </p>

          <div className={styles.contactActions} ref={actionsRef}>
            <a
              className={`${styles.contactButton} ${styles.contactButtonPrimary}`}
              href={waHref}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.contactButtonIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48s1.06 2.88 1.21 3.08c.15.2 2.1 3.2 5.08 4.49.71.31 1.26.49 1.69.62.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.42-.07-.13-.27-.2-.57-.35z" />
                  <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.32 4.96L2 22l5.25-1.38a9.9 9.9 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.86 9.86 0 0 0 12.04 2zm0 18.14h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.2 8.2 0 0 1-1.26-4.37c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 5.83 2.42 8.19 8.19 0 0 1 2.41 5.83c0 4.54-3.7 8.22-8.24 8.22z" />
                </svg>
              </span>
              <span>WhatsApp</span>
            </a>

            <a
              className={`${styles.contactButton} ${styles.contactButtonSecondary}`}
              href={LINKEDIN}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className={styles.contactButtonIcon} aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="currentColor" width="18" height="18">
                  <path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.64h.06c.53-.95 1.83-1.95 3.76-1.95 4.02 0 4.76 2.5 4.76 5.76V21h-4v-5.66c0-1.35-.03-3.09-1.98-3.09-1.98 0-2.28 1.47-2.28 2.99V21H9z" />
                </svg>
              </span>
              <span>LinkedIn</span>
            </a>
          </div>
        </div>

        <div className={styles.contactFooter}>
          <div className={styles.contactCopyright}>
            <span className={styles.contactFooterLine} />
            <span className={styles.contactCopyrightText}>
              © Gabe Oliveira, {new Date().getFullYear()}
            </span>
            <span className={styles.contactFooterLine} />
          </div>
        </div>
      </div>
    </section>
  )
}
