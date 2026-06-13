import * as React from "react"
import { useRef } from "react"
import { gsap } from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
import { useGSAP } from "@gsap/react"
import * as styles from "./Contact.module.scss"

gsap.registerPlugin(useGSAP, ScrollTrigger)

const socials = ["X", "in", "ig", "be"]

export default function ContactCTA() {
  const rootRef = useRef(null)
  const contentRef = useRef(null)
  const preheadRef = useRef(null)
  const titleRef = useRef(null)
  const bodyRef = useRef(null)
  const buttonRef = useRef(null)

  useGSAP(
    () => {
      const reduceMotion =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches

      if (reduceMotion) {
        gsap.set(
          [contentRef.current, preheadRef.current, titleRef.current, bodyRef.current, buttonRef.current],
          {
            clearProps: "all",
            opacity: 1,
            y: 0,
          }
        )
        return
      }

      gsap.set(contentRef.current, {
        opacity: 0.2,
        y: -44,
      })

      gsap.set([preheadRef.current, titleRef.current, bodyRef.current, buttonRef.current], {
        opacity: 0,
        y: -26,
      })

      const tl = gsap.timeline({
        defaults: {
          ease: "power2.out",
        },
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top 78%",
          end: "center 58%",
          scrub: 1,
        },
      })

      tl.to(contentRef.current, {
        opacity: 1,
        y: 0,
        duration: 1,
      })
        .to(
          preheadRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.65,
          },
          0.08
        )
        .to(
          titleRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
          },
          0.14
        )
        .to(
          bodyRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
          },
          0.2
        )
        .to(
          buttonRef.current,
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
          },
          0.28
        )
    },
    { scope: rootRef }
  )

  return (
    <section className={styles.contactCtaSection} ref={rootRef} aria-label="Contact prompt">
      <div className={styles.contactPanel}>
        <div className={styles.contactBg} aria-hidden="true" />

        

        <div className={styles.contactCenter} ref={contentRef}>
          <div className={styles.contactPrehead} ref={preheadRef}>
            <span className={styles.contactPreheadLine} />
            <span className={styles.contactPreheadText}>2 spots available</span>
            <span className={styles.contactPreheadLine} />
          </div>

          <h2 className={styles.contactTitle} ref={titleRef}>
            Let’s Connect
          </h2>

          <p className={styles.contactDescription} ref={bodyRef}>
            Feel free to contact me if having any questions. I'm available for new
            projects or just for chatting.
          </p>

          <a href="/" className={styles.contactButton} ref={buttonRef}>
            <span className={styles.contactButtonOuter}>
              <span className={styles.contactButtonInner}>
                <span>Book a free intro call</span>
                <span className={styles.contactButtonArrow} aria-hidden="true">
                  →
                </span>
              </span>
            </span>
          </a>
        </div>

        <div className={styles.contactFooter}>
          <div className={styles.contactCopyright}>
            <span className={styles.contactFooterLine} />
            <span className={styles.contactCopyrightText}>© Hanzo Studio, 2025</span>
            <span className={styles.contactFooterLine} />
          </div>

          <div className={styles.contactSocials} aria-label="Social links">
            {socials.map((item) => (
              <a
                key={item}
                href="/"
                className={styles.contactSocial}
                aria-label={item}
              >
                <span>{item}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}