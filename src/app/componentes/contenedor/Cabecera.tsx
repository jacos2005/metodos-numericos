import { NavLink } from "react-router-dom";
import { rutasAplicacion } from "../../../constants/rutas";

export const Cabecera = () => {
  return (
    <nav
      className="navbar navbar-expand-lg sticky-top shadow-lg"
      style={{
        background: "linear-gradient(135deg, #0f172a, #1e293b)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
    >
      <div className="container-fluid px-4 py-2">

        {/* LOGO */}
        <NavLink
          className="navbar-brand fw-bold d-flex align-items-center gap-2"
          to="/"
          style={{
            color: "white",
            fontSize: "1.8rem",
            letterSpacing: "1px",
          }}
        >
          <span
            style={{
              background: "linear-gradient(135deg, #3b82f6, #8b5cf6)",
              padding: "8px 14px",
              borderRadius: "12px",
              boxShadow: "0 0 15px rgba(59,130,246,0.4)",
            }}
          >
            ∑
          </span>

          <span
            style={{
              background: "linear-gradient(to right, #60a5fa, #c084fc)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            Mathesis
          </span>
        </NavLink>

        {/* BOTON RESPONSIVE */}
        <button
          className="navbar-toggler bg-light"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* LINKS */}
        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-lg-3 text-center">

            <li className="nav-item">
              <NavLink className="nav-link custom-link" to="/">
                Inicio
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link custom-link"
                to={rutasAplicacion.derivacion}
              >
                Derivación
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link custom-link"
                to={rutasAplicacion.integracion}
              >
                Integración
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link custom-link"
                to={rutasAplicacion.interpolacion}
              >
                Interpolación
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link custom-link"
                to={rutasAplicacion.ecuacionesDiferenciales}
              >
                Ecuaciones Diferenciales
              </NavLink>
            </li>

            <li className="nav-item">
              <NavLink
                className="nav-link custom-link"
                to={rutasAplicacion.metodosNumericos}
              >
                Métodos Numéricos
              </NavLink>
            </li>

          </ul>
        </div>
      </div>

      {/* ESTILOS */}
      <style>{`
        .custom-link{
          color: rgba(255,255,255,0.85);
          font-weight: 500;
          font-size: 1rem;
          padding: 10px 18px;
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .custom-link:hover{
          background: rgba(255,255,255,0.12);
          color: white !important;
          transform: translateY(-2px);
        }

        .custom-link.active{
          background: linear-gradient(135deg, #2563eb, #7c3aed);
          color: white !important;
          box-shadow: 0 0 15px rgba(99,102,241,0.5);
        }
      `}</style>
    </nav>
  );
};