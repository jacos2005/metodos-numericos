export const Derivacion = () => {
  return (
    <main className="container py-5">
      {/* Encabezado */}
      <div
        className=".bg-body-secondary {
  background: linear-gradient(135deg, #0d6efd, #6610f2) !important;
  color: white;
}"
      >
        <div className="col-lg-6 px-0">
          <h1 className="display-4 fst-italic">Derivación y cambio instantáneo</h1>
          <p className="lead my-3">La derivada permite analizar cómo cambia una función en un punto específico.</p>
        </div>
      </div>

      {/* Tarjetas */}
      <div className="row mb-4">
        <div className="col-md-6">
          <div className="row g-0 border rounded overflow-hidden shadow-sm h-100">
            <div className="col p-4 d-flex flex-column">
              <strong className="text-primary-emphasis">Concepto</strong>
              <h3>¿Qué es una derivada?</h3>
              <p>Es la razón de cambio instantánea de una función respecto a una variable.</p>
            </div>
          </div>
        </div>

        <div className="col-md-6">
          <div className="row g-0 border rounded overflow-hidden shadow-sm h-100">
            <div className="col p-4 d-flex flex-column">
              <strong className="text-success-emphasis">Aplicación</strong>
              <h3>Uso en la vida real</h3>
              <p>Se utiliza para calcular velocidades, optimizar procesos y modelar fenómenos físicos.</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contenido */}
      <div className="row g-5">
        <div className="col-md-8">
          <h3 className="border-bottom pb-3 mb-4">Conceptos clave</h3>

          <article>
            <h2>Ejemplo de derivada</h2>
            <p>Si f(x) = x², su derivada es 2x. Esto indica cómo cambia la función en cada punto.</p>

            <hr />

            <h3>Interpretación gráfica</h3>
            <p>La derivada en un punto representa la pendiente de la recta tangente.</p>

            <blockquote>
              <p>La derivada conecta geometría y cambio.</p>
            </blockquote>

            <h3>Reglas básicas</h3>
            <ul>
              <li>Regla de la potencia</li>
              <li>Regla del producto</li>
              <li>Regla del cociente</li>
              <li>Regla de la cadena</li>
            </ul>
          </article>
        </div>
      </div>

      <div className="mt-5">
        <h3 className="mb-4">Recursos recomendados</h3>

        <div className="row g-4">
          <div className="col-md-6">
            <div className="card shadow-sm h-100">
              <img src="https://img.youtube.com/vi/WUvTyaaNkzM/0.jpg" className="card-img-top" />
              <div className="card-body">
                <h5>Video explicativo</h5>
                <p>Aprende derivadas desde cero.</p>
                <a href="https://www.youtube.com/watch?v=WUvTyaaNkzM" target="_blank" className="btn btn-primary w-100">
                  Ver video
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm h-100">
              <img src="src/assets/img/grafina.png" className="card-img-top" />
              <div className="card-body">
                <h5>Desmos</h5>
                <p>Visualiza derivadas en tiempo real.</p>
                <a href="https://www.desmos.com/calculator" target="_blank" className="btn btn-success w-100">
                  Ir a Desmos
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm h-100">
              <img src="src/assets/img/tabla.png" className="card-img-top" />
              <div className="card-body">
                <h5>Symbolab</h5>
                <p>Resuelve derivadas paso a paso.</p>
                <a
                  href="https://www.symbolab.com/solver/derivative-calculator"
                  target="_blank"
                  className="btn btn-warning w-100"
                >
                  Ir a Symbolab
                </a>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div className="card shadow-sm h-100">
              <img src="https://cdn.kastatic.org/images/khan-logo-dark-background.png" className="card-img-top" />
              <div className="card-body">
                <h5>Khan Academy</h5>
                <p>Curso completo de derivadas.</p>
                <a
                  href="https://es.khanacademy.org/math/differential-calculus"
                  target="_blank"
                  className="btn btn-dark w-100"
                >
                  Ir al curso
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
};
