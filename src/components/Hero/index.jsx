import * as React from "react";
import * as styles from "./Hero.module.scss";
import customer1 from "../../assets/customers/graci.jpg";
import customer2 from "../../assets/customers/lucas.jpg";
import customer3 from "../../assets/customers/aiqon.jpg";
import customer4 from "../../assets/customers/triple.jpg";
import customer5 from "../../assets/customers/abdala.jpg";
import customer6 from "../../assets/customers/aiqon-cast.png";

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
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={styles.heroBg} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.heroBadge}>
          <span className={styles.heroBadgeDot} aria-hidden="true" />
          <span>Disponível Para o Seu Projeto</span>
        </div>

        <h1 id="hero-title" className={styles.heroTitle}>
          <span className={styles.heroTitleLine}>
            <span className={styles.heroTextStrong}>Video</span>
            <span className={styles.heroColorCard} aria-hidden="true">
              <span className={styles.heroColorCardFrame}>
                <span className={styles.heroPhoneMockup}>
                  <span className={styles.heroPhoneTop} />
                  <span className={styles.heroPhoneBody}>
                    <span className={styles.heroPhoneBar} />
                    <span className={styles.heroPhoneBlockLg} />
                    <span className={styles.heroPhoneBlockSm} />
                    <span className={styles.heroPhoneBlockSm} />
                  </span>
                </span>

                <span className={styles.heroPhoneMockupSecondary}>
                  <span className={styles.heroPhoneTop} />
                  <span className={styles.heroPhoneBody}>
                    <span className={styles.heroPhoneBar} />
                    <span className={styles.heroPhoneBlockLg} />
                    <span className={styles.heroPhoneBlockSm} />
                    <span className={styles.heroPhoneBlockSm} />
                  </span>
                </span>
              </span>
            </span>
            <span className={styles.heroTextSoft}>Web Design</span>
          </span>

          <span className={styles.heroTitleLine}>
            <span className={styles.heroTextSoft}>do</span>
            <span className={styles.heroDarkCard} aria-hidden="true">
              <span className={styles.heroDarkOrb} />
              <span className={styles.heroDarkPill} />
              <span className={styles.heroDarkRing} />
            </span>
            <span className={styles.heroTextStrong}>Seu Conteúdo</span>
          </span>
        </h1>

        <p className={styles.heroDescription}>
          Transformo ideias em imagens, interfaces e histórias que ficam.
        </p>

        <div className={styles.heroActions}>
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
