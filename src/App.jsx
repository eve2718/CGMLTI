import './App.css'

function App() {
  return (
    <div className="layout">

      {/* ENCABEZADO CON CURVA ROSADA */}
      <header className="header pink-wave">
        <div className="brand">
          <div className="logo-blob-pink">SENA</div>
          <div>
            <h1 className="title">Centro de Gestión de Mercados, Logística y Tecnología</h1>
            <p className="subtitle">
              Innovación educativa con enfoque humano y compromiso social.
            </p>
          </div>
        </div>

        <nav className="nav">
          <a href="#inicio">Inicio</a>
          <a href="#programas">Programas</a>
          <a href="#servicios">Servicios</a>
          <a href="#contacto">Contacto</a>
        </nav>
      </header>

      {/* CONTENIDO */}
      <main>

        {/* HERO BURBUJA ROSADA */}
        <section id="inicio" className="hero bubble-bg">
          <div className="hero-text">
            <h2>Formación con impacto para el futuro</h2>
            <p>
              En nuestro centro formamos talento integral que fortalece la productividad y
              competitividad del país. A través de proyectos reales, la ciencia, la
              tecnología y la innovación se transforman en oportunidades laborales.
            </p>
            <p className="extra">
              Trabajamos junto a sectores empresariales, impulsando experiencias que
              permiten al aprendiz desarrollarse profesionalmente desde el primer día.
            </p>
            <div className="hero-buttons">
              <a className="btn-pink" href="#programas">Ver programas</a>
              <a className="btn-outline-pink" href="#servicios">Servicios empresariales</a>
            </div>
          </div>
          <div className="pink-bubble-shape" aria-hidden="true"></div>
        </section>

        {/* PROGRAMAS */}
        <section id="programas" className="programs soft-curve">
          <h3>Programas Destacados</h3>
          <p className="section-text">
            Diseñados para responder a las necesidades reales del mercado. Nuestros egresados
            adquieren competencias técnicas y humanas que los preparan para liderar procesos
            estratégicos en empresas nacionales e internacionales.
          </p>

          <div className="program-grid">
            <article className="program-card rose-card">
              <span className="icon">📦</span>
              <h4>Logística y Distribución</h4>
              <p>
                Organización, planeación, transporte y gestión de inventarios orientada al
                abastecimiento eficiente del sector productivo.
              </p>
            </article>

            <article className="program-card rose-card">
              <span className="icon">📊</span>
              <h4>Gestión de Mercados</h4>
              <p>
                Estrategias comerciales, análisis de consumidores y estudios de mercado para
                posicionar marcas y fortalecer la competitividad.
              </p>
            </article>

            <article className="program-card rose-card">
              <span className="icon">💻</span>
              <h4>Tecnología Aplicada</h4>
              <p>
                Automatización, software, herramientas digitales y computación aplicada a
                procesos empresariales eficientes e innovadores.
              </p>
            </article>
          </div>
        </section>

        {/* SERVICIOS */}
        <section id="servicios" className="services diagonal-rose">
          <h3>Servicios Empresariales</h3>
          <p>
            Trabajamos en articulación con empresas para actualizar y fortalecer el talento humano
            en el país, mediante procesos formativos dinámicos y asesoría especializada.
          </p>
          <ul>
            <li>Asesorías técnicas con instructores expertos</li>
            <li>Laboratorios de simulación profesional</li>
            <li>Vinculación para prácticas y contratación</li>
            <li>Formación a la medida de la empresa</li>
          </ul>
        </section>

        {/* CONTACTO CON CÍRCULOS ROSAS */}
        <section id="contacto" className="contact circle-dots">
          <h3>Contacto</h3>
          <p>Dirección: Carrera X #Y - Ciudad — Colombia</p>
          <p>Teléfono: (000) 000-0000 • Correo: centro@example.com</p>
          <p>Horario: Lunes a Viernes de 8:00 a.m a 5:00 p.m</p>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer pink-curve-top">
        <p>© {new Date().getFullYear()} SENA — Centro de Gestión de Mercados, Logística y Tecnología</p>
      </footer>
    </div>
  )
}

export default App
