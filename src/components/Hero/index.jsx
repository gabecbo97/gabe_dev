import * as React from "react";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import * as styles from "./Hero.module.scss";
import { appear, revealChars, HANZO_DELAYS } from "../../utils/framerMotion";
import { SplitChars, useCharCollector } from "../../utils/splitText";
import HeroCarousel from "../HeroCarousel";
import customer1 from "../../assets/customers/graci.jpg";
import customer2 from "../../assets/customers/lucas.jpg";
import customer3 from "../../assets/customers/aiqon.jpg";
import customer4 from "../../assets/customers/triple.jpg";
import customer5 from "../../assets/customers/abdala.jpg";
import customer6 from "../../assets/customers/aiqon-cast.png";

const cardSlides = [
  { src: customer1, alt: "" },
  { src: customer2, alt: "" },
  { src: customer4, alt: "" },
  { src: customer5, alt: "" },
  { src: customer6, alt: "" },
];

const avatars = [
  {
    image: customer1,
    link: "https://www.instagram.com/gracireboucas/",
  },
  {
    image: customer2,
    link: "https://www.instagram.com/delucca_strongman/",
  },
  {
    image: customer3,
    link: "https://aiqon.com.br",
  },
  {
    image: customer4,
    link: "https://www.instagram.com/triple_ivy/",
  },
  {
    image: customer5,
    link: "https://www.youtube.com/@ContrassensoComum",
  },
  {
    image: customer6,
    link: "https://www.youtube.com/playlist?list=PL1DYF8kdIXmcdD8EOekxgXdZmb414X7V9",
  },
];

export default function Hero() {
  const rootRef = useRef(null);
  const badgeRef = useRef(null);
  const titleRef = useRef(null);
  const descRef = useRef(null);
  const actionsRef = useRef(null);

  // Um coletor por linha: no original as linhas 2, 3 e 4 revelam em paralelo,
  // cada uma no seu ritmo, e não em sequência única.
  const l1 = useCharCollector();
  const l2 = useCharCollector();
  const l3 = useCharCollector();
  const l4 = useCharCollector();

  // Sequência de load do Hanzo. Os delays são os três valores reais medidos
  // no site (0.6s e 1s); duração de 1s e easing cubic-bezier(0.44, 0, 0.56, 1)
  // vêm do framerMotion.js. onLoad = dispara na montagem, sem ScrollTrigger,
  // porque o hero já está visível.
  useGSAP(
    () => {
      appear(badgeRef.current, "fade", { delay: HANZO_DELAYS.short, onLoad: true });

      // Reveal letra a letra. Tempos medidos no vídeo: linha 1 em ~0.35s,
      // linhas 2/3/4 juntas em ~1.0s, stagger de 0.045s entre caracteres.
      revealChars(l1.items.current, { delay: 0.35 });
      revealChars(l2.items.current, { delay: 1.0 });
      revealChars(l3.items.current, { delay: 1.0 });
      revealChars(l4.items.current, { delay: 1.05 });
      appear(descRef.current, "riseUp", { delay: HANZO_DELAYS.long, onLoad: true });
      appear(actionsRef.current, "riseUp", { delay: HANZO_DELAYS.long, onLoad: true });
    },
    { scope: rootRef }
  );

  return (
    <section className={styles.hero} aria-labelledby="hero-title" ref={rootRef}>
      <div className={styles.heroBg} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.heroBadge} ref={badgeRef}>
          <span className={styles.heroBadgeDot} aria-hidden="true" />
          <span>Disponível Para o Seu Projeto</span>
        </div>

        <h1 id="hero-title" className={styles.heroTitle} ref={titleRef}>
          <span className={styles.heroTitleLine}>
            <SplitChars as="span" className={styles.heroTextStrong} text="Video" registerRef={l1.collect} />
            <span className={styles.heroColorCard}>
              <span className={styles.heroColorCardFrame}>
                <HeroCarousel slides={cardSlides} ariaLabel="Trabalhos recentes" />
              </span>
            </span>
            <SplitChars as="span" className={styles.heroTextSoft} text="Web Design" registerRef={l2.collect} />
          </span>

          <span className={styles.heroTitleLine}>
            <SplitChars as="span" className={styles.heroTextSoft} text="do" registerRef={l3.collect} />
            <span className={styles.heroDarkCard} aria-hidden="true">
              <span className={styles.heroDarkOrb} />
              <span className={styles.heroDarkPill} />
              <span className={styles.heroDarkRing} />
            </span>
            <SplitChars as="span" className={styles.heroTextStrong} text="Seu Conteúdo" registerRef={l4.collect} />
          </span>
        </h1>

        <p className={styles.heroDescription} ref={descRef}>
          Transformo ideias em imagens, interfaces e histórias que ficam.
        </p>

        <div className={styles.heroActions} ref={actionsRef}>
          <a href="/" className={styles.heroPrimaryCta}>
            <span>Saiba Mais!</span>
            <span className={styles.heroPrimaryArrow} aria-hidden="true">
              →
            </span>
          </a>

          <div className={styles.heroTrust}>
            <div className={styles.heroAvatars} aria-hidden="true">
              {avatars.map((avatar, index) => (
                <span
                  key={avatar.image}
                  className={styles.heroAvatar}
                  style={{ zIndex: avatars.length - index }}
                >
                  <a href={avatar.link} target="_blank" rel="noreferrer">
                    <img
                      src={avatar.image}
                      alt=""
                      loading="lazy"
                      width="40"
                      height="40"
                    />
                  </a>
                </span>
              ))}
            </div>

            <span className={styles.heroTrustText}>
              Quem Confia no Meu Trabalho!
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
