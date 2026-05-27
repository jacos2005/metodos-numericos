export const Derivacion = () => {
  return (
    <main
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
        }}
      >
        <h1
          className="fw-bold"
          style={{
            fontSize: "4rem",
          }}
        >
          Derivación y Cambio Instantáneo
        </h1>

        <p
          className="lead mt-4"
          style={{
            maxWidth: "800px",
            margin: "0 auto",
          }}
        >
          La derivada permite analizar cómo cambia una función
          en un punto específico y es fundamental en cálculo,
          física e ingeniería.
        </p>

        <div className="mt-4">
          <span className="badge bg-light text-primary fs-6 p-3 shadow">
            d/dx (x²) = 2x
          </span>
        </div>
      </div>

      {/* TARJETAS */}
      <div className="row g-4 mb-5">

        {/* CONCEPTO */}
        <div className="col-md-6">
          <div
            className="card border-0 shadow-lg h-100"
            style={{
              borderRadius: "25px",
              transition: "0.3s",
            }}
          >
            <div className="card-body p-4">

              <div className="display-5 mb-3">
                📘
              </div>

              <strong className="text-primary">
                Concepto
              </strong>

              <h3 className="fw-bold mt-2">
                ¿Qué es una derivada?
              </h3>

              <p className="text-secondary mt-3">
                Es la razón de cambio instantánea de una función
                respecto a una variable.
              </p>

              <div className="alert alert-primary mt-4">
                f'(x) = lim(h→0) [f(x+h)-f(x)] / h
              </div>
            </div>
          </div>
        </div>

        {/* APLICACION */}
        <div className="col-md-6">
          <div
            className="card border-0 shadow-lg h-100"
            style={{
              borderRadius: "25px",
              transition: "0.3s",
            }}
          >
            <div className="card-body p-4">

              <div className="display-5 mb-3">
                ⚡
              </div>

              <strong className="text-success">
                Aplicación
              </strong>

              <h3 className="fw-bold mt-2">
                Uso en la vida real
              </h3>

              <p className="text-secondary mt-3">
                Se utiliza para calcular velocidades,
                optimizar procesos y modelar fenómenos físicos.
              </p>

              <div className="alert alert-success mt-4">
                Velocidad = Derivada de la posición
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CONTENIDO */}
      <div className="row justify-content-center">
        <div className="col-lg-10">

          <div
            className="card border-0 shadow-lg"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-5">

              <h2 className="fw-bold text-primary mb-4">
                Conceptos Clave
              </h2>

              <article>

                <h3 className="fw-bold">
                  Ejemplo de derivada
                </h3>

                <p className="text-secondary">
                  Si f(x) = x², su derivada es 2x. Esto indica
                  cómo cambia la función en cada punto.
                </p>

                <div className="alert alert-info mt-3">
                  d/dx (x²) = 2x
                </div>

                <hr className="my-5" />

                <h3 className="fw-bold">
                  Interpretación gráfica
                </h3>

                <p className="text-secondary">
                  La derivada en un punto representa la pendiente
                  de la recta tangente.
                </p>

                <blockquote
                  className="p-4 mt-4"
                  style={{
                    borderLeft: "6px solid #0d6efd",
                    background: "#eef4ff",
                    borderRadius: "10px",
                  }}
                >
                  <p className="mb-0 fw-semibold">
                    La derivada conecta geometría y cambio.
                  </p>
                </blockquote>

                <h3 className="fw-bold mt-5">
                  Reglas básicas
                </h3>

                <div className="row g-3 mt-2">

                  <div className="col-md-6">
                    <div className="alert alert-primary">
                      Regla de la potencia
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="alert alert-success">
                      Regla del producto
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="alert alert-warning">
                      Regla del cociente
                    </div>
                  </div>

                  <div className="col-md-6">
                    <div className="alert alert-danger">
                      Regla de la cadena
                    </div>
                  </div>

                </div>

              </article>
            </div>
          </div>
        </div>
      </div>

      {/* RECURSOS */}
      <div className="mt-5">

        <h2 className="fw-bold text-center mb-5 text-dark">
          Recursos Recomendados
        </h2>

        <div className="row g-4">

          {/* YOUTUBE */}
          <div className="col-md-6 col-lg-3">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "20px",
              }}
            >
              <img
                src="https://img.youtube.com/vi/WUvTyaaNkzM/0.jpg"
                className="card-img-top"
                style={{
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h5 className="fw-bold">
                  Video explicativo
                </h5>

                <p className="text-secondary">
                  Aprende derivadas desde cero.
                </p>

                <a
                  href="https://www.youtube.com/watch?v=WUvTyaaNkzM"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary w-100"
                >
                  Ver video
                </a>
              </div>
            </div>
          </div>

          {/* DESMOS */}
          <div className="col-md-6 col-lg-3">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "20px",
              }}
            >
              <img
                src="src/assets/img/grafina.png"
                className="card-img-top"
                style={{
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h5 className="fw-bold">
                  Desmos
                </h5>

                <p className="text-secondary">
                  Visualiza derivadas en tiempo real.
                </p>

                <a
                  href="https://www.desmos.com/calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success w-100"
                >
                  Ir a Desmos
                </a>
              </div>
            </div>
          </div>

          {/* SYMBOLAB */}
          <div className="col-md-6 col-lg-3">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "20px",
              }}
            >
              <img
                src="src/assets/img/tabla.png"
                className="card-img-top"
                style={{
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h5 className="fw-bold">
                  Symbolab
                </h5>

                <p className="text-secondary">
                  Resuelve derivadas paso a paso.
                </p>

                <a
                  href="https://www.symbolab.com/solver/derivative-calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-warning w-100"
                >
                  Ir a Symbolab
                </a>
              </div>
            </div>
          </div>

          {/* KHAN */}
          <div className="col-md-6 col-lg-3">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "20px",
              }}
            >
              <img
                src="https://cdn.kastatic.org/images/khan-logo-dark-background.png"
                className="card-img-top"
                style={{
                  height: "200px",
                  objectFit: "cover",
                }}
              />

              <div className="card-body">

                <h5 className="fw-bold">
                  Khan Academy
                </h5>

                <p className="text-secondary">
                  Curso completo de derivadas.
                </p>

                <a
                  href="https://es.khanacademy.org/math/differential-calculus"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-dark w-100"
                >
                  Ir al curso
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>

      {/* EFECTO HOVER */}
      <style>{`
        .card:hover{
          transform: translateY(-10px);
        }
      `}</style>
    </main>
  );
};