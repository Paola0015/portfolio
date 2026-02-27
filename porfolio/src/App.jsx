function App() {

  const scrollToProjects = () => {
    const section = document.getElementById("projects")
    section.scrollIntoView({ behavior: "smooth" })
  }

  const scrollToContact = () => {
    const section = document.getElementById("contact")
    section.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <>
      <div className="container">

        <p className="comment">// Portfolio Profesional</p>

        <h1 className="main-title">
          Desarrollo aplicaciones web y móviles que transforman ideas en productos reales.
        </h1>

        <p className="subtitle">
          Full Stack & Mobile Developer · React · Node.js · TypeScript · Python
        </p>

        <div className="hero-buttons">
          <button className="btn-primary" onClick={scrollToProjects}>
            Ver Proyectos
          </button>
          <button className="btn-secondary" onClick={scrollToContact}>
            Trabajemos juntos
          </button>
        </div>

      </div>

      {/* PRODUCTO DESTACADO */}
      <section className="projects">
        <h2 className="section-title">Producto Destacado</h2>

        <div className="project-card">
          <h3>Sistema CRM / Gestión de Servicios</h3>
          <p>
            Plataforma integral para empresas de servicios técnicos que permite
            gestionar clientes, reclamos, tickets, asignación de técnicos,
            control de stock y métricas ejecutivas en tiempo real.
          </p>

          <p>
            Incluye autenticación por roles (Administrador, Técnico, Cliente),
            trazabilidad completa de atención y panel ejecutivo con indicadores.
          </p>

          <div className="contact-links">
            <a href="https://github.com/Paola0015/assistant-remote" target="_blank" rel="noreferrer">
              Ver Código
            </a>
            <a href="#" target="_blank" rel="noreferrer">
              Ver Demo (hacer video captura de pantalla o subirlo a youtbe ver como puta lo hago y tengo que poner el kink )
            </a>
          </div>
        </div>
      </section>

      {/* OTROS PROYECTOS */}
      <section id="projects" className="projects">
        <h2 className="section-title">Otros Proyectos</h2>

        <div className="project-card">
          <h3>PadelGo — App Móvil</h3>
          <p>
            Aplicación móvil desarrollada con React Native y Expo que permite
            reservar canchas de pádel, visualizar disponibilidad,
            gestionar perfil y simular pagos.
          </p>

          <div className="contact-links">
            <a href="https://github.com/Paola0015/PadelGo" target="_blank" rel="noreferrer">
              Ver Código
            </a>
          </div>
        </div>

        <div className="project-card">
          <h3>API Gestión de Vehículos</h3>
          <p>
            API REST desarrollada con Node.js y Express para la gestión
            de vehículos y reclamos, con autenticación JWT y control de roles.
          </p>

          <div className="contact-links">
            <a href="https://github.com/Paola0015/api-gestion-vehiculos" target="_blank" rel="noreferrer">
              Ver Código
            </a>
          </div>
        </div>

      </section>

      <section className="about">
        <h2 className="section-title">Sobre mí</h2>
        <p>
          Soy desarrolladora Full Stack formada académicamente,
          con experiencia en frontend, backend y desarrollo móvil.
          Me enfoco en crear soluciones escalables, funcionales y bien estructuradas,
          combinando lógica, diseño y tecnología para resolver problemas reales.
        </p>
      </section>

      <section id="contact" className="contact">
        <h2 className="section-title">Contacto</h2>
        <p>¿Tenés una idea o proyecto en mente? Hablemos.</p>

        <div className="contact-links">
          <a href="mailto:paonadre225@gmail.com">Email</a>
          <a href="https://github.com/Paola0015" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/paola-venturini-2b002b220/" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </section>

      <footer className="footer">
        © {new Date().getFullYear()} Paola Venturini · Full Stack Developer
      </footer>
    </>
  )
}

export default App