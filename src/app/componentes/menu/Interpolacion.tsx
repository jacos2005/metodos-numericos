export const Interpolacion = () => {
  return (
    <div
      className="container-fluid py-5"
      style={{
        minHeight: "100vh",
        background: "#f8fafc",
      }}
    >
      {/* HEADER */}
      <div className="row align-items-center mb-5">
        <div className="col-lg-6">
          <span className="badge bg-success mb-3 p-2">Métodos Numéricos</span>

          <h1
            className="fw-bold"
            style={{
              fontSize: "4rem",
              color: "#0f172a",
            }}
          >
            Interpolación
          </h1>

          <p className="lead text-secondary">
            Estima valores desconocidos utilizando datos conocidos mediante algoritmos matemáticos.
          </p>

          <div className="d-flex gap-3 mt-4">
            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-success fw-bold">95%</h3>
              <small>Precisión</small>
            </div>

            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-primary fw-bold">3</h3>
              <small>Métodos</small>
            </div>

            <div className="card border-0 shadow-sm p-3">
              <h3 className="text-dark fw-bold">f(x)</h3>
              <small>Funciones</small>
            </div>
          </div>
        </div>

        {/* PANEL DERECHO */}
        <div className="col-lg-6">
          <div
            className="shadow-lg p-4"
            style={{
              borderRadius: "25px",
              background: "#0f172a",
              color: "white",
            }}
          >
            <h4 className="mb-4">Tabla de valores</h4>

            <table className="table table-dark table-bordered text-center">
              <thead>
                <tr>
                  <th>x</th>
                  <th>f(x)</th>
                </tr>
              </thead>

              <tbody>
                <tr>
                  <td>1</td>
                  <td>2</td>
                </tr>

                <tr>
                  <td>2</td>
                  <td>4</td>
                </tr>

                <tr>
                  <td>3</td>
                  <td>8</td>
                </tr>

                <tr>
                  <td>4</td>
                  <td>16</td>
                </tr>
              </tbody>
            </table>

            <div className="progress mt-4" style={{ height: "12px" }}>
              <div className="progress-bar bg-success" style={{ width: "80%" }}></div>
            </div>
          </div>
        </div>
      </div>

      {/* MÉTODOS */}
      <div className="row g-4">
        {/* BLOQUE */}
        <div className="col-lg-4">
          <div
            className="p-4 shadow-sm h-100"
            style={{
              borderRadius: "20px",
              background: "white",
              borderLeft: "8px solid #22c55e",
            }}
          >
            <h2 className="fw-bold text-success">Interpolación Lineal</h2>

            <p className="text-secondary mt-3">Usa dos puntos para estimar valores mediante una línea recta.</p>

            <div className="alert alert-success mt-4">y = y₀ + (x - x₀)</div>

            
            <a
              href="https://www.youtube.com/results?search_query=interpolacion+lineal"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-success"
            >
              Ver explicación
            </a>
          </div>
        </div>
        {/* BLOQUE */}
<div className="col-lg-4">

  <div
    className="p-4 shadow-sm h-100"
    style={{
      borderRadius: "20px",
      background: "white",
      borderLeft: "8px solid #2563eb",
    }}
  >

    <h2 className="fw-bold text-primary">
      Lagrange
    </h2>

    <p className="text-secondary mt-3">
      Construye polinomios usando múltiples puntos conocidos.
    </p>

    <div className="alert alert-primary mt-4">
      L(x)
    </div>

    <a
      href="https://www.youtube.com/results?search_query=polinomio+de+lagrange"
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-primary"
    >
      Aprender método
    </a>

  </div>

</div>

       {/* BLOQUE */}
<div className="col-lg-4">
  <div
    className="p-4 shadow-sm h-100"
    style={{
      borderRadius: "20px",
      background: "white",
      borderLeft: "8px solid #0f172a",
    }}
  >
    <h2 className="fw-bold text-dark">
      Newton
    </h2>

    <p className="text-secondary mt-3">
      Método eficiente basado en diferencias divididas.
    </p>

    <div className="alert alert-dark mt-4">
      P(x)
    </div>

    <a
      href="https://www.youtube.com/results?search_query=interpolacion+de+newton"
      target="_blank"
      rel="noopener noreferrer"
      className="btn btn-dark"
    >
      Estudiar Newton
    </a>

  </div>
</div>
</div>
</div>
  );
};
