import * as React from "react"
import { useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import { HANZO_EASE } from "../../utils/framerMotion"
import * as styles from "./Hi.module.scss"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const sentence =
  "We help startups and enterprise to establish an emotional connection between their products and happy engaged customers"

const words = sentence.split(" ")

const leftChips = [
  { label: "Design systems", colorClass: "chipDotGreen", rotate: "-4deg" },
  { label: "UI/UX", colorClass: "chipDotBlue", rotate: "3deg" },
  { label: "Research", colorClass: "chipDotPeach", rotate: "-3deg" },
]

const rightChips = [
  { label: "Animation", colorClass: "chipDotPurple", rotate: "4deg" },
  { label: "Prototyping", colorClass: "chipDotYellow", rotate: "-2deg" },
  { label: "Strategy", colorClass: "chipDotRose", rotate: "3deg" },
]

export default function AboutNarrative() {
  const rootRef = useRef(null)
  const wordRefs = useRef([])
  const chipRefs = useRef([])

  wordRefs.current = []
  chipRefs.current = []

  const setWordRef = (el) => {
    if (el && !wordRefs.current.includes(el)) {
      wordRefs.current.push(el)
    }
  }

  const setChipRef = (el) => {
    if (el && !chipRefs.current.includes(el)) {
      chipRefs.current.push(el)
    }
  }

  useGSAP(
    () => {
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (reduceMotion) {
        gsap.set(wordRefs.current, { color: "#111111" })
        gsap.set(chipRefs.current, { opacity: 1, y: 0 })
        return
      }

      gsap.set(wordRefs.current, {
        color: "#a7a7a7",
      })

      gsap.set(chipRefs.current, {
        opacity: 0,
        y: 16,
      })

      gsap.to(wordRefs.current, {
        color: "#111111",
        ease: "none",
        stagger: 0.08,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 82%",
          end: "bottom 24%",
          scrub: 2,
        },
      })

      gsap.to(chipRefs.current, {
        opacity: 1,
        y: 0,
        ease: HANZO_EASE,
        stagger: 0.06,
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 86%",
          end: "top 28%",
          scrub: 1.8,
        },
      })

      chipRefs.current.forEach((chip, index) => {
        gsap.to(chip, {
          y: index % 2 === 0 ? -6 : -4,
          ease: "none",
          scrollTrigger: {
            trigger: rootRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 2.8,
          },
        })
      })
    },
    { scope: rootRef }
  )

  return (
    <section className={styles.aboutNarrative} ref={rootRef}>
      <div className={styles.aboutNarrativeBg} aria-hidden="true" />

      <div className={styles.aboutNarrativeInner}>
        <div className={styles.sideColumnLeft} aria-hidden="true">
          {leftChips.map((chip) => (
            <div
              key={chip.label}
              className={styles.capabilityChip}
              style={{ "--chip-rotate": chip.rotate }}
              ref={setChipRef}
            >
              <span className={`${styles.chipDot} ${styles[chip.colorClass]}`} />
              <span className={styles.chipLabel}>{chip.label}</span>
            </div>
          ))}
        </div>

        <div className={styles.centerBlock}>
          <div className={styles.prehead}>
            <span className={styles.preheadLine} />
            <span className={styles.preheadText}>Hello!</span>
            <span className={styles.preheadLine} />
          </div>

          <h2 className={styles.narrativeText}>
            {words.map((word, index) => (
              <span key={`${word}-${index}`} className={styles.wordWrap}>
                <span className={styles.word} ref={setWordRef}>
                  {word}
                </span>{" "}
              </span>
            ))}
          </h2>
        </div>

        <div className={styles.sideColumnRight} aria-hidden="true">
          {rightChips.map((chip) => (
            <div
              key={chip.label}
              className={styles.capabilityChip}
              style={{ "--chip-rotate": chip.rotate }}
              ref={setChipRef}
            >
              <span className={`${styles.chipDot} ${styles[chip.colorClass]}`} />
              <span className={styles.chipLabel}>{chip.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}