import { Link } from "react-router-dom";

export default function ModuloBase({ titulo, descripcion }) {
  return (
    <div
      style={{
        minHeight: "100vh",
        fontFamily: "sans-serif",
        backgroundColor: "#0f2342",
        color: "#ffffff",
        padding: "32px",
      }}
    >
      <div style={{ display: "flex", gap: "12px", marginBottom: "24px" }}>
        <Link
          to="/"
          style={{
            backgroundColor: "#1e3a5f",
            color: "#ffffff",
            textDecoration: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "13px",
          }}
        >
          ← Home
        </Link>
        <Link
          to="/login"
          style={{
            backgroundColor: "#2563eb",
            color: "#ffffff",
            textDecoration: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "13px",
          }}
        >
          Login / Talento Humano
        </Link>
        <Link
          to="/expediente"
          style={{
            backgroundColor: "#1e3a5f",
            color: "#ffffff",
            textDecoration: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "13px",
          }}
        >
          Expediente
        </Link>
        <Link
          to="/constancias"
          style={{
            backgroundColor: "#1e3a5f",
            color: "#ffffff",
            textDecoration: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "13px",
          }}
        >
          Constancias
        </Link>
        <Link
          to="/permisos"
          style={{
            backgroundColor: "#1e3a5f",
            color: "#ffffff",
            textDecoration: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "13px",
          }}
        >
          Permisos
        </Link>
        <Link
          to="/vacaciones"
          style={{
            backgroundColor: "#1e3a5f",
            color: "#ffffff",
            textDecoration: "none",
            padding: "8px 14px",
            borderRadius: "6px",
            fontSize: "13px",
          }}
        >
          Vacaciones
        </Link>
      </div>

      <h1 style={{ marginTop: 0 }}>{titulo}</h1>
      <p style={{ opacity: 0.85 }}>{descripcion}</p>
    </div>
  );
}