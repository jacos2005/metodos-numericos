export const Ecuacionesdiferenciales = () => {
  return (
    <>
      <section
        className="container-fluid py-5"
        style={{
          background: "linear-gradient(to right, #eef2ff, #f8f9ff)",
          minHeight: "100vh",
        }}
      >
        {/* HERO */}
        <div
          className="text-center mb-5 p-5 shadow-lg"
          style={{
            borderRadius: "30px",
            background: "linear-gradient(135deg, #0f172a, #6610f2)",
            color: "white",
            maxWidth: "1200px",
            margin: "0 auto",
          }}
        >
          <h1
            className="fw-bold"
            style={{
              fontSize: "4rem",
            }}
          >
            Ecuaciones Diferenciales
          </h1>

          <p
            className="lead mt-4"
            style={{
              maxWidth: "850px",
              margin: "0 auto",
            }}
          >
            Las ecuaciones diferenciales permiten modelar fenómenos
            físicos, biológicos y matemáticos mediante relaciones
            entre funciones y sus derivadas.
          </p>

          <div className="mt-4">
            <span className="badge bg-light text-primary fs-6 p-3 shadow">
              y' = ky
            </span>
          </div>
        </div>

        {/* CONTENIDO */}
        <div className="container">

          {/* CONCEPTOS */}
          <div className="row g-4 mb-5">

            <div className="col-lg-6">
              <div
                className="card border-0 shadow-lg h-100"
                style={{
                  borderRadius: "25px",
                }}
              >
                <div className="card-body p-4">

                  <div className="display-5 mb-3">
                    📘
                  </div>

                  <h2 className="fw-bold text-primary">
                    Conceptos Básicos
                  </h2>

                  <ul
                    className="mt-4"
                    style={{
                      lineHeight: "1.9",
                      color: "#444",
                    }}
                  >
                    <li>
                      <strong>EDO:</strong> funciones de una sola variable.
                    </li>

                    <li>
                      <strong>EDP:</strong> funciones de varias variables.
                    </li>

                    <li>
                      <strong>Orden:</strong> derivada más alta presente.
                    </li>

                    <li>
                      <strong>Solución general:</strong> conjunto de soluciones posibles.
                    </li>

                    <li>
                      <strong>Condiciones iniciales:</strong> permiten hallar soluciones particulares.
                    </li>
                  </ul>

                </div>
              </div>
            </div>

            {/* EJEMPLOS */}
            <div className="col-lg-6">
              <div
                className="card border-0 shadow-lg h-100"
                style={{
                  borderRadius: "25px",
                }}
              >
                <div className="card-body p-4">

                  <div className="display-5 mb-3">
                    ⚡
                  </div>

                  <h2 className="fw-bold text-success">
                    Ejemplos Simples
                  </h2>

                  <div className="alert alert-primary mt-4">
                    y' = ky
                  </div>

                  <p className="text-secondary">
                    Modelo de crecimiento o decaimiento exponencial.
                  </p>

                  <div className="alert alert-success mt-4">
                    y'' + ω²y = 0
                  </div>

                  <p className="text-secondary">
                    Describe oscilaciones armónicas como péndulos.
                  </p>

                </div>
              </div>
            </div>

          </div>

          {/* TEMAS AVANZADOS */}
          <div
            className="card border-0 shadow-lg mb-5"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-5">

              <h2 className="fw-bold text-primary mb-5">
                Temas Avanzados
              </h2>

              <div className="row g-4">

                <div className="col-md-4">
                  <div
                    className="p-4 h-100"
                    style={{
                      background: "#eef4ff",
                      borderRadius: "20px",
                    }}
                  >
                    <h4 className="fw-bold text-primary">
                      Series de Potencias
                    </h4>

                    <p className="text-secondary mt-3">
                      Aproximación de soluciones mediante desarrollos en series.
                    </p>
                  </div>
                </div>

                <div className="col-md-4">
                  <div
                    className="p-4 h-100"
                    style={{
                      background: "#f5f3ff",
                      borderRadius: "20px",
                    }}
                  >
                    <h4 className="fw-bold text-primary">
                      Sistemas Caóticos
                    </h4>

                    <p className="text-secondary mt-3">
                      Estudio de ecuaciones no lineales y comportamientos impredecibles.
                    </p>
                  </div>
                </div>

                <div className="col-md-4">
                  <div
                    className="p-4 h-100"
                    style={{
                      background: "#ecfeff",
                      borderRadius: "20px",
                    }}
                  >
                    <h4 className="fw-bold text-primary">
                      Derivadas Parciales
                    </h4>

                    <p className="text-secondary mt-3">
                      Modelan fenómenos físicos en espacio y tiempo.
                    </p>
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* APLICACIONES */}
          <div
            className="card border-0 shadow-lg mb-5"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-5">

              <h2 className="fw-bold text-primary mb-4">
                Aplicaciones Prácticas
              </h2>

              <div className="row g-4">

                <div className="col-md-3">
                  <div className="alert alert-primary h-100">
                    <strong>Biología</strong>
                    <br />
                    Dinámica poblacional y enfermedades.
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="alert alert-success h-100">
                    <strong>Física</strong>
                    <br />
                    Movimiento y termodinámica.
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="alert alert-warning h-100">
                    <strong>Química</strong>
                    <br />
                    Cinética de reacciones.
                  </div>
                </div>

                <div className="col-md-3">
                  <div className="alert alert-danger h-100">
                    <strong>Economía</strong>
                    <br />
                    Modelos financieros y crecimiento.
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* EJERCICIOS */}
          <div
            className="card border-0 shadow-lg mb-5"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-5">

              <h2 className="fw-bold text-primary mb-4">
                Ejercicios Propuestos
              </h2>

              <ol
                style={{
                  lineHeight: "2",
                  color: "#444",
                }}
              >
                <li>
                  Resolver y' = 3y con y(0)=5
                </li>

                <li>
                  Hallar la solución general de y'' - 4y' + 4y = 0
                </li>

                <li>
                  Analizar y' = y² - 4
                </li>

                <li>
                  Resolver xy' = y por separación de variables
                </li>
              </ol>

            </div>
          </div>

          {/* GLOSARIO */}
          <div
            className="card border-0 shadow-lg mb-5"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-5">

              <h2 className="fw-bold text-primary mb-4">
                Glosario
              </h2>

              <div className="row g-4">

                <div className="col-md-6">
                  <div className="alert alert-light shadow-sm">
                    <strong>Derivada:</strong>
                    <br />
                    Cambio instantáneo de una función.
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="alert alert-light shadow-sm">
                    <strong>Condición inicial:</strong>
                    <br />
                    Valor específico para hallar soluciones particulares.
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="alert alert-light shadow-sm">
                    <strong>Orden:</strong>
                    <br />
                    Mayor derivada de la ecuación.
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="alert alert-light shadow-sm">
                    <strong>Linealidad:</strong>
                    <br />
                    Determina si la ecuación es lineal o no.
                  </div>
                </div>

              </div>
            </div>
          </div>

          {/* RECURSOS */}
          <div
            className="text-center p-5 shadow-lg"
            style={{
              borderRadius: "25px",
              background: "white",
            }}
          >
            <h2 className="fw-bold text-primary mb-4">
              Recursos Recomendados
            </h2>

            <p
              className="text-secondary mb-4"
              style={{
                maxWidth: "700px",
                margin: "0 auto",
              }}
            >
              Explora estos recursos para seguir aprendiendo
              ecuaciones diferenciales y practicar ejercicios.
            </p>

            <div className="d-flex flex-wrap justify-content-center gap-3">

              <a
                href="https://ocw.mit.edu/courses/mathematics/18-03-differential-equations-spring-2010/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-lg"
              >
                Curso MIT
              </a>

              <a
                href="https://es.khanacademy.org/math/differential-equations"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-dark btn-lg"
              >
                Khan Academy
              </a>

              <a
                href="https://www.symbolab.com/solver/differential-equation-calculator"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success btn-lg"
              >
                Symbolab
              </a>

            </div>
          </div>

        </div>

        {/* EFECTO HOVER */}
        <style>{`
          .card:hover{
            transform: translateY(-10px);
            transition: 0.3s;
          }
        `}</style>

      </section>
    </>
  );
};