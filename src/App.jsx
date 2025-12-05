import "./styles/main.css";

function App() {
  return (
    <>
      {/* HEADER */}
      <header className="header">
        <nav className="nav">
          <h1 className="logo">FitTracker</h1>

          <ul className="nav-links">
            <li>
              <a href="#">Inicio</a>
            </li>
            <li>
              <a href="#">Rutinas</a>
            </li>
            <li>
              <a href="#">Progreso</a>
            </li>
            <li>
              <a href="#">Perfil</a>
            </li>
          </ul>
        </nav>
      </header>

      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <h2>Gestiona tus rutinas como un profesional</h2>
          <p>Planifica, controla y mejora tu rendimiento físico día a día.</p>
          <button className="btn-primary">Comenzar</button>
        </div>

        <div className="hero-image">
          <img src="src/assets/images/hero.png" alt="Entrenamiento" />
        </div>
      </section>

      {/* CARDS */}
      <section className="workouts">
        <h2>Rutinas Populares</h2>

        <div className="cards-container">
          <article className="card">
            <img src="src/assets/images/card1.png" alt="" />
            <h3>Piernas Intensas</h3>
            <p>40 minutos • Intermedio</p>
          </article>

          <article className="card">
            <img src="src/assets/images/card2.png" alt="" />
            <h3>Quemar Grasa</h3>
            <p>25 minutos • Principiante</p>
          </article>

          <article className="card">
            <img src="src/assets/images/card3.png" alt="" />
            <h3>Full Body</h3>
            <p>50 minutos • Avanzado</p>
          </article>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <p>FitTracker © 2025 – Todos los derechos reservados</p>
      </footer>
    </>
  );
}

export default App;
