export const Metodosnumericos = () => {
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
          background: "linear-gradient(135deg, #0f172a, #2563eb)",
          color: "white",
        }}
      >
        <h1
          className="fw-bold"
          style={{
            fontSize: "4rem",
          }}
        >
          Métodos Numéricos
        </h1>

        <p
          className="lead mt-4"
          style={{
            maxWidth: "850px",
            margin: "0 auto",
          }}
        >
          Los métodos numéricos permiten resolver problemas
          matemáticos complejos mediante aproximaciones y algoritmos computacionales.
        </p>

        <div className="mt-4">
          <span className="badge bg-light text-primary fs-6 p-3 shadow">
            f(x) = 0
          </span>
        </div>
      </div>

      {/* TARJETAS */}
      <div className="row g-4 mb-5">

        {/* BISECCION */}
        <div className="col-lg-4">
          <div
            className="card border-0 shadow-lg h-100"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-4">

              <div className="display-5 mb-3">
                🔍
              </div>

              <h2 className="fw-bold text-primary">
                Método de Bisección
              </h2>

              <p className="text-secondary mt-3">
                Técnica para encontrar raíces dividiendo intervalos
                repetidamente.
              </p>

              <div className="alert alert-primary mt-4">
                c = (a+b)/2
              </div>

              <a
                href="https://www.youtube.com/results?search_query=metodo+de+biseccion"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary w-100 mt-3"
              >
                Aprender Bisección
              </a>

            </div>
          </div>
        </div>

        {/* NEWTON */}
        <div className="col-lg-4">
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
                Newton-Raphson
              </h2>

              <p className="text-secondary mt-3">
                Método rápido basado en derivadas para aproximar raíces.
              </p>

              <div className="alert alert-success mt-4">
                xₙ₊₁ = xₙ - f(x)/f'(x)
              </div>

              <a
                href="https://www.youtube.com/results?search_query=newton+raphson"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-success w-100 mt-3"
              >
                Estudiar Newton
              </a>

            </div>
          </div>
        </div>

        {/* EULER */}
        <div className="col-lg-4">
          <div
            className="card border-0 shadow-lg h-100"
            style={{
              borderRadius: "25px",
            }}
          >
            <div className="card-body p-4">

              <div className="display-5 mb-3">
                📈
              </div>

              <h2 className="fw-bold text-danger">
                Método de Euler
              </h2>

              <p className="text-secondary mt-3">
                Aproxima soluciones de ecuaciones diferenciales paso a paso.
              </p>

              <div className="alert alert-danger mt-4">
                yₙ₊₁ = yₙ + h f(x,y)
              </div>

              <a
                href="https://www.youtube.com/results?search_query=metodo+de+euler"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-danger w-100 mt-3"
              >
                Ver Método de Euler
              </a>

            </div>
          </div>
        </div>

      </div>

      {/* SECCION CENTRAL */}
      <div
        className="card border-0 shadow-lg mb-5"
        style={{
          borderRadius: "30px",
        }}
      >
        <div className="card-body p-5">

          <h2 className="fw-bold text-primary mb-4">
            ¿Por qué son importantes?
          </h2>

          <p
            className="text-secondary"
            style={{
              lineHeight: "1.9",
              fontSize: "1.1rem",
            }}
          >
            Los métodos numéricos son fundamentales en ingeniería,
            inteligencia artificial, física y simulaciones computacionales.
            Muchos problemas reales no pueden resolverse de forma exacta,
            por lo que se utilizan aproximaciones numéricas.
          </p>

          <div className="row g-4 mt-4">

            <div className="col-md-3">
              <div className="alert alert-primary h-100">
                Ingeniería
              </div>
            </div>

            <div className="col-md-3">
              <div className="alert alert-success h-100">
                Inteligencia Artificial
              </div>
            </div>

            <div className="col-md-3">
              <div className="alert alert-warning h-100">
                Simulación Física
              </div>
            </div>

            <div className="col-md-3">
              <div className="alert alert-danger h-100">
                Ciencia de Datos
              </div>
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
          <div className="col-md-4">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "20px",
              }}
            >
              <div className="card-body p-4 text-center">

                <div className="display-4 mb-3">
                  🎥
                </div>

                <h4 className="fw-bold">
                  YouTube
                </h4>

                <p className="text-secondary">
                  Aprende métodos numéricos desde cero.
                </p>

                <a
                  href="https://www.youtube.com/results?search_query=metodos+numericos"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-danger w-100"
                >
                  Ver Videos
                </a>

              </div>
            </div>
          </div>

          {/* SYMBOLAB */}
          <div className="col-md-4">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "20px",
              }}
            >
              <div className="card-body p-4 text-center">

                <div className="display-4 mb-3">
                  🧮
                </div>

                <h4 className="fw-bold">
                  Symbolab
                </h4>

                <p className="text-secondary">
                  Calculadora matemática paso a paso.
                </p>

                <a
                  href="https://www.symbolab.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-warning w-100"
                >
                  Ir a Symbolab
                </a>

              </div>
            </div>
          </div>

          {/* DESMOS */}
          <div className="col-md-4">
            <div
              className="card border-0 shadow-lg h-100"
              style={{
                borderRadius: "20px",
              }}
            >
              <div className="card-body p-4 text-center">

                <div className="display-4 mb-3">
                  📊
                </div>

                <h4 className="fw-bold">
                  Desmos
                </h4>

                <p className="text-secondary">
                  Visualiza funciones y aproximaciones gráficas.
                </p>

                <a
                  href="https://www.desmos.com/calculator"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-success w-100"
                >
                  Abrir Desmos
                </a>

              </div>
            </div>
          </div>

        </div>
      </div>

      {/* HOVER */}
      <style>{`
        .card:hover{
          transform: translateY(-10px);
          transition: 0.3s;
        }
      `}</style>

    </main>
  );
};
