import * as React from "react"

const IndexPage = () => {
  return (
    <main>
  <nav className="site-header__nav">
  <a href="#work">Work</a>
  <a href="#about">About</a>
  <a href="#services">Services</a>
  <a href="#contact">Contact</a>
</nav>

      <section className="hero">
        <div className="container hero__grid">
          <div className="hero__content">
            <span className="hero__eyebrow">Editor de vídeo · Web · Narrativa</span>
            <h1>Crio projetos digitais entre vídeo, web e narrativa.</h1>
            <p className="hero__lead">
              Sou editor de vídeo e criador digital, com projetos em vlogs,
              podcasts, conteúdo fitness, vídeos científicos, narrativas de
              mistério e experiências web desenvolvidas por mim.
            </p>

            <div className="hero__actions">
              <a href="#work" className="button button--primary">
                Ver trabalhos
              </a>
              <a href="#about" className="button button--secondary">
                Sobre mim
              </a>
            </div>
          </div>

          <div className="hero__visual">
            <article className="hero-panel hero-panel--primary">
              <span className="hero-panel__tag">Featured</span>
              <h3>Podcast</h3>
              <p>Captação, edição, identidade visual e publicação.</p>
            </article>

            <article className="hero-panel hero-panel--secondary">
              <span className="hero-panel__tag">Web</span>
              <h3>Landing Page</h3>
              <p>Layout e desenvolvimento front-end.</p>
            </article>

            <article className="hero-panel hero-panel--accent">
              <span className="hero-panel__tag">Video</span>
              <h3>Mistério</h3>
              <p>Narrativa, ritmo e atmosfera.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="work" className="section">
        <div className="container">
          <span className="section-label">Selected Work</span>
          <h2>Uma seleção de projetos em vídeo, web e direção visual.</h2>

          <div className="featured-grid">
            <article className="featured-card featured-card--large">
              <span className="featured-card__tag">Vídeo</span>
              <h3>Podcast</h3>
              <p>
                Projeto editorial com captação, edição, thumbnail e publicação
                em plataforma digital.
              </p>
            </article>

            <article className="featured-card">
              <span className="featured-card__tag">Vídeo</span>
              <h3>Vlog</h3>
              <p>Edição com foco em ritmo, presença e retenção.</p>
            </article>

            <article className="featured-card">
              <span className="featured-card__tag">Web</span>
              <h3>Web Project</h3>
              <p>Interface e front-end para presença digital.</p>
            </article>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container--narrow">
          <span className="section-label">About</span>
          <h2>Trabalho na interseção entre narrativa, estética e execução.</h2>
          <p className="about-copy">
            Meu foco principal está no vídeo, mas minha atuação também passa por
            design visual, thumbnails e desenvolvimento front-end. Gosto de
            construir projetos que unem clareza, presença visual e consistência
            na entrega.
          </p>
        </div>
      </section>
            <section className="section" id="tools">
        <div className="container tools-section">
          <div className="tools-section__content">
            <span className="section-label">Tools & Workflow</span>
            <h2>Ferramentas diferentes, a mesma lógica de construção.</h2>
            <p>
              Uso vídeo, design e front-end como partes complementares do
              processo. Dependendo do projeto, isso pode envolver edição,
              identidade visual, thumbnails, layout, interface e desenvolvimento.
            </p>
          </div>

          <div className="tools-orbit">
            <div className="tools-orbit__center">Gabe</div>
            <div className="tools-orbit__item tools-orbit__item--1">Premiere</div>
            <div className="tools-orbit__item tools-orbit__item--2">React</div>
            <div className="tools-orbit__item tools-orbit__item--3">Photoshop</div>
            <div className="tools-orbit__item tools-orbit__item--4">Illustrator</div>
            <div className="tools-orbit__item tools-orbit__item--5">JavaScript</div>
            <div className="tools-orbit__item tools-orbit__item--6">HTML/CSS</div>
          </div>
        </div>
      </section>

      <section className="section" id="services">
        <div className="container">
          <span className="section-label">What I Do</span>
          <h2>Três frentes principais, conectadas pelo mesmo olhar.</h2>

          <div className="services-grid">
            <article className="service-card">
              <span className="service-card__number">01</span>
              <h3>Vídeo</h3>
              <p>
                Edição, narrativa e ritmo para conteúdos que precisam prender
                atenção e comunicar com clareza.
              </p>
            </article>

            <article className="service-card">
              <span className="service-card__number">02</span>
              <h3>Web</h3>
              <p>
                Páginas e interfaces desenvolvidas para apresentar ideias,
                produtos e marcas de forma direta e funcional.
              </p>
            </article>

            <article className="service-card">
              <span className="service-card__number">03</span>
              <h3>Visual Support</h3>
              <p>
                Thumbnails e apoio visual para fortalecer identidade, leitura e
                presença do conteúdo.
              </p>
            </article>
          </div>
        </div>
      </section>

      <section className="section" id="web-projects">
        <div className="container">
          <span className="section-label">Web Projects</span>
          <h2>Projetos web com foco em clareza, presença e implementação.</h2>

          <div className="web-showcase">
            <article className="web-showcase__main">
              <div className="web-shot web-shot--large">
                <div className="web-shot__bar"></div>
                <div className="web-shot__screen">
                  <div className="web-shot__block web-shot__block--hero"></div>
                  <div className="web-shot__columns">
                    <span></span>
                    <span></span>
                    <span></span>
                  </div>
                </div>
              </div>

              <div className="web-showcase__copy">
                <span className="web-showcase__tag">Featured Web Project</span>
                <h3>Landing page e interface front-end</h3>
                <p>
                  Projeto desenvolvido com foco em apresentação clara, hierarquia
                  visual e experiência responsiva.
                </p>
              </div>
            </article>

            <div className="web-showcase__side">
              <article className="web-mini-card">
                <div className="web-shot web-shot--small">
                  <div className="web-shot__bar"></div>
                  <div className="web-shot__screen">
                    <div className="web-shot__block web-shot__block--small"></div>
                  </div>
                </div>
                <h3>Projeto institucional</h3>
                <p>Estrutura visual limpa e navegação objetiva.</p>
              </article>

              <article className="web-mini-card">
                <div className="web-shot web-shot--small">
                  <div className="web-shot__bar"></div>
                  <div className="web-shot__screen">
                    <div className="web-shot__block web-shot__block--small alt"></div>
                  </div>
                </div>
                <h3>Interface responsiva</h3>
                <p>Layout pensado para consistência entre desktop e mobile.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="section">
        <div className="container--narrow">
          <span className="section-label">Contact</span>
          <h2>Quer ver mais ou entrar em contato?</h2>
          <p className="about-copy">
            Você pode acompanhar meu trabalho e meus projetos pelos canais que
            farão parte desta seção.
          </p>
        </div>
      </section>
    </main>
  )
}

export default IndexPage