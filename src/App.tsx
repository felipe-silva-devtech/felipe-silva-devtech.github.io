import "./App.scss";

export function App() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Pular para o conteúdo
      </a>
      <header className="site-header">
        <div className="site-container site-header__inner">
          <a className="brand" href="#inicio" aria-label="Ir para o início">
            <span className="brand__mark">F</span>
            <span>Felipe Silva</span>
          </a>
          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#competencias">Competências</a>
            <a href="#experiencia">Experiência</a>
            <a href="#formacao">Formação</a>
          </nav>
          <a
            className="header-cta"
            href="/cv-felipe-alves-da-silva_ds.pdf"
            download
            aria-label="Baixar currículo em PDF"
          >
            Baixar CV
          </a>
        </div>
      </header>

      <main id="main-content">
        <section className="hero" id="inicio" aria-labelledby="hero-title">
          <div className="site-container hero__grid">
            <div className="hero__content">
              <p className="eyebrow">
                <span /> Disponível para novos projetos
              </p>
              <h1 id="hero-title">
                Front-end que transforma
                <span>complexidade em escala.</span>
              </h1>
              <p className="hero__summary">
                Desenvolvedor Front-end Senior especializado em React,
                TypeScript, Design Systems e arquiteturas que crescem junto com
                o produto.
              </p>
              <div className="hero__actions">
                <a className="button button--primary" href="#experiencia">
                  Ver experiência <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="button button--contact"
                  href="mailto:felipe.silva.devtech@gmail.com"
                >
                  Vamos conversar
                </a>
              </div>
            </div>

            <div className="hero__visual">
              <div className="hero__orb hero__orb--one" />
              <div className="hero__orb hero__orb--two" />
              <img src="/images/profile-home.png" alt="Felipe Silva" />
              <div className="hero__badge">
                <strong>7+</strong>
                <span>
                  anos de
                  <br />
                  experiência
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
                Produtos sólidos.
                <br />
                Times mais rápidos.
              </h2>
            </div>
            <div className="about__copy">
              <p>
                Sou desenvolvedor Front-end Sênior com mais de 7 anos de
                experiência construindo interfaces, bibliotecas e plataformas
                escaláveis. Gosto de unir arquitetura cuidadosa, experiência
                visual consistente e colaboração direta com produto e negócio.
              </p>
              <p>
                Minha trajetória passou por Meiuca, Raio, Dasa e Agile Content,
                criando Design Systems adotados por dezenas de equipes,
                modernizando plataformas de streaming e conduzindo entregas
                junto a clientes e POs.
              </p>
              <ul className="about__stats" aria-label="Resultados e liderança">
                <li>
                  <strong>40%</strong>
                  <span>mais rapidez na entrega de projetos na Meiuca</span>
                </li>
                <li>
                  <strong>+ de 70</strong>
                  <span>times adotaram o Design System na Dasa</span>
                </li>
                <li>
                  <strong>+ de 2</strong>
                  <span>desenvolvedores em equipes lideradas</span>
                </li>
              </ul>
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
                <p className="section-kicker">02 / Competências</p>
                <h2 id="skills-title">O que eu construo</h2>
              </div>
              <p>Da arquitetura à interface final.</p>
            </div>

            <div className="skills__grid">
              <article className="skill-card">
                <span className="skill-card__number">01</span>
                <h3>Design Systems</h3>
                <p>
                  Bibliotecas React e Web Components, tokens, documentação e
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
                <h3>Arquitetura Front-end</h3>
                <p>
                  Componentes reutilizáveis, microfrontends e plataformas
                  integradas a um CMS.
                </p>
                <ul>
                  <li>TypeScript</li>
                  <li>Microfrontends</li>
                  <li>BFF</li>
                </ul>
              </article>
              <article className="skill-card">
                <span className="skill-card__number">03</span>
                <h3>Entrega e qualidade</h3>
                <p>
                  Pipelines confiáveis, automação e uma cultura orientada à
                  melhoria contínua.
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
                <p className="section-kicker">03 / Trajetória</p>
                <h2 id="experience-title">Experiência profissional</h2>
              </div>
            </div>

            <div className="timeline">
              <article className="timeline__item">
                <div className="timeline__meta">
                  <time>2025 — 2026</time>
                  <span>São Paulo, SP</span>
                </div>
                <div className="timeline__role">
                  <h3>Senior Frontend Developer</h3>
                  <p className="timeline__company">Raio</p>
                  <p>
                    Criei e implementei Design Systems para clientes e
                    plataformas com microfrontends integradas a um CMS. Conduzi
                    alinhamentos de produto, arquitetura e prazos.
                  </p>
                </div>
              </article>

              <article className="timeline__item">
                <div className="timeline__meta">
                  <time>2023 — 2025</time>
                  <span>São Paulo, SP</span>
                </div>
                <div className="timeline__role">
                  <h3>Senior Frontend Developer</h3>
                  <p className="timeline__company">Meiuca</p>
                  <p>
                    Criei Design Systems para diversos clientes e ajudei a
                    introduzir novos conceitos arquiteturais em React, Web
                    Components e diferentes frameworks.
                  </p>
                  <span className="timeline__award">
                    Contratação do Ano em 2023
                  </span>
                </div>
              </article>

              <article className="timeline__item">
                <div className="timeline__meta">
                  <time>2021 — 2023</time>
                  <span>São Paulo, SP</span>
                </div>
                <div className="timeline__role">
                  <h3>Frontend Developer</h3>
                  <p className="timeline__company">Dasa</p>
                  <p>
                    Liderei a biblioteca de Design System em React e Web
                    Components, usada por mais de 70 equipes. Configurei CI/CD
                    com Jenkins e Docker.
                  </p>
                </div>
              </article>

              <article className="timeline__item">
                <div className="timeline__meta">
                  <time>2018 — 2021</time>
                  <span>São Paulo, SP</span>
                </div>
                <div className="timeline__role">
                  <h3>Frontend Developer</h3>
                  <p className="timeline__company">Agile Content</p>
                  <p>
                    Atuei no Now Online, hoje Claro TV+, desenvolvendo portal um
                    portal em React, um CMS em AngularJS e uma aplicação para
                    Chromecast, além de apoiar um BFF em Express.
                  </p>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section
          className="education"
          id="formacao"
          aria-labelledby="education-title"
        >
          <div className="site-container">
            <h2 className="section-kicker" id="education-title">
              Formação e idiomas
            </h2>
            <div className="education__grid">
              <article>
                <p className="section-kicker">Formação</p>
                <h3>Análise e Desenvolvimento de Sistemas</h3>
                <p>Unicesumar · 2018 — 2020</p>
                <h3>Técnico em Informática</h3>
                <p>ETEC · 2017 — 2018</p>
              </article>
              <article>
                <p className="section-kicker">Idiomas</p>
                <h3>Português</h3>
                <p>Nativo</p>
                <h3>Inglês</h3>
                <p>Nível limitado para o trabalho</p>
              </article>
            </div>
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
          <nav className="social-links" aria-label="Redes sociais">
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
          </nav>
        </div>
      </footer>
    </div>
  );
}
