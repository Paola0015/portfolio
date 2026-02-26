function App() {

  const scrollToProjects = () => {
    const section = document.getElementById("projects")
    section.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <div className="container">

        <p className="code-line">
          <span className="comment">// Portfolio</span>
        </p>
        <h1 className="title">
  <span className="keyword">const</span> PaolaVenturini =
  <span className="string"> "Full Stack & Mobile Developer"</span>
</h1>

<p className="description">
  Desarrollo aplicaciones web y móviles modernas para empresas y negocios.
  Combino diseño, funcionalidad y tecnología para crear soluciones reales.
</p>

        

        <div className="tech">
          <span>React</span>
          <span>Node.js</span>
          <span>Python</span>
          <span>Angular</span>
          <span>PostgreSQL</span>
          <span>MySQL</span>
          <span>TypeScript</span>
          <span>React Native</span>
          <span>Bootstrap</span>
        </div>

        <button className="btn" onClick={scrollToProjects}>
          Ver Proyectos
        </button>

      </div>

      <section id="projects" className="projects">
        <h2 className="section-title">Proyectos</h2>

        <div className="project-card">
          <h3>App de Gestión</h3>
          <p>Aplicación CRUD desarrollada con React y Node.js.</p>
          <div className="project-buttons">
            <a href="https://github.com/Paola0015" target="_blank" rel="noreferrer">Código</a>
          </div>
        </div>

        <div className="project-card">
          <h3>API REST</h3>
          <p>Backend con Express y base de datos PostgreSQL.</p>
          <div className="project-buttons">
            <a href="https://github.com/Paola0015" target="_blank" rel="noreferrer">Código</a>
          </div>
        </div>
      </section>

      <section className="contact">
        <h2 className="section-title">Contacto</h2>

        <div className="contact-links">
          <a href="mailto:paonadre225@gmail.com">Email 1</a>
          <a href="mailto:paoandre2255@gmail.com">Email 2</a>
          <a href="https://github.com/Paola0015" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/paola-venturini-2b002b220/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Paola Venturini
      </footer>

    </>
  )
}

export default App