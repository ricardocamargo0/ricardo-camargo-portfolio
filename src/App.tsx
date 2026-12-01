import { useState } from "react";
import { navItems, projects, technologies } from "./data/portfolio";
import {
  ArrowDown, ArrowRight, ArrowUpRight, Braces, Check, Code2,
  Github, Layers3, Menu, ShieldCheck, Sparkles, X,
} from "lucide-react";

// Componente principal: organiza as seções e controla os estados de interação.
function App() {
  // Estado do menu: abre no celular e fecha após escolher uma seção.
  const [menuOpen, setMenuOpen] = useState(false);
  // Guarda o número do card aberto; null significa que todos estão recolhidos.
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  return (
    <>
      {/* Cabeçalho: marca, menu responsivo e links de navegação. */}
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Ricardo Camargo, início">
          <span className="brand-mark">RC<span>.</span></span>
          <span className="brand-caption">PORTFÓLIO</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? "main-nav is-open" : "main-nav"} aria-label="Navegação principal">
          {navItems.map(([label, href]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
          <a className="nav-github" href="https://github.com/ricardocamargo0" target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* Apresentação inicial: nome, área de atuação e chamadas principais. */}
        <section className="hero section-wrap" id="inicio">
          <div className="hero-copy">
            <div className="eyebrow"><span className="status-dot" /> DISPONÍVEL PARA NOVOS DESAFIOS</div>
            <p className="hero-pretitle">Olá, eu sou</p>
            <h1>Ricardo<br /><span>Camargo.</span></h1>
            <h2>Desenvolvedor <em>Full Stack</em></h2>
            <p className="hero-description">
              Construo aplicações web que conectam boas ideias a experiências digitais
              funcionais, intuitivas e pensadas para pessoas.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projetos">Explorar projetos <ArrowUpRight size={17} /></a>
              <a className="button button-ghost" href="#contato">Vamos conversar <ArrowRight size={17} /></a>
            </div>
            <div className="hero-location"><span className="location-line" /> Salvador, Bahia — Brasil</div>
          </div>

          <div className="hero-visual" aria-label="Representação gráfica de código">
            <div className="visual-orbit orbit-one" />
            <div className="visual-orbit orbit-two" />
            <div className="visual-glow" />
            <div className="code-window">
              <div className="window-top">
                <div className="window-dots"><i /><i /><i /></div>
                <span>ricardo.ts</span>
                <span className="window-lock"><ShieldCheck size={14} /></span>
              </div>
              <div className="code-content">
                <div><span className="line-no">01</span><span className="code-purple">const</span> <span className="code-blue">developer</span> = {'{'}</div>
                <div><span className="line-no">02</span>  name: <span className="code-green">"Ricardo"</span>,</div>
                <div><span className="line-no">03</span>  role: <span className="code-green">"Full Stack"</span>,</div>
                <div><span className="line-no">04</span>  passion: <span className="code-green">"Building"</span>,</div>
                <div><span className="line-no">05</span>  focused: <span className="code-orange">true</span>,</div>
                <div><span className="line-no">06</span>  learning: <span className="code-orange">true</span></div>
                <div><span className="line-no">07</span>{'}'};</div>
                <div className="code-spacer" />
                <div><span className="line-no">08</span><span className="code-muted">// Sempre evoluindo.</span></div>
                <div><span className="line-no">09</span><span className="code-purple">export default</span> developer;</div>
              </div>
              <div className="window-footer"><span><span className="status-dot" /> READY TO BUILD</span><span>UTF-8</span></div>
            </div>
            <div className="floating-chip chip-top"><Braces size={16} /> Código com propósito</div>
            <div className="floating-chip chip-bottom"><Sparkles size={16} /> Ideias em construção</div>
            <div className="visual-index">01 <span> / 04</span></div>
          </div>
          <a className="scroll-cue" href="#sobre"><ArrowDown size={15} /> ROLE PARA DESCOBRIR</a>
        </section>

        {/* Resumo pessoal e princípios que orientam meu desenvolvimento. */}
        <section className="about section-wrap section-block" id="sobre">
          <div className="section-heading">
            <span className="section-kicker">01 / QUEM SOU</span>
            <h2>Desenvolvimento com<br /><span>intenção e curiosidade.</span></h2>
          </div>
          <div className="about-grid">
            <div className="about-lead">
              <p className="lead-text">A tecnologia me permite transformar problemas em soluções — e é nesse processo que encontro minha motivação.</p>
              <p>Sou Ricardo Nunes Camargo, desenvolvedor Full Stack em constante evolução. Tenho interesse em criar produtos digitais completos, do desenho da interface à lógica do servidor, buscando sempre equilíbrio entre usabilidade, organização e qualidade técnica.</p>
              <p>Minha formação em desenvolvimento pela Kenzie Academy e a prática em projetos próprios fortalecem uma jornada baseada em aprendizado contínuo, autonomia e construção.</p>
              <a className="text-link" href="https://github.com/ricardocamargo0" target="_blank" rel="noreferrer">Conheça meu GitHub <ArrowUpRight size={16} /></a>
            </div>
            <div className="principles">
              <article className="principle-card">
                <span className="principle-icon"><Code2 size={20} /></span>
                <div><h3>Visão Full Stack</h3><p>Do frontend ao backend, conectando as partes para entregar soluções completas.</p></div>
                <span className="principle-number">01</span>
              </article>
              <article className="principle-card">
                <span className="principle-icon"><Layers3 size={20} /></span>
                <div><h3>Construção consistente</h3><p>Organização, componentes reutilizáveis e atenção aos detalhes em cada etapa.</p></div>
                <span className="principle-number">02</span>
              </article>
              <article className="principle-card">
                <span className="principle-icon"><Sparkles size={20} /></span>
                <div><h3>Aprendizado contínuo</h3><p>Curiosidade para explorar tecnologias e evoluir a cada novo desafio.</p></div>
                <span className="principle-number">03</span>
              </article>
            </div>
          </div>
        </section>

        {/* Lista de tecnologias gerada a partir dos dados importados. */}
        <section className="tech-section section-block" id="tecnologias">
          <div className="section-wrap">
            <div className="section-heading section-heading-row">
              <div><span className="section-kicker">02 / FERRAMENTAS</span><h2>Minha caixa de<br /><span>ferramentas.</span></h2></div>
              <p className="heading-aside">Tecnologias aplicadas na construção dos meus projetos e no meu processo de evolução como desenvolvedor.</p>
            </div>
            <div className="tech-grid">
              {technologies.map((tech, index) => (
                <div className="tech-item" key={tech.name}>
                  <span className="tech-index">{String(index + 1).padStart(2, "0")}</span>
                  <span className="tech-name">{tech.name}</span>
                  <span className="tech-group">{tech.group}</span>
                </div>
              ))}
            </div>
            <p className="tech-note"><Check size={15} /> Stack baseada em tecnologias utilizadas nos projetos apresentados.</p>
          </div>
        </section>

        {/* Os cards são montados percorrendo o array projects. */}
        <section className="projects section-wrap section-block" id="projetos">
          <div className="section-heading section-heading-row">
            <div><span className="section-kicker">03 / TRABALHOS SELECIONADOS</span><h2>Projetos que tiram<br /><span>ideias do papel.</span></h2></div>
            <p className="heading-aside">Cada projeto é uma oportunidade de experimentar, resolver problemas reais e aprimorar minhas habilidades.</p>
          </div>
          <div className="project-list">
            {/* Cada item vira um card com links e detalhes técnicos. */}
            {projects.map((project) => (
              <article className={(project.featured ? "project-card project-featured" : "project-card") + (expandedProject === project.number ? " is-expanded" : "")} key={project.number}>
                <div className="project-number">{project.number}<span> / {String(projects.length).padStart(2, "0")}</span></div>
                <div className="project-main">
                  <p className="project-category">{project.category}</p>
                  <h3>{project.name}</h3>
                  <p className="project-description">{project.description}</p>
                  <div className="project-stack">{project.stack.map((item) => <span key={item}>{item}</span>)}</div>
                  <button className="project-expand-toggle" type="button" aria-expanded={expandedProject === project.number} onClick={() => setExpandedProject(expandedProject === project.number ? null : project.number)}>
                    {expandedProject === project.number ? "Recolher informações" : "Ver detalhes do projeto"}
                    <ArrowDown size={15} />
                  </button>
                  {expandedProject === project.number && <div className="project-details">
                    <div className="project-detail-group">
                      <h4><Code2 size={15} /> Tecnologias e aplicações</h4>
                      <div className="project-detail-list">
                        {project.technologyDetails.map((item) => (
                          <div className="project-detail-item" key={item.name}>
                            <strong>{item.name}</strong>
                            <p>{item.detail}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="project-detail-group security-group">
                      <h4><ShieldCheck size={15} /> Segurança e boas práticas</h4>
                      <ul>
                        {project.securityDetails.map((item) => <li key={item}>{item}</li>)}
                      </ul>
                    </div>
                  </div>}
                </div>
                <div className="project-preview">
                  <div className="project-preview-top"><span><i /> CAPTURA DO PROJETO</span><span>WEB APP</span></div>
                  <a className="project-preview-image-link" href={project.demoHref} target="_blank" rel="noreferrer" aria-label={`Abrir a aplicação ${project.name}`}>
                    <img className="project-preview-image" src={project.previewImage} alt={project.previewAlt} loading="lazy" />
                  </a>
                  <div className="project-preview-footer">
                    <a className="project-link" href={project.href} target="_blank" rel="noreferrer" aria-label={`Ver código do projeto ${project.name} no GitHub`}>
                      <Github size={16} /><span>Ver repositório</span><ArrowUpRight size={15} />
                    </a>
                  </div>
                </div>
                <div className="project-watermark">{project.name === "Retro Arcade" ? "PLAY" : "WALLET"}</div>
              </article>
            ))}
          </div>
          <div className="more-projects"><span>MAIS CÓDIGO, MAIS EXPERIMENTOS.</span><a href="https://github.com/ricardocamargo0?tab=repositories" target="_blank" rel="noreferrer">Ver todos os repositórios <ArrowUpRight size={16} /></a></div>
        </section>

        {/* Formação e trajetória: linha do tempo com etapas importantes. */}
        <section className="journey section-block">
          <div className="section-wrap journey-grid">
            <div className="section-heading"><span className="section-kicker">04 / TRAJETÓRIA</span><h2>Aprender.<br /><span>Praticar. Evoluir.</span></h2></div>
            <div className="journey-content">
              <div className="journey-item"><span className="journey-dot" /><div><span className="journey-label">FORMAÇÃO · JAN/2026 — NOV/2028</span><h3>Análise e Desenvolvimento de Sistemas (ADS)</h3><p>Estácio · Curso superior de tecnologia em andamento, com foco em análise, desenvolvimento e evolução de sistemas.</p></div></div>
              <div className="journey-item"><span className="journey-dot" /><div><span className="journey-label">FORMAÇÃO COMPLEMENTAR</span><h3>Kenzie Academy Brasil</h3><p>Formação em desenvolvimento de software, com foco na construção de aplicações e fundamentos de desenvolvimento web.</p></div></div>
              <div className="journey-item"><span className="journey-dot" /><div><span className="journey-label">PRÁTICA CONTÍNUA</span><h3>Projetos independentes</h3><p>Aplicação dos conhecimentos em produtos próprios, explorando arquitetura, interfaces, APIs, persistência de dados e experiência do usuário.</p></div></div>
            </div>
          </div>
        </section>

        {/* Chamada final para contato e oportunidades profissionais. */}
        <section className="contact section-wrap section-block" id="contato">
          <div className="contact-panel">
            <div className="contact-decoration"><span /><span /><span /></div>
            <span className="section-kicker">05 / PRÓXIMO PASSO</span>
            <h2>Vamos construir<br /><span>algo relevante?</span></h2>
            <p>Estou aberto a oportunidades, conexões e projetos que me desafiem a continuar evoluindo.</p>
            <a className="button button-light" href="https://github.com/ricardocamargo0" target="_blank" rel="noreferrer"><Github size={18} /> Fale comigo pelo GitHub <ArrowUpRight size={17} /></a>
            <span className="contact-signature">RICARDO CAMARGO <span>·</span> DESENVOLVEDOR FULL STACK</span>
          </div>
        </section>
      </main>

      {/* Rodapé com assinatura, ano automático e atalho para o início. */}
      <footer className="site-footer section-wrap">
        <a className="brand footer-brand" href="#inicio"><span className="brand-mark">RC<span>.</span></span></a>
        <p>© {new Date().getFullYear()} Ricardo Camargo. Feito com intenção e código.</p>
        <a href="#inicio" className="back-top">VOLTAR AO TOPO <ArrowUpRight size={14} /></a>
      </footer>
    </>
  );
}

export default App;
