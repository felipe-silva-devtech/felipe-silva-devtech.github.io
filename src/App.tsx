import "./App.scss";

export function App() {
  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-container site-header__inner">
          <a className="brand" href="#inicio" aria-label="Ir para o inicio">
            <span className="brand__mark">F</span>
            <span>Felipe Silva</span>
          </a>
          <nav className="main-nav" aria-label="Navegacao principal">
            <a href="#sobre">Sobre</a>
            <a href="#competencias">Competencias</a>
            <a href="#experiencia">Experiencia</a>
          </nav>
          <a
            className="header-cta"
            href="/cv-felipe-alves-da-silva_ds.pdf"
            download
          >
            Baixar CV
          </a>
        </div>
      </header>

      <main>
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="site-container hero__grid">
            <div className="hero__content">
              <p className="eyebrow">
                <span /> Disponivel para novos projetos
              </p>
              <h1 id="hero-title">
                Frontend que transforma
                <span>complexidade em escala.</span>
              </h1>
              <p className="hero__summary">
                Desenvolvedor Front-end Senior especializado em React,
                TypeScript, Design Systems e arquiteturas que crescem junto com
                o produto.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#experiencia">
                  Ver experiencia <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="button button--ghost"
                  href="mailto:felipe.silva.devtech@gmail.com"
                >
                  Vamos conversar
                </a>
              </div>
            </div>

            <div className="hero__visual" aria-label="Retrato de Felipe Silva">
              <div className="hero__orb hero__orb--one" />
              <div className="hero__orb hero__orb--two" />
              <img src="/images/profile-home.png" alt="Felipe Silva" />
              <div className="hero__badge">
                <strong>7+</strong>
                <span>
                  anos de
                  <br />
                  experiencia
                </span>
              </div>
            </div>
          </div>
        </section>

        <section className="about" id="sobre" aria-labelledby="about-title">
          <div className="site-container about__grid">
            <div>
              <p className="section-kicker">01 / Sobre</p>
              <h2 id="about-title">
                Produtos solidos.
                <br />
                Times mais rapidos.
              </h2>
            </div>
            <div className="about__copy">
              <p>
                Sou Desenvolvedor Front-end Senior com mais de 7 anos de
                experiencia construindo interfaces, bibliotecas e plataformas
                escalaveis. Gosto de unir arquitetura cuidadosa, experiencia
                visual consistente e colaboracao direta com produto e negocio.
              </p>
              <p>
                Minha trajetoria passou por Meiuca, Raio, Dasa e Agile Content,
                criando Design Systems adotados por dezenas de equipes,
                modernizando plataformas de streaming e conduzindo entregas
                junto a clientes e POs.
              </p>
              <div
                className="about__stats"
                aria-label="Indicadores profissionais"
              >
                <div>
                  <strong>70+</strong>
                  <span>equipes usando o DS da Dasa</span>
                </div>
                <div>
                  <strong>2023</strong>
                  <span>Contratacao do Ano — Meiuca</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          className="skills"
          id="competencias"
          aria-labelledby="skills-title"
        >
          <div className="site-container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">02 / Competencias</p>
                <h2 id="skills-title">O que eu construo</h2>
              </div>
              <p>Da arquitetura a interface final.</p>
            </div>

            <div className="skills__grid">
              <article className="skill-card">
                <span className="skill-card__number">01</span>
                <h3>Design Systems</h3>
                <p>
                  Bibliotecas React e Web Components, tokens, documentacao e
                  testes visuais.
                </p>
                <ul>
                  <li>React</li>
                  <li>Web Components</li>
                  <li>Chromatic</li>
                </ul>
              </article>
              <article className="skill-card skill-card--accent">
                <span className="skill-card__number">02</span>
                <h3>Arquitetura Frontend</h3>
                <p>
                  Componentes reutilizaveis, Microfrontends e plataformas
                  integradas a CMS.
                </p>
                <ul>
                  <li>TypeScript</li>
                  <li>Microfrontends</li>
                  <li>BFF</li>
                </ul>
              </article>
              <article className="skill-card">
                <span className="skill-card__number">03</span>
                <h3>Entrega & Qualidade</h3>
                <p>
                  Pipelines confiaveis, automacao e uma cultura orientada a
                  melhoria continua.
                </p>
                <ul>
                  <li>CI/CD</li>
                  <li>Jenkins</li>
                  <li>Docker</li>
                </ul>
              </article>
            </div>
          </div>
        </section>

        <section
          className="experience"
          id="experiencia"
          aria-labelledby="experience-title"
        >
          <div className="site-container">
            <div className="section-heading">
              <div>
                <p className="section-kicker">03 / Trajetoria</p>
                <h2 id="experience-title">Experiencia profissional</h2>
              </div>
            </div>

            <div className="timeline">
              <article className="timeline__item">
                <div className="timeline__meta">
                  <time>2025 — 2026</time>
                  <span>Sao Paulo, SP</span>
                </div>
                <div className="timeline__role">
                  <h3>Senior Frontend Developer</h3>
                  <p className="timeline__company">Raio</p>
                  <p>
                    Criei e implementei Design Systems para clientes e
                    plataformas com Microfrontends integradas a CMS. Conduzi
                    alinhamentos de produto, arquitetura e prazos.
                  </p>
                </div>
              </article>

              <article className="timeline__item">
                <div className="timeline__meta">
                  <time>2023 — 2025</time>
                  <span>Sao Paulo, SP</span>
                </div>
                <div className="timeline__role">
                  <h3>Senior Frontend Developer</h3>
                  <p className="timeline__company">Meiuca</p>
                  <p>
                    Criei Design Systems para diversos clientes e ajudei a
                    introduzir novos conceitos arquiteturais em React, Web
                    Components e frameworks diferentes.
                  </p>
                  <span className="timeline__award">
                    Contratacao do Ano 2023
                  </span>
                </div>
              </article>

              <article className="timeline__item">
                <div className="timeline__meta">
                  <time>2021 — 2023</time>
                  <span>Sao Paulo, SP</span>
                </div>
                <div className="timeline__role">
                  <h3>Frontend Developer</h3>
                  <p className="timeline__company">Dasa</p>
                  <p>
                    Liderança da biblioteca de Design System em React e Web
                    Components, usada por mais de 70 equipes. Configurei CI/CD
                    com Jenkins e Docker.
                  </p>
                </div>
              </article>

              <article className="timeline__item">
                <div className="timeline__meta">
                  <time>2018 — 2021</time>
                  <span>Sao Paulo, SP</span>
                </div>
                <div className="timeline__role">
                  <h3>Frontend Developer</h3>
                  <p className="timeline__company">Agile Content</p>
                  <p>
                    Atuei no Now Online, hoje Claro TV+, desenvolvendo portal
                    React, CMS AngularJS e aplicacao Chromecast, além de apoiar
                    um BFF em Express.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="education" aria-label="Formacao e idiomas">
          <div className="site-container education__grid">
            <article>
              <p className="section-kicker">Formacao</p>
              <h3>Analise e Desenvolvimento de Sistemas</h3>
              <p>Unicesumar · 2018 — 2020</p>
              <h3>Tecnico em Informatica</h3>
              <p>ETEC · 2017 — 2018</p>
            </article>
            <article>
              <p className="section-kicker">Idiomas</p>
              <h3>Portugues</h3>
              <p>Nativo</p>
              <h3>Ingles</h3>
              <p>Limitado para trabalho</p>
            </article>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container site-footer__inner">
          <div>
            <p className="section-kicker">Vamos conversar</p>
            <a
              className="site-footer__email"
              href="mailto:felipe.silva.devtech@gmail.com"
            >
              felipe.silva.devtech@gmail.com
            </a>
          </div>
          <div className="social-links" aria-label="Redes sociais">
            <a
              href="https://www.linkedin.com/in/felipesilvadevtech/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
            <a
              href="https://github.com/felipe-silva-devtech"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
