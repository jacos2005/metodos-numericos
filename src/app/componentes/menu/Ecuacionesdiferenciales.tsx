export const Ecuacionesdiferenciales = () => {
  return (
    <>
      <section className="mt-5 p-5 bg-white rounded shadow" style={{ maxWidth: '900px', margin: 'auto' }}>
        <h1 className="text-primary mb-4 text-center" style={{ fontWeight: '700' }}>
          Ecuaciones Diferenciales: Fundamentos y Aplicaciones
        </h1>

        <p className="lead text-center mb-5" style={{ fontSize: '1.15rem', lineHeight: '1.6', color: '#444' }}>
          Las ecuaciones diferenciales modelan la relación entre una función y sus derivadas, describiendo cómo cambian fenómenos físicos, biológicos, económicos y más. Entenderlas permite predecir comportamientos y diseñar soluciones en múltiples campos.
        </p>

        <blockquote
          className="blockquote text-center fst-italic mb-5"
          style={{
            fontSize: '1.1rem',
            color: '#666',
            borderLeft: '4px solid #0d6efd',
            paddingLeft: '1rem',
            marginBottom: '3rem',
            fontWeight: '500',
          }}
        >
          “Una ecuación diferencial expresa cómo una cantidad cambia respecto a otra, formando la base matemática de muchos modelos científicos.” 
        </blockquote>

        {/* Sección 1: Conceptos básicos */}
        <section className="mb-5">
          <h2
            className="text-primary mb-4"
            style={{ borderBottom: '3px solid #0d6efd', paddingBottom: '0.5rem', fontWeight: '600' }}
          >
            Conceptos Básicos
          </h2>

          <ul style={{ color: '#333', fontSize: '1rem', lineHeight: '1.5' }}>
            <li><strong>Ecuación diferencial ordinaria (EDO):</strong> involucra funciones de una variable independiente y sus derivadas.</li>
            <li><strong>Ecuación diferencial en derivadas parciales (EDP):</strong> involucra funciones de múltiples variables independientes y sus derivadas parciales.</li>
            <li><strong>Orden de una ecuación diferencial:</strong> el orden es el grado de la derivada más alta que aparece.</li>
            <li><strong>Solución general:</strong> conjunto de todas las posibles soluciones que satisfacen la ecuación.</li>
            <li><strong>Condiciones iniciales:</strong> valores específicos que permiten obtener una solución particular.</li>
          </ul>
        </section>

        {/* Sección 2: Ejemplos simples */}
        <section className="mb-5">
          <h2
            className="text-primary mb-4"
            style={{ borderBottom: '3px solid #0d6efd', paddingBottom: '0.5rem', fontWeight: '600' }}
          >
            Ejemplos Simples
          </h2>

          <p>
            Aquí unos ejemplos básicos para entender cómo funcionan:
          </p>

          <ul style={{ color: '#333', fontSize: '1rem', lineHeight: '1.5' }}>
            <li>
              <code>y' = ky</code> — La solución general es <code>y = Ce^{}</code>. Este modelo describe crecimiento o decaimiento exponencial, común en población o radioactividad.
            </li>
            <li>
              <code>y'' + ω²y = 0</code> — Solución general: <code>y = A \cos(ωx) + B \sin(ωx)</code>. Describe oscilaciones armónicas simples, como el movimiento de un péndulo.
            </li>
          </ul>
        </section>

        {/* Sección 3: Temas avanzados */}
        <section className="mb-5">
          <h2
            className="text-primary mb-4"
            style={{ borderBottom: '3px solid #0d6efd', paddingBottom: '0.5rem', fontWeight: '600' }}
          >
            Temas Avanzados
          </h2>

          <ul style={{ listStyleType: 'none', paddingLeft: 0, color: '#333' }}>
            <li style={{ marginBottom: '1.5rem' }}>
              <h5 style={{ fontWeight: '600', color: '#0d6efd' }}>
                Series de Potencias para Soluciones
              </h5>
              <p>
                Cuando no hay soluciones explícitas simples, se usan series de potencias para aproximar soluciones alrededor de puntos singulares o regulares.
              </p>
            </li>

            <li style={{ marginBottom: '1.5rem' }}>
              <h5 style={{ fontWeight: '600', color: '#0d6efd' }}>
                Ecuaciones No Lineales y Caos
              </h5>
              <p>
                Análisis de ecuaciones no lineales que muestran comportamientos impredecibles, bifurcaciones y sistemas caóticos.
              </p>
            </li>

            <li style={{ marginBottom: '1.5rem' }}>
              <h5 style={{ fontWeight: '600', color: '#0d6efd' }}>
                Ecuaciones en Derivadas Parciales
              </h5>
              <p>
                Modelan fenómenos distribuidos en espacio y tiempo, como difusión, ondas y dinámica de fluidos.
              </p>
            </li>
          </ul>
        </section>

        {/* Sección 4: Aplicaciones */}
        <section className="mb-5">
          <h2
            className="text-primary mb-4"
            style={{ borderBottom: '3px solid #0d6efd', paddingBottom: '0.5rem', fontWeight: '600' }}
          >
            Aplicaciones Prácticas
          </h2>

          <ul style={{ color: '#333', fontSize: '1rem', lineHeight: '1.5' }}>
            <li><strong>Biología:</strong> Dinámica poblacional, difusión de enfermedades y modelos ecológicos.</li>
            <li><strong>Física:</strong> Mecánica clásica, electromagnetismo y termodinámica.</li>
            <li><strong>Química:</strong> Cinética de reacciones y procesos de transporte.</li>
            <li><strong>Economía:</strong> Modelos de crecimiento, mercados y análisis financiero.</li>
          </ul>
        </section>

        {/* Sección 5: Ejercicios propuestos */}
        <section className="mb-5">
          <h2
            className="text-primary mb-4"
            style={{ borderBottom: '3px solid #0d6efd', paddingBottom: '0.5rem', fontWeight: '600' }}
          >
            Ejercicios Propuestos
          </h2>

          <ol style={{ color: '#333', fontSize: '1rem', lineHeight: '1.5' }}>
            <li>
              Resuelve la EDO <code>y' = 3y</code> con la condición inicial <code>y(0) = 5</code>.
            </li>
            <li>
              Encuentra la solución general de <code>y'' - 4y' + 4y = 0</code>.
            </li>
            <li>
              Estudia el comportamiento de la solución para la EDO no lineal <code>y' = y^2 - 4</code>.
            </li>
            <li>
              Investiga el método de separación de variables y úsalo para resolver <code>xy' = y</code>.
            </li>
          </ol>
        </section>

        {/* Sección 6: Glosario */}
        <section className="mb-5">
          <h2
            className="text-primary mb-4"
            style={{ borderBottom: '3px solid #0d6efd', paddingBottom: '0.5rem', fontWeight: '600' }}
          >
            Glosario
          </h2>

          <dl style={{ color: '#333', fontSize: '1rem', lineHeight: '1.5' }}>
            <dt><strong>Derivada:</strong></dt>
            <dd>Medida del cambio instantáneo de una función respecto a una variable.</dd>

            <dt><strong>Condición inicial:</strong></dt>
            <dd>Valor que fija la solución particular en un punto específico.</dd>

            <dt><strong>Orden:</strong></dt>
            <dd>Mayor derivada que aparece en la ecuación.</dd>

            <dt><strong>Linealidad:</strong></dt>
            <dd>Si la ecuación es lineal o no respecto a la función y sus derivadas.</dd>
          </dl>
        </section>

        {/* Sección 7: Recursos recomendados */}
        <section className="text-center">
          <h2
            className="text-primary mb-4"
            style={{ borderBottom: '3px solid #0d6efd', paddingBottom: '0.5rem', fontWeight: '600' }}
          >
            Recursos Recomendados
          </h2>
          <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: '#444' }}>
            Explora estos recursos para seguir aprendiendo y practicando:
          </p>
          <a
            href="https://ocw.mit.edu/courses/mathematics/18-03-differential-equations-spring-2010/"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary me-3 mb-2"
            style={{ fontWeight: '600', padding: '0.6rem 1.2rem' }}
          >
            Curso MIT OpenCourseWare
          </a>
          <a
            href="https://es.khanacademy.org/math/differential-equations"
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary mb-2"
            style={{ fontWeight: '600', padding: '0.6rem 1.2rem' }}
          >
            Khan Academy
          </a>
        </section>
      </section>
    </>
  );
};
