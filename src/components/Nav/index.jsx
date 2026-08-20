import * as React from "react"
import { useRef, useState } from "react"
import { gsap } from "gsap"
import { useGSAP } from "@gsap/react"
import { HANZO_EASE } from "../../utils/framerMotion"
import * as styles from "./Nav.module.scss"

gsap.registerPlugin(useGSAP)

const navItems = [
  "Process",
  "Work",
  "About",
  "Pricing",
  "FAQ",
  "Contact",
  "Get Template",
]

export default function SiteHeader() {
  const [isOpen, setIsOpen] = useState(false)

  const rootRef = useRef(null)
  const panelRef = useRef(null)
  const closeTopRef = useRef(null)
  const closeBottomRef = useRef(null)

  useGSAP(
    () => {
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (!panelRef.current || !closeTopRef.current || !closeBottomRef.current) return

      if (reduceMotion) {
        gsap.set(panelRef.current, {
          autoAlpha: isOpen ? 1 : 0,
          y: isOpen ? 0 : -10,
          x: isOpen ? 0 : 8,
          pointerEvents: isOpen ? "auto" : "none",
        })

        gsap.set(closeTopRef.current, {
          rotate: isOpen ? 45 : 0,
          y: isOpen ? 0 : -4,
          transformOrigin: "50% 50%",
        })

        gsap.set(closeBottomRef.current, {
          rotate: isOpen ? -45 : 0,
          y: isOpen ? 0 : 4,
          transformOrigin: "50% 50%",
        })
        return
      }

      gsap.to(panelRef.current, {
        autoAlpha: isOpen ? 1 : 0,
        y: isOpen ? 0 : -10,
        x: isOpen ? 0 : 8,
        duration: 0.24,
        ease: HANZO_EASE,
        pointerEvents: isOpen ? "auto" : "none",
      })

      gsap.to(closeTopRef.current, {
        rotate: isOpen ? 45 : 0,
        y: isOpen ? 0 : -4,
        duration: 0.22,
        ease: HANZO_EASE,
        transformOrigin: "50% 50%",
      })

      gsap.to(closeBottomRef.current, {
        rotate: isOpen ? -45 : 0,
        y: isOpen ? 0 : 4,
        duration: 0.22,
        ease: HANZO_EASE,
        transformOrigin: "50% 50%",
      })
    },
    { scope: rootRef, dependencies: [isOpen] }
  )

  return (
    <header className={styles.siteHeader} ref={rootRef}>
      <div className={styles.siteHeaderBg} aria-hidden="true" />

      <div className={styles.siteHeaderInner}>
        <a href="/" className={styles.siteHeaderBrand} aria-label="Hanzo home">
          Gabe Oliveira
        </a>

        <button
          className={styles.siteHeaderMenuButton}
          type="button"
          aria-label={isOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={isOpen}
          aria-controls="site-menu"
          onClick={() => setIsOpen((prev) => !prev)}
        >
          <span className={styles.siteHeaderCloseIcon} aria-hidden="true">
            <span ref={closeTopRef} className={styles.siteHeaderCloseLine} />
            <span ref={closeBottomRef} className={styles.siteHeaderCloseLine} />
          </span>
        </button>
      </div>

      <nav
        id="site-menu"
        className={styles.siteMenuPanel}
        aria-label="Menu principal"
        ref={panelRef}
      >
        <div className={styles.siteMenuPanelInner}>
          <div className={styles.siteMenuLinks}>
            {navItems.map((item) => {
              const isAccent = item === "Get Template"

              return (
                <a
                  key={item}
                  href="/"
                  className={`${styles.siteMenuLink} ${
                    isAccent ? styles.siteMenuLinkAccent : ""
                  }`}
                >
                  {item}
                </a>
              )
            })}
          </div>

          <div className={styles.siteMenuSocials} aria-label="Social links">
            <a
              href="https://x.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X"
              className={styles.siteMenuSocial}
            >
              <span>X</span>
            </a>

            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className={styles.siteMenuSocial}
            >
              <span>in</span>
            </a>

            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className={styles.siteMenuSocial}
            >
              <span>ig</span>
            </a>
          </div>
        </div>
      </nav>
    </header>
  )
}