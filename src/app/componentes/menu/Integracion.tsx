export const Integracion = () => {
  return (
    <div
      className="container-fluid py-5"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(to right, #eef2ff, #f8f9ff)",
      }}
    >
      {/* HERO */}
      <div className="text-center mb-5">
        <h1
          className="fw-bold"
          style={{
            fontSize: "4rem",
            color: "#2563eb",
          }}
        >
          ∫ Integración Matemática
        </h1>

        <p className="lead text-secondary mx-auto" style={{ maxWidth: "750px" }}>
          Explora el fascinante mundo de las integrales, comprende áreas bajo la curva y domina técnicas fundamentales
          del cálculo integral.
        </p>

        <div className="mt-4">
          <span className="badge bg-primary fs-5 p-3 shadow">∫ f(x) dx</span>
        </div>
      </div>

      {/* TARJETAS PRINCIPALES */}
      <div className="row justify-content-center g-4">
        {/* CARD 1 */}
        <div className="col-lg-3 col-md-6">
          <div
            className="card border-0 shadow-lg h-100"
            style={{
              borderRadius: "25px",
              transition: "0.3s",
            }}
          >
            <div className="card-body p-4 text-center">
              <div className="display-3 mb-3">📘</div>

              <h3 className="fw-bold text-success">Integrales Básicas</h3>

             

              <div className="progress mt-4" style={{ height: "10px" }}>
                <div className="progress-bar bg-success" style={{ width: "75%" }}></div>
              </div>

              <small className="text-muted">Nivel básico</small>
                 <p className="text-muted">
                Aprende antiderivadas y reglas básicas
                de integración.
              </p>

              <a
                href="https://www.youtube.com/results?search_query=integrales+indefinidas"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success"
              >
                Explorar
              </a>
            </div>
          </div>
        </div>

        {/* CARD 2 */}
        <div className="col-lg-3 col-md-6">
          <div
            className="card border-0 shadow-lg h-100"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-4 text-center">
              <div className="display-3 mb-3">📈</div>

              <h3 className="fw-bold text-danger">Área Bajo la Curva</h3>

             

              <div className="progress mt-4" style={{ height: "10px" }}>
                <div className="progress-bar bg-danger" style={{ width: "60%" }}></div>
              </div>

              <small className="text-muted">Nivel intermedio</small>
                 <p className="text-muted">
                Calcula áreas bajo la curva usando
                límites de integración.
              </p>

              <a
                href="https://www.symbolab.com/solver/integral-calculator"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-danger"
              >
                Resolver
              </a>
            </div>
          </div>
        </div>

        {/* CARD 3 */}
        <div className="col-lg-3 col-md-6">
          <div
            className="card border-0 shadow-lg h-100"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-4 text-center">
              <div className="display-3 mb-3">🧠</div>

              <h3 className="fw-bold text-warning">Técnicas Avanzadas</h3>


              <div className="progress mt-4" style={{ height: "10px" }}>
                <div className="progress-bar bg-warning" style={{ width: "45%" }}></div>
              </div>

              <small className="text-muted">Nivel avanzado</small>
              <p className="text-muted">Sustitución, integración por partes y fracciones parciales.</p>

              <a
                href="https://es.khanacademy.org/math/integral-calculus"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-warning"
              >
                Aprender
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* SECCIÓN INTERACTIVA */}
      <div className="container mt-5">
        <div
          className="p-5 shadow-lg"
          style={{
            borderRadius: "30px",
            background: "white",
          }}
        >
          <div className="row align-items-center">
            <div className="col-lg-6">
              <h2 className="fw-bold mb-4 text-primary">¿Por qué es importante la integración?</h2>

              <p className="text-secondary fs-5">
                La integración permite modelar fenómenos físicos, calcular áreas, volúmenes y resolver problemas
                complejos en ingeniería y ciencia.
              </p>

              <ul className="list-group list-group-flush mt-4">
                <li className="list-group-item">✅ Aplicaciones en física</li>

                <li className="list-group-item">✅ Modelado matemático</li>

                <li className="list-group-item">✅ Inteligencia artificial</li>

                <li className="list-group-item">✅ Optimización de sistemas</li>
              </ul>
            </div>

            <div className="col-lg-6 text-center">
              <div
                className="shadow mx-auto d-flex align-items-center justify-content-center"
                style={{
                  width: "300px",
                  height: "300px",
                  borderRadius: "50%",
                  background: "linear-gradient(135deg, #2563eb, #7c3aed)",
                  color: "white",
                  fontSize: "3rem",
                  fontWeight: "bold",
                }}
              >
                ∫
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER VISUAL */}
      <div className="text-center mt-5">
        <h4 className="fw-bold text-dark">Mathesis © 2026</h4>

        <p className="text-muted">Plataforma interactiva para el aprendizaje matemático</p>
      </div>
    </div>
  );
};
