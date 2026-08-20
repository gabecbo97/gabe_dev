import * as React from "react"
import { useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { HANZO_EASE } from "../../utils/framerMotion"
import * as styles from "./ShowcaseSection.module.scss"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const leftItems = [
  { id: "left-1", className: "toneSoft" },
  { id: "left-2", className: "toneWarm" },
  { id: "left-3", className: "toneLight" },
]

const rightItems = [
  { id: "right-1", className: "toneNeutral" },
  { id: "right-2", className: "toneSoft" },
  { id: "right-3", className: "toneAccent" },
]

export default function WorksShowcase() {
  const rootRef = useRef(null)
  const frameRef = useRef(null)
  const leftTrackRef = useRef(null)
  const rightTrackRef = useRef(null)
  const pillRef = useRef(null)
  const folderRef = useRef(null)

  useGSAP(
    () => {
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (reduceMotion) {
        gsap.set(
          [
            frameRef.current,
            leftTrackRef.current,
            rightTrackRef.current,
            pillRef.current,
            folderRef.current,
          ],
          {
            clearProps: "all",
            opacity: 1,
            y: 0,
          }
        )
        return
      }

      gsap.set(frameRef.current, {
        opacity: 0,
        y: 24,
      })

      gsap.set(leftTrackRef.current, {
        opacity: 0,
        y: 38,
      })

      gsap.set(rightTrackRef.current, {
        opacity: 0,
        y: 28,
      })

      gsap.set(pillRef.current, {
        opacity: 0,
        y: 22,
        rotate: -6,
      })

      gsap.set(folderRef.current, {
        opacity: 0,
        y: 14,
      })

      const intro = gsap.timeline({
        defaults: { ease: HANZO_EASE },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 96%",
          end: "top 24%",
          scrub: 2.2,
        },
      })

      intro
        .to(
          frameRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
          },
          0
        )
        .to(
          leftTrackRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 1,
          },
          0.12
        )
        .to(
          rightTrackRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.95,
          },
          0.18
        )
        .to(
          pillRef.current,
          {
            opacity: 1,
            y: 0,
            rotate: -4,
            duration: 0.8,
          },
          0.26
        )
        .to(
          folderRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          0.32
        )

      gsap.to(leftTrackRef.current, {
        y: -72,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 3.6,
        },
      })

      gsap.to(rightTrackRef.current, {
        y: -54,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 3.8,
        },
      })

      gsap.to(pillRef.current, {
        y: -10,
        rotate: -3,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 3.4,
        },
      })

      gsap.to(folderRef.current, {
        y: -6,
        ease: "none",
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top bottom",
          end: "bottom top",
          scrub: 3.5,
        },
      })
    },
    { scope: rootRef }
  )

  return (
    <section
      className={styles.worksShowcase}
      ref={rootRef}
      aria-label="Showcase de trabalhos"
    >
      <div className={styles.worksShowcaseFrame} ref={frameRef}>
        <div className={styles.centerFloat}>
          <div className={styles.showcasePill} ref={pillRef}>
            See Recent Work
          </div>

          <button
            type="button"
            className={styles.folderButton}
            ref={folderRef}
            aria-label="Abrir trabalhos recentes"
          >
            <span className={styles.folderIcon} aria-hidden="true">
              <span className={styles.folderBase} />
              <span className={styles.folderTab} />
            </span>
          </button>
        </div>

        <div className={styles.columns}>
          <div className={styles.columnViewport}>
            <div className={styles.columnTrack} ref={leftTrackRef}>
              {leftItems.map((item) => (
                <article
                  key={item.id}
                  className={`${styles.portfolioCard} ${styles[item.className]}`}
                >
                  <div className={styles.cardInner}>
                    <div className={styles.cardMediaPlaceholder} />
                  </div>
                </article>
              ))}
            </div>
          </div>

          <div className={styles.columnViewport}>
            <div className={styles.columnTrack} ref={rightTrackRef}>
              {rightItems.map((item) => (
                <article
                  key={item.id}
                  className={`${styles.portfolioCard} ${styles[item.className]}`}
                >
                  <div className={styles.cardInner}>
                    <div className={styles.cardMediaPlaceholder} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}