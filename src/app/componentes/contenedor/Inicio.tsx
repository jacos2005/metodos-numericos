import mathImage from "../../../assets/img/2084541.png";

// 👇 AJUSTA estas rutas según tus archivos reales
import diffImg from "../../../assets/img/Elmer-pump-heatequation.png";
import derivativeImg from "../../../assets/img/Recta_tangente_y_derivada.svg.png";
import integralImg from "../../../assets/img/250px-Integral_example.png";
import numericImg from "../../../assets/img/Numerical_integration_illustration,_step=1.svg.png";
import lagrangeImg from "../../../assets/img/Lagrange_polynomial.svg.png";

import { FaWaveSquare, FaInfinity, FaCalculator, FaProjectDiagram, FaLaptopCode, FaArrowRight } from "react-icons/fa";

export const Inicio = () => {
  return (
    <section
      className="py-5"
      style={{
        background: "linear-gradient(to right, #eef2ff, #f8f9ff)",
        minHeight: "100vh",
      }}
    >
      {/* HERO */}
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-6">
            <span
              className="badge px-4 py-2 mb-3"
              style={{
                background: "#dbeafe",
                color: "#2563eb",
                borderRadius: "50px",
              }}
            >
              Plataforma educativa matemática
            </span>

            <h1
              className="fw-bold"
              style={{
                fontSize: "4rem",
                color: "#1e3a8a",
                lineHeight: "1.1",
              }}
            >
              Bienvenido a <span style={{ color: "#2563eb" }}>Mathesis</span>
            </h1>

            <p className="lead mt-3 text-secondary">
              Aprende cálculo, ecuaciones diferenciales, derivadas, integrales e interpolación de forma visual e
              intuitiva.
            </p>

            {/* STATS */}
            <div className="row mt-5 g-3">
              <div className="col-4">
                <div className="p-3 bg-white shadow-sm text-center rounded-4">
                  <h3 className="fw-bold text-primary">5+</h3>
                  <small>Temas</small>
                </div>
              </div>

              <div className="col-4">
                <div className="p-3 bg-white shadow-sm text-center rounded-4">
                  <h3 className="fw-bold text-success">20+</h3>
                  <small>Recursos</small>
                </div>
              </div>

              <div className="col-4">
                <div className="p-3 bg-white shadow-sm text-center rounded-4">
                  <h3 className="fw-bold text-danger">100%</h3>
                  <small>Matemática</small>
                </div>
              </div>
            </div>
          </div>

          {/* IMAGE HERO */}
          <div className="col-lg-6 text-center position-relative">
            <img src={mathImage} className="img-fluid" style={{ maxHeight: "520px" }} alt="math" />
          </div>
        </div>
      </div>

      {/* TARJETAS */}
      <div className="container mt-5">
        <h2 className="fw-bold text-center mb-5" style={{ color: "#1e3a8a" }}>
          Explora los temas
        </h2>

        <div className="row g-4">
          {/* ECUACIONES DIFERENCIALES */}
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-lg border-0 h-100 rounded-4">
              <div className="card-body">
                <FaWaveSquare className="text-primary mb-2" size={30} />
                <h4>Ecuaciones Diferenciales</h4>
                <p>Modelan fenómenos físicos usando derivadas.</p>
                <img src={diffImg} className="img-fluid rounded" />
              </div>
            </div>
          </div>

          {/* DERIVADAS */}
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-lg border-0 h-100 rounded-4">
              <div className="card-body">
                <FaCalculator className="text-success mb-2" size={30} />
                <h4>Derivadas</h4>
                <p>Razón de cambio instantánea.</p>
                <img src={derivativeImg} className="img-fluid rounded" />
              </div>
            </div>
          </div>

          {/* INTEGRALES */}
          <div className="col-md-6 col-lg-4">
            <div className="card shadow-lg border-0 h-100 rounded-4">
              <div className="card-body">
                <FaInfinity className="text-danger mb-2" size={30} />
                <h4>Integrales</h4>
                <p>Área bajo la curva y acumulación.</p>
                <img src={integralImg} className="img-fluid rounded" />
              </div>
            </div>
          </div>

          {/* NUMÉRICOS */}
          <div className="col-md-6 col-lg-6">
            <div className="card shadow-lg border-0 h-100 rounded-4">
              <div className="card-body">
                <FaLaptopCode className="text-dark mb-2" size={30} />
                <h4>Métodos Numéricos</h4>
                <p>Aproximación de soluciones matemáticas.</p>
                <img src={numericImg} className="img-fluid rounded" />
              </div>
            </div>
          </div>

          {/* INTERPOLACIÓN */}
          <div className="col-md-6 col-lg-6">
            <div className="card shadow-lg border-0 h-100 rounded-4">
              <div className="card-body">
                <FaProjectDiagram className="text-warning mb-2" size={30} />
                <h4>Interpolación</h4>
                <p>Construcción de funciones a partir de puntos.</p>
                <img src={lagrangeImg} className="img-fluid rounded" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
